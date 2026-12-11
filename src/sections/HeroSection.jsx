import { useEffect, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react'
import Button from '../components/common/Button.jsx'
import { heroSlides } from '../data/heroSlides.js'
import { HERO_AUTOPLAY_INTERVAL, WHATSAPP_MESSAGES, WHATSAPP_PHONE } from '../utils/constants.js'
import { createWhatsAppUrl } from '../utils/whatsapp.js'

function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)
  const activeSlide = heroSlides[activeIndex]

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches)

    updatePreference()
    mediaQuery.addEventListener('change', updatePreference)
    return () => mediaQuery.removeEventListener('change', updatePreference)
  }, [])

  useEffect(() => {
    if (isPaused || prefersReducedMotion || heroSlides.length < 2) return undefined

    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % heroSlides.length)
    }, HERO_AUTOPLAY_INTERVAL)

    return () => window.clearInterval(timer)
  }, [isPaused, prefersReducedMotion])

  function showPreviousSlide() {
    setActiveIndex((index) => (index - 1 + heroSlides.length) % heroSlides.length)
  }

  function showNextSlide() {
    setActiveIndex((index) => (index + 1) % heroSlides.length)
  }

  return (
    <section
      className="hero"
      aria-label="Featured door imagery"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsPaused(false)
      }}
      onFocus={() => setIsPaused(true)}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="hero__copy">
        <p className="eyebrow">{activeSlide.eyebrow}</p>
        <h1>{activeSlide.title}</h1>
        <p className="hero__description">{activeSlide.description}</p>
        <div className="hero__actions">
          <Button as="a" className="button--gold" href="#collections">
            Explore Collections <ArrowDown aria-hidden="true" size={17} />
          </Button>
          <Button
            as="a"
            className="button--outline"
            href={createWhatsAppUrl(WHATSAPP_PHONE, WHATSAPP_MESSAGES.demo)}
            target="_blank"
            rel="noopener noreferrer"
          >
            Book a Demo
          </Button>
        </div>
        <div className="hero__controls" aria-label="Slideshow controls">
          <button type="button" aria-label="Previous slide" onClick={showPreviousSlide}>
            <ArrowLeft aria-hidden="true" size={18} />
          </button>
          <div className="hero__indicators" aria-label="Choose a slide">
            {heroSlides.map((slide, index) => (
              <button
                key={slide.image}
                type="button"
                aria-label={`Show slide ${index + 1}`}
                aria-current={index === activeIndex ? 'true' : undefined}
                className={index === activeIndex ? 'is-active' : ''}
                onClick={() => setActiveIndex(index)}
              />
            ))}
          </div>
          <button type="button" aria-label="Next slide" onClick={showNextSlide}>
            <ArrowRight aria-hidden="true" size={18} />
          </button>
          <span className="hero__slide-count">
            {String(activeIndex + 1).padStart(2, '0')} / {String(heroSlides.length).padStart(2, '0')}
          </span>
        </div>
      </div>
      <div className="hero__visual" aria-live="polite">
        <img
          key={activeSlide.image}
          src={activeSlide.image}
          alt={activeSlide.imageAlt}
          fetchPriority={activeIndex === 0 ? 'high' : 'auto'}
        />
        <span className="hero__image-caption">Illustrative door imagery</span>
      </div>
    </section>
  )
}

export default HeroSection
