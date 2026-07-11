import { useState } from 'react'
import api from '../api/axios'
import NavbarPublic from '../components/NavbarPublic'
import Footer from '../components/Footer'

export default function Panier() {
  const [panier, setPanier] = useState(JSON.parse(localStorage.getItem('boutik_lokal_panier') || '[]'))
  const [nomClient, setNomClient] = useState('')
  const [telephone, setTelephone] = useState('')
  const [envoi, setEnvoi] = useState(false)
  const [confirmation, setConfirmation] = useState(null)
  const [erreur, setErreur] = useState(null)

  const retirer = (produitId) => {
    const nouveau = panier.filter((l) => l.produit_id !== produitId)
    setPanier(nouveau)
    localStorage.setItem('boutik_lokal_panier', JSON.stringify(nouveau))
  }

  const totalIndicatif = panier.reduce((s, l) => s + l.prix * l.quantite, 0)

  const validerCommande = async () => {
    setErreur(null)
    setEnvoi(true)
    try {
      const res = await api.post('/commandes', {
        nom_client: nomClient,
        telephone,
        produits: panier.map((l) => ({ produit_id: l.produit_id, quantite: l.quantite })),
        // Aucun "total" envoyé ici : il est recalculé par le serveur, c'est volontaire.
      })
      setConfirmation(res.data)
      localStorage.removeItem('boutik_lokal_panier')
      setPanier([])
    } catch (e) {
      setErreur("La commande n'a pas pu être envoyée. Vérifie les champs.")
    } finally {
      setEnvoi(false)
    }
  }

  if (confirmation) {
    return (
      <>
        <NavbarPublic />
        <div className="container mt-4">
          <div className="alert alert-success">
            Commande confirmée ! Total réel calculé par le serveur : <b>{Number(confirmation.total).toFixed(2)} HTG</b>
          </div>
        </div>
        <Footer />
      </>
    )
  }

  return (
    <>
      <NavbarPublic />
      <div className="container mt-4">
        <h1 className="mb-3">Mon panier</h1>

        {panier.length === 0 && <p>Panier vide.</p>}

        <table className="table">
          <thead><tr><th>Produit</th><th>Quantité</th><th></th></tr></thead>
          <tbody>
            {panier.map((l) => (
              <tr key={l.produit_id}>
                <td>{l.nom}</td>
                <td>{l.quantite}</td>
                <td><button className="btn btn-sm btn-outline-danger" onClick={() => retirer(l.produit_id)}>Retirer</button></td>
              </tr>
            ))}
          </tbody>
        </table>

        <p className="text-muted small">Total indicatif : {totalIndicatif.toFixed(2)} HTG (le total définitif est recalculé par le serveur à l'envoi)</p>

        {panier.length > 0 && (
          <div className="card card-boutik p-3" style={{ maxWidth: 400 }}>
            <input className="form-control mb-2" placeholder="Nom du client" value={nomClient} onChange={(e) => setNomClient(e.target.value)} />
            <input className="form-control mb-2" placeholder="Téléphone" value={telephone} onChange={(e) => setTelephone(e.target.value)} />
            {erreur && <p className="text-danger small">{erreur}</p>}
            <button className="btn btn-primary" disabled={envoi || !nomClient} onClick={validerCommande}>
              {envoi ? 'Envoi…' : 'Valider la commande'}
            </button>
          </div>
        )}
      </div>
      <Footer />
    </>
  )
}
