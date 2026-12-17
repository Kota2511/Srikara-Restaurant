import { useState } from 'react'
import { Clock3 } from 'lucide-react'
import { Outlet, useNavigate } from 'react-router-dom'
import CartDrawer from '../components/CartDrawer'
import SiteFooter from '../components/SiteFooter'
import SiteHeader from '../components/SiteHeader'
import { useDemoStore } from '../context/useDemoStore'

function SiteLayout() {
  const [cartOpen, setCartOpen] = useState(false)
  const navigate = useNavigate()
  const { cartCount, cartItems, removeCartItem, updateCartQuantity, storageError } =
    useDemoStore()

  return (
    <>
      {storageError && (
        <div className="storage-error" role="alert">
          {storageError}
        </div>
      )}
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div className="announcement-bar">
        <div className="container announcement-bar__inner">
          <span>Amalapuram, Andhra Pradesh</span>
          <span className="announcement-bar__separator" aria-hidden="true">
            ·
          </span>
          <a href="tel:09393959697">Call us: 09393959697</a>
          <span className="announcement-bar__hours">
            <Clock3 size={13} aria-hidden="true" />
            Open daily, 11 AM–11 PM
          </span>
        </div>
      </div>
      <SiteHeader cartCount={cartCount} onCartOpen={() => setCartOpen(true)} />
      <Outlet />
      <SiteFooter />
      {cartOpen && (
        <CartDrawer
          items={cartItems}
          onClose={() => setCartOpen(false)}
          onQuantityChange={updateCartQuantity}
          onRemove={removeCartItem}
          onCheckout={() => {
            setCartOpen(false)
            navigate('/checkout')
          }}
        />
      )}
    </>
  )
}

export default SiteLayout
