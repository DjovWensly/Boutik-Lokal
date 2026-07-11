<?php

namespace Tests\Feature;

use App\Models\Categorie;
use App\Models\Produit;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ProduitApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_liste_des_produits_retourne_200(): void
    {
        $categorie = Categorie::factory()->create();
        Produit::factory(3)->create(['category_id' => $categorie->id]);

        $response = $this->getJson('/api/produits');

        $response->assertStatus(200);
        $response->assertJsonCount(3);
    }

    public function test_creation_produit_sans_authentification_est_refusee(): void
    {
        $categorie = Categorie::factory()->create();

        $response = $this->postJson('/api/produits', [
            'nom' => 'Riz local 5kg',
            'prix' => 350,
            'stock' => 20,
            'category_id' => $categorie->id,
        ]);

        $response->assertStatus(401);
    }

    public function test_creation_produit_authentifie_retourne_201(): void
    {
        $user = User::factory()->create();
        $categorie = Categorie::factory()->create();

        $response = $this->actingAs($user, 'sanctum')->postJson('/api/produits', [
            'nom' => 'Riz local 5kg',
            'prix' => 350,
            'stock' => 20,
            'category_id' => $categorie->id,
        ]);

        $response->assertStatus(201);
        $this->assertDatabaseHas('produits', ['nom' => 'Riz local 5kg']);
    }

    public function test_creation_produit_rejette_donnees_invalides(): void
    {
        $user = User::factory()->create();

        $response = $this->actingAs($user, 'sanctum')->postJson('/api/produits', []);

        $response->assertStatus(422);
        $response->assertJsonValidationErrors(['nom', 'prix', 'stock', 'category_id']);
    }
}
