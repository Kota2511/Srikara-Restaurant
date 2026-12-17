import { useState } from 'react'
import { ArrowRight, Menu, ShoppingCart, UtensilsCrossed, X } from 'lucide-react'
import { Link } from 'react-router-dom'

const navigationLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Menu', to: '/menu' },
  { label: 'Reviews', to: '/reviews' },
  { label: 'Contact', to: '/contact' },
]

interface SiteHeaderProps {
  cartCount: number
  onCartOpen: () => void
}

function SiteHeader({ cartCount, onCartOpen }: SiteHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const closeMobileMenu = () => setMobileMenuOpen(false)

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link
          className="brand"
          to="/"
          aria-label="Srikara Restaurant home"
          onClick={closeMobileMenu}
        >
          <span className="brand__mark" aria-hidden="true">
            <UtensilsCrossed size={22} strokeWidth={1.6} />
          </span>
          <span className="brand__copy">
            <strong>SRIKARA</strong>
            <span className="brand__subtitle">RESTAURANT · AMALAPURAM</span>
            <span className="brand__telugu" lang="te">
              శ్రీకర రెస్టారెంట్
            </span>
          </span>
        </Link>

        <nav
          className={`primary-nav${mobileMenuOpen ? ' primary-nav--open' : ''}`}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          {navigationLinks.map((link) => (
            <Link key={link.to} to={link.to} onClick={closeMobileMenu}>
              {link.label}
            </Link>
          ))}
          <a
            className="button button--gold primary-nav__order"
            href="/menu"
            onClick={closeMobileMenu}
          >
            Order Now <ArrowRight size={16} aria-hidden="true" />
          </a>
        </nav>

        <div className="site-header__actions">
          <button
            className="cart-button"
            type="button"
            onClick={onCartOpen}
            aria-label={`Open sample cart with ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
          >
            <ShoppingCart size={19} aria-hidden="true" />
            <span className="cart-button__label">Cart</span>
            <span className="cart-button__count" aria-hidden="true">
              {cartCount}
            </span>
          </button>
          <Link className="button button--gold site-header__order" to="/menu">
            Order Now <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <button
            className="mobile-menu-button"
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
          >
            {mobileMenuOpen ? (
              <X size={22} aria-hidden="true" />
            ) : (
              <Menu size={22} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  )
}

export default SiteHeader
