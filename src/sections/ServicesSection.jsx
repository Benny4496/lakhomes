import Container from '../components/common/Container.jsx'
import SectionHeading from '../components/common/SectionHeading.jsx'
import ServiceCard from '../components/cards/ServiceCard.jsx'
import { services } from '../data/services.js'

function ServicesSection() {
  return (
    <section className="section section--cream" id="services">
      <Container>
        <SectionHeading
          title="How we can help"
          description="Service information is being confirmed. Contact Lak Home directly to ask about your requirements."
        />
        <div className="service-grid">
          {services.map((service) => <ServiceCard key={service.id} service={service} />)}
        </div>
      </Container>
    </section>
  )
}

export default ServicesSection
