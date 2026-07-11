import { useEffect, useState } from 'react'
import api from '../api/axios'
import NavbarAdmin from '../components/NavbarAdmin'
import Footer from '../components/Footer'

export default function AdminProduits() {
  const [produits, setProduits] = useState([])
  const [categories, setCategories] = useState([])
  const [form, setForm] = useState({ nom: '', prix: '', stock: '', category_id: '' })
  const [erreur, setErreur] = useState(null)

  const charger = () => {
    api.get('/produits').then((res) => setProduits(res.data))
  }

  useEffect(() => {
    charger()
    api.get('/categories').then((res) => setCategories(res.data))
  }, [])

  const soumettre = async (e) => {
    e.preventDefault()
    setErreur(null)
    try {
      await api.post('/produits', form)
      setForm({ nom: '', prix: '', stock: '', category_id: '' })
      charger()
    } catch (e) {
      setErreur("Création refusée — vérifie les champs (session expirée ?).")
    }
  }

  const supprimer = async (id) => {
    if (!confirm('Supprimer ce produit ?')) return
    await api.delete(`/produits/${id}`)
    charger()
  }

  return (
    <>
      <NavbarAdmin />
      <div className="container mt-4">
        <h1 className="mb-3">Gestion des produits</h1>

        <form onSubmit={soumettre} className="card card-boutik p-3 mb-4" style={{ maxWidth: 500 }}>
          <input className="form-control mb-2" placeholder="Nom" value={form.nom} onChange={(e) => setForm({ ...form, nom: e.target.value })} required />
          <input className="form-control mb-2" type="number" step="0.01" placeholder="Prix (HTG)" value={form.prix} onChange={(e) => setForm({ ...form, prix: e.target.value })} required />
          <input className="form-control mb-2" type="number" placeholder="Stock" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} required />
          <select className="form-select mb-2" value={form.category_id} onChange={(e) => setForm({ ...form, category_id: e.target.value })} required>
            <option value="">Choisir une catégorie</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.nom}</option>)}
          </select>
          {erreur && <p className="text-danger small">{erreur}</p>}
          <button className="btn btn-primary" type="submit">Ajouter le produit</button>
        </form>

        <table className="table">
          <thead><tr><th>Nom</th><th>Prix</th><th>Stock</th><th></th></tr></thead>
          <tbody>
            {produits.map((p) => (
              <tr key={p.id}>
                <td>{p.nom}</td>
                <td>{Number(p.prix).toFixed(2)} HTG</td>
                <td>{p.stock}</td>
                <td><button className="btn btn-sm btn-outline-danger" onClick={() => supprimer(p.id)}>Supprimer</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Footer />
    </>
  )
}
