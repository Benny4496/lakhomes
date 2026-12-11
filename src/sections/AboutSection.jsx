import { MapPin, UsersRound } from 'lucide-react'
import Container from '../components/common/Container.jsx'
import SectionHeading from '../components/common/SectionHeading.jsx'
import { company } from '../data/company.js'
import { BUSINESS_LOCATION, FOUNDERS } from '../utils/constants.js'

function AboutSection() {
  return (
    <section className="section section--light" id="about">
      <Container className={`about-grid${company.image ? ' about-grid--with-image' : ''}`}>
        <div>
          <p className="eyebrow">A little about us</p>
          <SectionHeading
            title={company.heading}
            description={company.introduction}
          />
          <p className="about-vision">{company.vision}</p>
          <p className="draft-label">Company and vision copy — owner review required</p>
        </div>
        {company.image ? (
          <img
            className="about-image"
            src={company.image}
            alt={company.imageAlt}
            loading="lazy"
          />
        ) : null}
        <div className="about-facts">
          <div className="about-fact">
            <MapPin aria-hidden="true" />
            <div>
              <span>Location</span>
              <strong>{BUSINESS_LOCATION}</strong>
            </div>
          </div>
          <div className="about-fact">
            <UsersRound aria-hidden="true" />
            <div>
              <span>Founders</span>
              <strong>{FOUNDERS.join(' & ')}</strong>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default AboutSection
