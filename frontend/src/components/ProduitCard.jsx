export default function ProduitCard({ produit, onAjouter }) {
  return (
    <div className="col-md-4 mb-4">
      <div className="card card-boutik shadow-sm h-100">
        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{produit.nom}</h5>
          <p className="card-text text-muted small">{produit.description}</p>
          <p className="fw-bold mb-1">{Number(produit.prix).toFixed(2)} HTG</p>
          <p className="small text-muted">Stock : {produit.stock}</p>
          <button className="btn btn-primary mt-auto" onClick={() => onAjouter(produit)}>
            Ajouter au panier
          </button>
        </div>
      </div>
    </div>
  )
}
