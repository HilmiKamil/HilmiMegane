<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

use App\Http\Controllers\AuthController;
use App\Http\Controllers\AuthorController;
use App\Http\Controllers\BookController;
use App\Http\Controllers\GenreController;
use App\Http\Controllers\PaymentController;
use App\Http\Controllers\TransactionController;
use App\Http\Controllers\UserController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/


// ============================================================
// AUTH
// ============================================================

Route::prefix('auth')->group(function () {

    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);

    Route::middleware('auth:api')->group(function () {

        Route::post('/logout', [AuthController::class, 'logout']);

        Route::get('/me', function (Request $request) {
            return response()->json($request->user());
        });
    });
});


// ============================================================
// PUBLIC ROUTES
// ============================================================

Route::apiResource('books', BookController::class)
    ->only(['index', 'show']);

Route::apiResource('genres', GenreController::class)
    ->only(['index', 'show']);

Route::apiResource('authors', AuthorController::class)
    ->only(['index', 'show']);


// ============================================================
// MIDTRANS WEBHOOK
// PUBLIC (NO AUTH)
// ============================================================

Route::post('/payment/webhook', [PaymentController::class, 'webhook'])
    ->withoutMiddleware([
        \Illuminate\Auth\Middleware\Authenticate::class,
        \Laravel\Sanctum\Http\Middleware\EnsureFrontendRequestsAreStateful::class,
    ]);


// ============================================================
// CUSTOMER ROUTES
// ============================================================

Route::middleware(['auth:api', 'role:customer'])
    ->prefix('customer')
    ->group(function () {

        // HISTORY
        Route::get(
            '/books/history',
            [TransactionController::class, 'myTransactions']
        );

        // Transactions
        Route::apiResource('transactions', TransactionController::class)
            ->only(['store', 'show', 'update']);

        // Payment
        Route::post(
            '/payment/token',
            [PaymentController::class, 'createSnapToken']
        );
    });

// ============================================================
// ADMIN ROUTES
// ============================================================

Route::middleware(['auth:api', 'role:admin'])
    ->prefix('admin')
    ->group(function () {

        // Books
        Route::apiResource('books', BookController::class)
            ->only(['store', 'update', 'destroy']);

        // Genres
        Route::apiResource('genres', GenreController::class)
            ->only(['store', 'update', 'destroy']);

        // Authors
        Route::apiResource('authors', AuthorController::class)
            ->only(['store', 'update', 'destroy']);

        // Transactions
        Route::apiResource('transactions', TransactionController::class)
            ->only(['index', 'destroy']);

        // Users
        Route::apiResource('users', UserController::class)
            ->only(['index', 'destroy']);
    });
