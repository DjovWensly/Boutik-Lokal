<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class CategorieFactory extends Factory
{
    public function definition(): array
    {
        static $index = 0;

        $categories = [
            ['nom' => 'Alimentation', 'description' => 'Produits alimentaires de première nécessité.'],
            ['nom' => 'Boissons', 'description' => 'Boissons fraîches et boissons chaudes.'],
            ['nom' => 'Hygiène', 'description' => "Produits d'hygiène et de soin personnel."],
            ['nom' => 'Artisanat', 'description' => 'Objets artisanaux faits localement.'],
            ['nom' => 'Vêtements', 'description' => 'Vêtements et accessoires pour toute la famille.'],
        ];

        $categorie = $categories[$index % count($categories)];
        $index++;

        return $categorie;
    }
}