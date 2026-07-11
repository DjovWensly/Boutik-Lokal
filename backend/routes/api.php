<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CategorieController;
use App\Http\Controllers\Api\CommandeController;
use App\Http\Controllers\Api\ProduitController;
use Illuminate\Support\Facades\Route;

// --- Routes publiques ---
Route::get('/categories', [CategorieController::class, 'index']);
Route::get('/produits', [ProduitController::class, 'index']);
Route::get('/produits/{produit}', [ProduitController::class, 'show']);
Route::post('/commandes', [CommandeController::class, 'store']);
Route::post('/login', [AuthController::class, 'login']);

// --- Routes admin protégées par Sanctum ---
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/produits', [ProduitController::class, 'store']);
    Route::put('/produits/{produit}', [ProduitController::class, 'update']);
    Route::delete('/produits/{produit}', [ProduitController::class, 'destroy']);
    Route::get('/commandes', [CommandeController::class, 'index']);
});
