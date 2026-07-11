import { Navigate } from 'react-router-dom'

// Empêche l'accès aux pages admin si aucun token Sanctum n'est présent.
export default function ProtectedRoute({ children }) {
  const token = localStorage.getItem('boutik_lokal_token')
  if (!token) {
    return <Navigate to="/admin/connexion" replace />
  }
  return children
}
