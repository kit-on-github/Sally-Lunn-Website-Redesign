
import { useState } from 'react'
import { Link } from 'react-router'

import './Header.css'

function Header() {
  const [isOpen, setIsOpen] = useState(false)

  function closeMenu() {
    setIsOpen(false)
  }

  return (
    <header className="site-header">

      {/* Left navigation */}
      <nav className="nav-left">
        <Link to="/about">About Us</Link>
        <Link to="/menu">Menu</Link>
      </nav>

      {/* Centered logo */}
      <Link to="/" className="site-logo" onClick={closeMenu}>
        <span>Sally Lunn's</span>
        <span className="site-tagline">Tea Room & Restaurant</span>
        <span className="site-location">Chester, NJ</span>
      </Link>

      {/* Right navigation */}
      <nav className="nav-right">
        <Link to="/catering">Catering</Link>
        <Link to="/rentals">Rentals</Link>
      </nav>

      {/* Mobile navigation button */}
      <button
        type="button"
        className="menu-toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle navigation menu"
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
      >
        ☰
      </button>

      {/* Mobile navigation */}
      <nav
        id="mobile-navigation"
        className={isOpen ? 'mobile-nav nav-open' : 'mobile-nav'}
      >
        <Link to="/" onClick={closeMenu}>Home</Link>
        <Link to="/about" onClick={closeMenu}>About Us</Link>
        <Link to="/menu" onClick={closeMenu}>Menu</Link>
        <Link to="/catering" onClick={closeMenu}>Catering</Link>
        <Link to="/rentals" onClick={closeMenu}>Rentals</Link>
      </nav>

    </header>
  )
}

export default Header