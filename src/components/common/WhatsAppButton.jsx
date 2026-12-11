import { MessageCircle } from 'lucide-react'
import { WHATSAPP_MESSAGES, WHATSAPP_PHONE } from '../../utils/constants.js'
import { createWhatsAppUrl } from '../../utils/whatsapp.js'

function WhatsAppButton({
  className = 'whatsapp-button--floating',
  message = WHATSAPP_MESSAGES.general,
}) {
  return (
    <a
      className={`whatsapp-button ${className}`.trim()}
      href={createWhatsAppUrl(WHATSAPP_PHONE, message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle aria-hidden="true" size={20} />
      <span>WhatsApp</span>
    </a>
  )
}

export default WhatsAppButton
