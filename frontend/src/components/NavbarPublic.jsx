import { Link } from 'react-router-dom'

export default function NavbarPublic() {
  return (
    <nav className="navbar navbar-dark navbar-boutik px-4">
      <Link className="navbar-brand fw-bold" to="/">Boutik Lokal</Link>
      <div>
        <Link className="btn btn-outline-light btn-sm me-2" to="/panier">Mon panier</Link>
        <Link className="btn btn-light btn-sm" to="/admin/connexion">Connexion admin</Link>
      </div>
    </nav>
  )
}
