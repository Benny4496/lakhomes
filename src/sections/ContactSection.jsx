import { MapPin, MessageCircle } from 'lucide-react'
import Container from '../components/common/Container.jsx'
import { BUSINESS_LOCATION, WHATSAPP_MESSAGES, WHATSAPP_PHONE } from '../utils/constants.js'
import { createWhatsAppUrl } from '../utils/whatsapp.js'

function ContactSection() {
  return (
    <section className="section section--dark contact-section" id="contact">
      <Container className="contact-grid">
        <div>
          <p className="eyebrow">Start a conversation</p>
          <h2>Let’s find the right next step.</h2>
          <p>For questions about the sample door visuals or the showroom, reach Lak Home on WhatsApp.</p>
        </div>
        <div className="contact-details">
          <p><MapPin aria-hidden="true" /> {BUSINESS_LOCATION}</p>
          <p><MessageCircle aria-hidden="true" /> {WHATSAPP_PHONE}</p>
          <p className="contact-note">WhatsApp number supplied by the owner; country code and account registration are not verified.</p>
          <a
            className="button button--gold"
            href={createWhatsAppUrl(WHATSAPP_PHONE, WHATSAPP_MESSAGES.general)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle aria-hidden="true" size={18} /> Message us on WhatsApp
          </a>
        </div>
      </Container>
    </section>
  )
}

export default ContactSection
