import { useEffect, useState } from 'react'
import api from '../api/axios'
import NavbarAdmin from '../components/NavbarAdmin'
import Footer from '../components/Footer'

export default function AdminCommandes() {
  const [commandes, setCommandes] = useState([])

  useEffect(() => {
    api.get('/commandes').then((res) => setCommandes(res.data))
  }, [])

  return (
    <>
      <NavbarAdmin />
      <div className="container mt-4">
        <h1 className="mb-3">Commandes reçues</h1>
        <table className="table">
          <thead><tr><th>Client</th><th>Téléphone</th><th>Total</th><th>Statut</th></tr></thead>
          <tbody>
            {commandes.map((c) => (
              <tr key={c.id}>
                <td>{c.nom_client}</td>
                <td>{c.telephone}</td>
                <td>{Number(c.total).toFixed(2)} HTG</td>
                <td>{c.statut}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Footer />
    </>
  )
}
