import Header from './components/layout/Header.jsx'
import Footer from './components/layout/Footer.jsx'
import AboutSection from './sections/AboutSection.jsx'
import CollectionsSection from './sections/CollectionsSection.jsx'
import ContactSection from './sections/ContactSection.jsx'
import DemoSection from './sections/DemoSection.jsx'
import FeaturesSection from './sections/FeaturesSection.jsx'
import HeroSection from './sections/HeroSection.jsx'
import PartnersSection from './sections/PartnersSection.jsx'
import ServicesSection from './sections/ServicesSection.jsx'
import WhatsAppButton from './components/common/WhatsAppButton.jsx'

function App() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <FeaturesSection />
        <CollectionsSection />
        <ServicesSection />
        <PartnersSection />
        <ContactSection />
        <DemoSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}

export default App
