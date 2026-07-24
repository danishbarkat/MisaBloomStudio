import WhatsAppButton from './WhatsAppButton'
import './ProductCard.css'

export default function ProductCard({ product }) {
  return (
    <div className="product-card">
      <div className="product-card-image">
        <img src={product.image} alt={product.name} />
      </div>
      <div className="product-card-body">
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <WhatsAppButton label="Order via WhatsApp" className="btn btn-whatsapp btn-sm" />
      </div>
    </div>
  )
}
