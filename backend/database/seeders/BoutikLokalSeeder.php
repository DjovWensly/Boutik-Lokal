<?php

namespace Database\Seeders;

use App\Models\Categorie;
use App\Models\Produit;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class BoutikLokalSeeder extends Seeder
{
    public function run(): void
    {
        // Compte admin de démonstration
        User::updateOrCreate(
            ['email' => 'admin@boutiklokal.ht'],
            [
                'name' => 'Admin Boutik Lokal',
                'password' => Hash::make('password'),
                'role' => 'admin',
            ]
        );

        $categories = Categorie::factory(5)->create();

        $categories->each(function (Categorie $categorie) {
            Produit::factory(4)->create(['category_id' => $categorie->id]);
        });
    }
}