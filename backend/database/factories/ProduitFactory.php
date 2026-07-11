<?php

namespace Database\Factories;

use App\Models\Categorie;
use Illuminate\Database\Eloquent\Factories\Factory;

class ProduitFactory extends Factory
{
    public function definition(): array
    {
        static $index = 0;

        $produits = [
            ['nom' => 'Riz local 5kg', 'description' => 'Riz de production locale, sac de 5kg.'],
            ['nom' => 'Huile végétale 1L', 'description' => "Huile de cuisine, bouteille d'un litre."],
            ['nom' => 'Sucre blanc 2kg', 'description' => 'Sucre blanc raffiné, paquet de 2kg.'],
            ['nom' => 'Farine de blé 1kg', 'description' => 'Farine de blé tout usage.'],
            ['nom' => 'Café moulu 250g', 'description' => 'Café local moulu, paquet de 250g.'],
            ['nom' => 'Eau minérale 1.5L', 'description' => "Bouteille d'eau minérale de 1,5 litre."],
            ['nom' => 'Jus de fruit naturel', 'description' => 'Jus de fruit sans sucre ajouté.'],
            ['nom' => 'Boisson gazeuse 33cl', 'description' => 'Canette de boisson gazeuse, 33cl.'],
            ['nom' => 'Savon de toilette', 'description' => "Savon parfumé pour l'hygiène quotidienne."],
            ['nom' => 'Dentifrice menthe', 'description' => 'Tube de dentifrice goût menthe.'],
            ['nom' => 'Shampoing 400ml', 'description' => 'Shampoing pour tous types de cheveux.'],
            ['nom' => 'Papier hygiénique (pack de 4)', 'description' => 'Pack de 4 rouleaux de papier hygiénique.'],
            ['nom' => 'Panier tressé artisanal', 'description' => 'Panier fait main par des artisans locaux.'],
            ['nom' => 'Sculpture en bois', 'description' => 'Sculpture artisanale en bois local.'],
            ['nom' => 'Bijoux artisanaux', 'description' => 'Bijoux faits main, pièce unique.'],
            ['nom' => 'Poterie décorative', 'description' => 'Pièce de poterie décorative artisanale.'],
            ['nom' => 'Chemise homme', 'description' => 'Chemise en coton pour homme.'],
            ['nom' => 'Robe femme', 'description' => 'Robe légère pour femme.'],
            ['nom' => 'Chaussures en cuir', 'description' => 'Paire de chaussures en cuir véritable.'],
            ['nom' => 'Casquette brodée', 'description' => 'Casquette avec broderie personnalisée.'],
        ];

        $produit = $produits[$index % count($produits)];
        $index++;

        return [
            'nom' => $produit['nom'],
            'description' => $produit['description'],
            'prix' => $this->faker->randomFloat(2, 50, 2500),
            'stock' => $this->faker->numberBetween(0, 50),
            'category_id' => Categorie::factory(),
        ];
    }
}