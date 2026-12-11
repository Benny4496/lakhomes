import { MessageCircle } from 'lucide-react'
import { WHATSAPP_PHONE } from '../../utils/constants.js'
import { createProductMessage, createWhatsAppUrl } from '../../utils/whatsapp.js'

function ProductCard({ product }) {
  return (
    <article className="content-card product-card">
      <div className="product-card__image">
        {product.image ? (
          <img
            src={product.image}
            alt={product.imageAlt || product.name}
            loading="lazy"
            onError={(event) => {
              event.currentTarget.hidden = true
              event.currentTarget.nextElementSibling.hidden = false
            }}
          />
        ) : null}
        <span className="image-fallback" hidden={Boolean(product.image)}>
          Image unavailable
        </span>
      </div>
      <div className="product-card__body">
        <p className="card-kicker">{product.category}</p>
        <h3>{product.name}</h3>
        {product.sku ? <p className="product-card__sku">SKU: {product.sku}</p> : null}
        {product.description ? <p>{product.description}</p> : null}
        <a
          className="text-link"
          href={createWhatsAppUrl(WHATSAPP_PHONE, createProductMessage(product))}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle aria-hidden="true" size={17} />
          Enquire about this door
        </a>
      </div>
    </article>
  )
}

export default ProductCard
