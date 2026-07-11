import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'

export default function ConnexionAdmin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [erreur, setErreur] = useState(null)
  const navigate = useNavigate()

  const seConnecter = async (e) => {
    e.preventDefault()
    setErreur(null)
    try {
      const res = await api.post('/login', { email, password })
      localStorage.setItem('boutik_lokal_token', res.data.token)
      navigate('/admin/produits')
    } catch (e) {
      setErreur('Identifiants incorrects.')
    }
  }

  return (
    <div className="container mt-5" style={{ maxWidth: 400 }}>
      <h1 className="mb-4">Connexion admin</h1>
      <form onSubmit={seConnecter} className="card card-boutik p-3">
        <input className="form-control mb-2" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input className="form-control mb-2" type="password" placeholder="Mot de passe" value={password} onChange={(e) => setPassword(e.target.value)} required />
        {erreur && <p className="text-danger small">{erreur}</p>}
        <button className="btn btn-primary" type="submit">Se connecter</button>
      </form>
    </div>
  )
}
