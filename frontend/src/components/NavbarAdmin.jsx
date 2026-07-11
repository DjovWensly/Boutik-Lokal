import { Link, useNavigate } from 'react-router-dom'

export default function NavbarAdmin() {
  const navigate = useNavigate()

  const deconnexion = () => {
    localStorage.removeItem('boutik_lokal_token')
    navigate('/admin/connexion')
  }

  return (
    <nav className="navbar navbar-dark navbar-boutik px-4">
      <span className="navbar-brand fw-bold">Boutik Lokal — Admin</span>
      <div>
        <Link className="btn btn-outline-light btn-sm me-2" to="/admin/produits">Produits</Link>
        <Link className="btn btn-outline-light btn-sm me-2" to="/admin/commandes">Commandes</Link>
        <button className="btn btn-light btn-sm" onClick={deconnexion}>Déconnexion</button>
      </div>
    </nav>
  )
}
