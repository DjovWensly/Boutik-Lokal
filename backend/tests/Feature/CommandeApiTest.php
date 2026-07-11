<?php

namespace Tests\Feature;

use App\Models\Categorie;
use App\Models\Produit;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class CommandeApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_creation_commande_recalcule_le_total_cote_serveur(): void
    {
        $categorie = Categorie::factory()->create();
        $produit = Produit::factory()->create(['category_id' => $categorie->id, 'prix' => 100]);

        // Le client tente d'envoyer un total falsifié (1 HTG) : il doit être ignoré.
        $response = $this->postJson('/api/commandes', [
            'nom_client' => 'Client Test',
            'telephone' => '+509 3700 0000',
            'total' => 1,
            'produits' => [
                ['produit_id' => $produit->id, 'quantite' => 3],
            ],
        ]);

        $response->assertStatus(201);
        // 3 x 100 HTG = 300 HTG, pas 1 HTG comme envoyé par le client.
        $this->assertDatabaseHas('commandes', ['nom_client' => 'Client Test', 'total' => 300]);
    }

    public function test_creation_commande_sans_produits_est_rejetee(): void
    {
        $response = $this->postJson('/api/commandes', [
            'nom_client' => 'Client Test',
        ]);

        $response->assertStatus(422);
        $response->assertJsonValidationErrors(['produits']);
    }
}
