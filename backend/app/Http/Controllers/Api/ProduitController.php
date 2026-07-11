<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreProduitRequest;
use App\Models\Produit;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProduitController extends Controller
{
    // GET /api/produits — liste, filtrable par catégorie via ?category_id=
    public function index(Request $request): JsonResponse
    {
        $query = Produit::with('categorie');

        if ($request->filled('category_id')) {
            $query->where('category_id', $request->query('category_id'));
        }

        return response()->json($query->get());
    }

    // GET /api/produits/{id}
    public function show(Produit $produit): JsonResponse
    {
        $produit->load('categorie');
        return response()->json($produit);
    }

    // POST /api/produits — protégé par auth:sanctum
    public function store(StoreProduitRequest $request): JsonResponse
    {
        $produit = Produit::create($request->validated());
        return response()->json($produit, 201);
    }

    // PUT /api/produits/{id} — protégé par auth:sanctum
    public function update(StoreProduitRequest $request, Produit $produit): JsonResponse
    {
        $produit->update($request->validated());
        return response()->json($produit, 200);
    }

    // DELETE /api/produits/{id} — protégé par auth:sanctum
    public function destroy(Produit $produit): JsonResponse
    {
        $produit->delete();
        return response()->json(['message' => 'Produit supprimé.'], 200);
    }
}
