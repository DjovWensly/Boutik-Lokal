import { Routes, Route } from 'react-router-dom'
import Accueil from './pages/Accueil'
import Panier from './pages/Panier'
import ConnexionAdmin from './pages/ConnexionAdmin'
import AdminProduits from './pages/AdminProduits'
import AdminCommandes from './pages/AdminCommandes'
import ProtectedRoute from './components/ProtectedRoute'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Accueil />} />
      <Route path="/panier" element={<Panier />} />
      <Route path="/admin/connexion" element={<ConnexionAdmin />} />
      <Route
        path="/admin/produits"
        element={
          <ProtectedRoute>
            <AdminProduits />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/commandes"
        element={
          <ProtectedRoute>
            <AdminCommandes />
          </ProtectedRoute>
        }
      />
    </Routes>
  )
}
