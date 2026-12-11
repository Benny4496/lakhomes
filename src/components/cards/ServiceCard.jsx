import { MessageCircle, Wrench } from 'lucide-react'
import { WHATSAPP_PHONE } from '../../utils/constants.js'
import { createServiceMessage, createWhatsAppUrl } from '../../utils/whatsapp.js'

function ServiceCard({ service }) {
  const Icon = service.icon === 'Wrench' ? Wrench : null

  return (
    <article className="content-card service-card">
      {service.image ? (
        <img className="service-card__image" src={service.image} alt={service.imageAlt || ''} loading="lazy" />
      ) : null}
      {Icon ? <Icon className="service-card__icon" aria-hidden="true" size={26} /> : null}
      {service.isDraft ? <span className="draft-label">Draft — confirm before publishing</span> : null}
      <h3>{service.name}</h3>
      {service.description ? <p>{service.description}</p> : null}
      <a
        className="text-link"
        href={createWhatsAppUrl(WHATSAPP_PHONE, createServiceMessage(service.name))}
        target="_blank"
        rel="noopener noreferrer"
      >
        <MessageCircle aria-hidden="true" size={17} />
        Ask about this service
      </a>
    </article>
  )
}

export default ServiceCard
