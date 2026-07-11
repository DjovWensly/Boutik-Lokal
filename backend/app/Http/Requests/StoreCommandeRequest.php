<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreCommandeRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true; // commande publique, pas d'authentification requise
    }

    public function rules(): array
    {
        return [
            'nom_client' => ['required', 'string', 'max:255'],
            'telephone' => ['nullable', 'string', 'max:30'],
            'produits' => ['required', 'array', 'min:1'],
            'produits.*.produit_id' => ['required', 'exists:produits,id'],
            'produits.*.quantite' => ['required', 'integer', 'min:1'],
            // Note volontaire : on ne valide/accepte aucun champ "total" ou "prix" envoyé par le client.
            // Le total est entièrement recalculé côté serveur dans CommandeController@store.
        ];
    }
}
