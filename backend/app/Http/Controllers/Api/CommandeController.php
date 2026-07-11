<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreCommandeRequest;
use App\Models\Commande;
use App\Models\Produit;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;

class CommandeController extends Controller
{
    // GET /api/commandes — protégé par auth:sanctum, réservé à l'admin
    public function index(): JsonResponse
    {
        return response()->json(Commande::with('produits')->latest()->get());
    }

    // POST /api/commandes — public, total recalculé côté serveur
    public function store(StoreCommandeRequest $request): JsonResponse
    {
        $data = $request->validated();

        $commande = DB::transaction(function () use ($data) {
            $commande = Commande::create([
                'nom_client' => $data['nom_client'],
                'telephone' => $data['telephone'] ?? null,
                'total' => 0, // recalculé ci-dessous
                'statut' => 'en_attente',
            ]);

            $total = 0;

            foreach ($data['produits'] as $ligne) {
                // On va chercher le prix RÉEL en base — jamais celui envoyé par le client.
                $produit = Produit::findOrFail($ligne['produit_id']);
                $quantite = (int) $ligne['quantite'];
                $sousTotal = $produit->prix * $quantite;
                $total += $sousTotal;

                $commande->produits()->attach($produit->id, [
                    'quantite' => $quantite,
                    'prix_unitaire' => $produit->prix, // prix figé au moment de la commande
                ]);
            }

            $commande->update(['total' => $total]);

            return $commande->load('produits');
        });

        return response()->json($commande, 201);
    }
}
