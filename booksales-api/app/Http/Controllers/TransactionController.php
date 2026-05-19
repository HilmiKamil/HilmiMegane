<?php

namespace App\Http\Controllers;

use App\Models\Transaction;
use Illuminate\Http\Request;

class TransactionController extends Controller
{
    /**
     * ============================================================
     * ADMIN:
     * GET ALL TRANSACTIONS
     * ============================================================
     */
    public function index()
    {
        $transactions = Transaction::with([
            'user',
            'book'
        ])->latest()->get();

        if ($transactions->isEmpty()) {
            return response()->json([
                'success' => true,
                'message' => 'Belum ada transaksi',
                'data'    => [],
            ], 200);
        }

        return response()->json([
            'success' => true,
            'message' => 'Berhasil mengambil semua transaksi',
            'data'    => $transactions,
        ], 200);
    }

    /**
     * ============================================================
     * CUSTOMER / ADMIN:
     * DETAIL TRANSACTION
     * ============================================================
     */
    public function show(string $id)
    {
        $transaction = Transaction::with([
            'user',
            'book'
        ])->find($id);

        if (!$transaction) {
            return response()->json([
                'success' => false,
                'message' => 'Transaksi tidak ditemukan',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'message' => 'Detail transaksi',
            'data'    => $transaction,
        ], 200);
    }

    /**
     * ============================================================
     * CUSTOMER:
     * HISTORY TRANSACTION
     * ============================================================
     */
    public function myTransactions()
    {
        $user = auth('api')->user();

        if (!$user) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized',
            ], 401);
        }

        $transactions = Transaction::with('book')
            ->where('customer_id', $user->id)
            ->latest()
            ->get();

        return response()->json([
            'success' => true,
            'message' => 'Riwayat transaksi berhasil diambil',
            'data'    => $transactions,
        ], 200);
    }

    /**
     * ============================================================
     * ADMIN:
     * DELETE TRANSACTION
     * ============================================================
     */
    public function destroy(string $id)
    {
        $transaction = Transaction::find($id);

        if (!$transaction) {
            return response()->json([
                'success' => false,
                'message' => 'Transaksi tidak ditemukan',
            ], 404);
        }

        $transaction->delete();

        return response()->json([
            'success' => true,
            'message' => 'Transaksi berhasil dihapus',
        ], 200);
    }
}
