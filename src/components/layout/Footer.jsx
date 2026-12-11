import { ArrowUpRight, MapPin } from 'lucide-react'
import { navigationItems } from '../../data/navigation.js'
import {
  BRAND_NAME,
  BUSINESS_LOCATION,
  LOGO_IMAGE,
  WHATSAPP_MESSAGES,
  WHATSAPP_PHONE,
} from '../../utils/constants.js'
import { createWhatsAppUrl } from '../../utils/whatsapp.js'

const currentYear = new Date().getFullYear()

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__main">
        <a className="site-footer__brand" href="#home" aria-label={`${BRAND_NAME} home`}>
          <img src={LOGO_IMAGE} alt={`${BRAND_NAME} — Premium Doors & Home Solutions`} />
        </a>
        <p><MapPin aria-hidden="true" size={16} /> {BUSINESS_LOCATION}</p>
        <a
          className="footer-whatsapp"
          href={createWhatsAppUrl(WHATSAPP_PHONE, WHATSAPP_MESSAGES.general)}
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp enquiry <ArrowUpRight aria-hidden="true" size={16} />
        </a>
      </div>
      <nav className="footer-nav" aria-label="Footer navigation">
        {navigationItems.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
      </nav>
      <p className="site-footer__copyright">© {currentYear} {BRAND_NAME}. Door images are illustrative samples.</p>
    </footer>
  )
}

export default Footer
