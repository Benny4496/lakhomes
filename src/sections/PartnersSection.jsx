import Container from '../components/common/Container.jsx'
import SectionHeading from '../components/common/SectionHeading.jsx'
import PartnerCard from '../components/cards/PartnerCard.jsx'
import { partners } from '../data/partners.js'

function PartnersSection() {
  return (
    <section className="section section--light" id="partners">
      <Container>
        <SectionHeading
          title="Our partners"
          description="Partner names and logos will appear here once they have been confirmed."
        />
        {partners.length ? (
          <div className="partner-grid">
            {partners.map((partner) => <PartnerCard key={partner.id} partner={partner} />)}
          </div>
        ) : (
          <p className="empty-note">No partner brands have been supplied yet.</p>
        )}
      </Container>
    </section>
  )
}

export default PartnersSection
