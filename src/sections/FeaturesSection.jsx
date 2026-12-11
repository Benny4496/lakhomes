import Container from '../components/common/Container.jsx'
import SectionHeading from '../components/common/SectionHeading.jsx'
import FeatureCard from '../components/cards/FeatureCard.jsx'
import { features } from '../data/features.js'

function FeaturesSection() {
  return (
    <section className="section section--dark" id="features">
      <Container>
        <SectionHeading
          className="section-heading--center"
          title="What matters to you matters to us."
          description="These draft value themes need business-owner approval before publication."
        />
        <div className="feature-grid">
          {features.map((feature) => <FeatureCard key={feature.id} feature={feature} />)}
        </div>
      </Container>
    </section>
  )
}

export default FeaturesSection
