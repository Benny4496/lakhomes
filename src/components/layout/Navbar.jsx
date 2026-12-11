import { useEffect, useRef } from 'react'
import { navigationItems } from '../../data/navigation.js'

function Navbar({ isOpen, onNavigate }) {
  const firstLinkRef = useRef(null)

  useEffect(() => {
    if (isOpen) firstLinkRef.current?.focus()
  }, [isOpen])

  return (
    <nav
      className={`site-nav-panel${isOpen ? ' is-open' : ''}`}
      id="primary-navigation"
      aria-label="Main navigation"
      aria-hidden={!isOpen && undefined}
    >
      <ul className="site-nav">
        {navigationItems.map((item, index) => (
          <li key={item.href}>
            <a
              ref={index === 0 ? firstLinkRef : undefined}
              href={item.href}
              onClick={onNavigate}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Navbar
