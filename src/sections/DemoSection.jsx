import { CalendarDays } from 'lucide-react'
import Container from '../components/common/Container.jsx'
import { WHATSAPP_MESSAGES, WHATSAPP_PHONE } from '../utils/constants.js'
import { createWhatsAppUrl } from '../utils/whatsapp.js'

function DemoSection() {
  return (
    <section className="demo-section" id="demo">
      <Container className="demo-section__inner">
        <div>
          <p className="eyebrow">When you’re ready</p>
          <h2>Ask about a showroom demo.</h2>
          <p>Send a request and the Lak Home team can share available dates. No booking is made on this website.</p>
        </div>
        <a
          className="button button--dark"
          href={createWhatsAppUrl(WHATSAPP_PHONE, WHATSAPP_MESSAGES.demo)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <CalendarDays aria-hidden="true" size={18} /> Request a demo
        </a>
      </Container>
    </section>
  )
}

export default DemoSection
