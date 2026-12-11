import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import Button from '../common/Button.jsx'
import { BRAND_NAME, LOGO_IMAGE, WHATSAPP_MESSAGES, WHATSAPP_PHONE } from '../../utils/constants.js'
import { createWhatsAppUrl } from '../../utils/whatsapp.js'
import Navbar from './Navbar.jsx'

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuButtonRef = useRef(null)

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape' && isMenuOpen) {
        setIsMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isMenuOpen])

  function closeMenu() {
    setIsMenuOpen(false)
    if (window.matchMedia('(max-width: 900px)').matches) {
      menuButtonRef.current?.focus()
    }
  }

  return (
    <header className="site-header" id="home">
      <a className="site-header__brand" href="#home" aria-label={`${BRAND_NAME} home`}>
        <img src={LOGO_IMAGE} alt={`${BRAND_NAME} — Premium Doors & Home Solutions`} />
      </a>
      <div className="site-header__actions">
        <Navbar isOpen={isMenuOpen} onNavigate={closeMenu} />
        <Button
          as="a"
          className="button--gold header-demo"
          href={createWhatsAppUrl(WHATSAPP_PHONE, WHATSAPP_MESSAGES.demo)}
          target="_blank"
          rel="noopener noreferrer"
        >
          Book a Demo
        </Button>
        <button
          ref={menuButtonRef}
          aria-controls="primary-navigation"
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="menu-toggle"
          onClick={() => setIsMenuOpen((open) => !open)}
          type="button"
        >
          {isMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
    </header>
  )
}

export default Header
