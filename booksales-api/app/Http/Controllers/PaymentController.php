<?php

namespace App\Http\Controllers;

use App\Models\Book;
use App\Models\Transaction;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Validator;

use Midtrans\Config;
use Midtrans\Notification;
use Midtrans\Snap;

class PaymentController extends Controller
{
    /**
     * ============================================================
     * MIDTRANS CONFIG
     * ============================================================
     */
    public function __construct()
    {
        Config::$serverKey    = config('midtrans.serverKey');
        Config::$isProduction = config('midtrans.isProduction');
        Config::$isSanitized  = config('midtrans.isSanitized');
        Config::$is3ds        = config('midtrans.is3ds');
    }

    /**
     * ============================================================
     * CREATE SNAP TOKEN
     * Endpoint:
     * POST /api/payment/token
     * ============================================================
     */
    public function createSnapToken(Request $request)
    {
        /**
         * ========================================================
         * VALIDATION
         * ========================================================
         */
        $validator = Validator::make($request->all(), [
            'book_id'  => 'required|exists:books,id',
            'quantity' => 'required|integer|min:1',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation Error',
                'errors'  => $validator->errors(),
            ], 422);
        }

        /**
         * ========================================================
         * AUTH USER
         * ========================================================
         */
        $user = auth('api')->user();

        if (!$user) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized',
            ], 401);
        }

        /**
         * ========================================================
         * FIND BOOK
         * ========================================================
         */
        $book = Book::find($request->book_id);

        if (!$book) {
            return response()->json([
                'success' => false,
                'message' => 'Buku tidak ditemukan',
            ], 404);
        }

        /**
         * ========================================================
         * CHECK STOCK
         * ========================================================
         */
        $quantity = (int) $request->quantity;

        // STOCK HABIS
        if ($book->stock <= 0) {
            return response()->json([
                'success' => false,
                'message' => 'Stok buku sudah habis',
            ], 400);
        }

        // STOCK TIDAK MENCUKUPI
        if ($book->stock < $quantity) {
            return response()->json([
                'success' => false,
                'message' => 'Stok buku tidak mencukupi',
            ], 400);
        }

        /**
         * ========================================================
         * CALCULATE TOTAL
         * ========================================================
         */
        $totalAmount = $book->price * $quantity;

        /**
         * ========================================================
         * GENERATE ORDER NUMBER
         * ========================================================
         */
        $orderNumber = 'ORD-' . strtoupper(uniqid());

        /**
         * ========================================================
         * SAVE TRANSACTION
         * STATUS = pending
         * ========================================================
         */
        $transaction = Transaction::create([
            'order_number' => $orderNumber,
            'customer_id'  => $user->id,
            'book_id'      => $book->id,
            'quantity'     => $quantity,
            'total_amount' => $totalAmount,
            'status'       => 'pending',
        ]);

        /**
         * ========================================================
         * MIDTRANS PAYLOAD
         * ========================================================
         */
        $params = [
            'transaction_details' => [
                'order_id'     => $orderNumber,
                'gross_amount' => (int) $totalAmount,
            ],

            'customer_details' => [
                'first_name' => $user->name,
                'email'      => $user->email,
            ],

            'item_details' => [
                [
                    'id'       => (string) $book->id,
                    'price'    => (int) $book->price,
                    'quantity' => $quantity,
                    'name'     => substr($book->title, 0, 50),
                ]
            ],
        ];

        try {

            /**
             * ====================================================
             * CREATE MIDTRANS TRANSACTION
             * ====================================================
             */
            $midtransTransaction = Snap::createTransaction($params);

            $snapToken = $midtransTransaction->token;
            $paymentUrl = $midtransTransaction->redirect_url;

            /**
             * ====================================================
             * SAVE SNAP TOKEN
             * ====================================================
             */
            $transaction->update([
                'snap_token'  => $snapToken,
                'payment_url' => $paymentUrl,
            ]);

            /**
             * ====================================================
             * RESPONSE
             * ====================================================
             */
            return response()->json([
                'success'      => true,
                'message'      => 'Snap token berhasil dibuat',
                'snap_token'   => $snapToken,
                'payment_url'  => $paymentUrl,
                'order_number' => $orderNumber,
                'total_amount' => $totalAmount,
            ], 200);
        } catch (\Exception $e) {

            /**
             * ====================================================
             * DELETE FAILED TRANSACTION
             * ====================================================
             */
            $transaction->delete();

            return response()->json([
                'success' => false,
                'message' => 'Gagal membuat transaksi Midtrans',
                'error'   => $e->getMessage(),
            ], 500);
        }
    }

    /**
     * ============================================================
     * MIDTRANS WEBHOOK
     * Endpoint:
     * POST /api/payment/webhook
     * ============================================================
     */
    public function webhook(Request $request)
    {
        $payload           = $request->all();
        $orderId           = $payload['order_id'] ?? null;
        $transactionStatus = $payload['transaction_status'] ?? null;
        $fraudStatus       = $payload['fraud_status'] ?? null;

        if (!$orderId || !$transactionStatus) {
            return response()->json(['message' => 'Invalid payload'], 400);
        }

        // ✅ Validasi signature hanya jika dikirim oleh Midtrans asli
        if (isset($payload['signature_key'])) {
            $statusCode   = $payload['status_code'] ?? '200';
            $grossAmount  = $payload['gross_amount'] ?? '0.00';
            $serverKey    = env('MIDTRANS_SERVER_KEY');
            $signatureKey = hash('sha512', $orderId . $statusCode . $grossAmount . $serverKey);

            if ($payload['signature_key'] !== $signatureKey) {
                return response()->json(['message' => 'Invalid signature'], 403);
            }
        }

        // Cari transaksi
        $transaction = Transaction::where('order_number', $orderId)->first();
        if (!$transaction) {
            return response()->json(['message' => 'Transaction not found'], 404);
        }

        // Tentukan status
        if ($transactionStatus === 'capture') {
            $status = $fraudStatus === 'accept' ? 'paid' : 'failed';
        } elseif ($transactionStatus === 'settlement') {
            $status = 'paid';
        } elseif (in_array($transactionStatus, ['cancel', 'deny', 'expire'])) {
            $status = 'cancelled';
        } else {
            $status = 'pending';
        }

        // Kurangi stok hanya jika baru saja jadi paid
        if ($status === 'paid' && $transaction->status !== 'paid') {
            $book = Book::find($transaction->book_id);
            if ($book) {
                $quantity = $transaction->quantity;
                $book->stock -= $quantity;
                $book->save();
            }
        }

        $transaction->update(['status' => $status]);

        return response()->json([
            'message' => 'Webhook processed',
            'status'  => $status
        ], 200);
    }

    /**
     * ============================================================
     * HELPER:
     * DETERMINE TRANSACTION STATUS
     * ============================================================
     */
    private function determineTransactionStatus(
        string $transactionStatus,
        ?string $fraudStatus = null
    ): string {

        // Capture
        if ($transactionStatus === 'capture') {

            if ($fraudStatus === 'accept') {
                return 'paid';
            }

            return 'failed';
        }

        // Settlement
        if ($transactionStatus === 'settlement') {
            return 'paid';
        }

        // Pending
        if ($transactionStatus === 'pending') {
            return 'pending';
        }

        // Cancel / Expire / Deny
        if (
            in_array($transactionStatus, [
                'deny',
                'cancel',
                'expire',
            ])
        ) {
            return 'cancelled';
        }

        // Default
        return 'pending';
    }
}
