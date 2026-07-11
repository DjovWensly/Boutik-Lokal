import { useEffect, useState } from 'react'
import api from '../api/axios'
import NavbarPublic from '../components/NavbarPublic'
import Footer from '../components/Footer'
import ProduitCard from '../components/ProduitCard'

export default function Accueil() {
  const [categories, setCategories] = useState([])
  const [produits, setProduits] = useState([])
  const [categorieChoisie, setCategorieChoisie] = useState('')
  const [chargement, setChargement] = useState(true)
  const [erreur, setErreur] = useState(null)

  useEffect(() => {
    api.get('/categories').then((res) => setCategories(res.data)).catch(() => {})
  }, [])

  useEffect(() => {
    setChargement(true)
    const params = categorieChoisie ? { category_id: categorieChoisie } : {}
    api
      .get('/produits', { params })
      .then((res) => setProduits(res.data))
      .catch(() => setErreur('Impossible de charger les produits.'))
      .finally(() => setChargement(false))
  }, [categorieChoisie])

  const ajouterAuPanier = (produit) => {
    const panier = JSON.parse(localStorage.getItem('boutik_lokal_panier') || '[]')
    const existant = panier.find((l) => l.produit_id === produit.id)
    if (existant) {
      existant.quantite += 1
    } else {
      panier.push({ produit_id: produit.id, nom: produit.nom, prix: produit.prix, quantite: 1 })
    }
    localStorage.setItem('boutik_lokal_panier', JSON.stringify(panier))
    alert(`${produit.nom} ajouté au panier.`)
  }

  return (
    <>
      <NavbarPublic />
      <div className="container mt-4">
        <h1 className="mb-3">Catalogue</h1>

        <select
          className="form-select mb-4 w-auto"
          value={categorieChoisie}
          onChange={(e) => setCategorieChoisie(e.target.value)}
        >
          <option value="">Toutes les catégories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.nom}</option>
          ))}
        </select>

        {chargement && <p>Chargement…</p>}
        {erreur && <p className="text-danger">{erreur}</p>}

        <div className="row">
          {produits.map((p) => (
            <ProduitCard key={p.id} produit={p} onAjouter={ajouterAuPanier} />
          ))}
        </div>
      </div>
      <Footer />
    </>
  )
}
