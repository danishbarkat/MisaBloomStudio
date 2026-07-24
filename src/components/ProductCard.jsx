import { categoryLabels } from '../data/products'
import WhatsAppButton from './WhatsAppButton'
import './ProductCard.css'

export default function ProductCard({ product }) {
  return (
    <div className="product-card">
      <div className="product-card-image">
        <span className="product-card-badge">{categoryLabels[product.category]}</span>
        <img src={product.image} alt={product.name} loading="lazy" />
      </div>
      <div className="product-card-body">
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <WhatsAppButton label="Order via WhatsApp" className="btn btn-whatsapp btn-sm product-card-btn" />
      </div>
    </div>
  )
}
