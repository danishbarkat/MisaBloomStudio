import { WHATSAPP_URL } from '../data/constants'

export default function WhatsAppButton({ label = 'Order via WhatsApp', className = 'btn btn-whatsapp' }) {
  return (
    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={className}>
      {label}
    </a>
  )
}
