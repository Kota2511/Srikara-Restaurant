import { Minus, Plus, ShoppingCart, Trash2, X } from 'lucide-react'
import type { CartLine } from '../types/menu'

interface CartDrawerProps {
  items: CartLine[]
  onClose: () => void
  onQuantityChange: (itemId: string, quantity: number) => void
  onRemove: (itemId: string) => void
  onCheckout: () => void
}

const formatPrice = (price: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price)

function CartDrawer({
  items,
  onClose,
  onQuantityChange,
  onRemove,
  onCheckout,
}: CartDrawerProps) {
  const subtotal = items.reduce(
    (total, line) => total + line.item.price * line.quantity,
    0,
  )

  return (
    <div className="cart-layer">
      <button
        className="cart-backdrop"
        type="button"
        aria-label="Close sample cart"
        onClick={onClose}
      />
      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
      >
        <div className="cart-drawer__header">
          <div>
            <p className="eyebrow">Srikara Restaurant</p>
            <h2 id="cart-title">Your sample cart</h2>
          </div>
          <button
            className="icon-button"
            type="button"
            aria-label="Close cart"
            onClick={onClose}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <p className="cart-notice">
          Preview only: these sample items and prices are not verified offerings. Demo checkout
          saves locally; no payment is processed.
        </p>

        {items.length === 0 ? (
          <div className="cart-empty">
            <span className="cart-empty__icon" aria-hidden="true">
              <ShoppingCart size={24} />
            </span>
            <h3>Your cart is waiting</h3>
            <p>Add a sample menu item to preview the cart.</p>
            <button className="text-link" type="button" onClick={onClose}>
              Browse sample menu
            </button>
          </div>
        ) : (
          <>
            <ul className="cart-items">
              {items.map(({ item, quantity }) => (
                <li className="cart-item" key={item.id}>
                  <img src={item.imageUrl} alt="" loading="lazy" />
                  <div className="cart-item__details">
                    <span className="sample-badge">Sample</span>
                    <h3>{item.name}</h3>
                    <strong>{formatPrice(item.price)}</strong>
                    <div className="quantity-control" aria-label={`Quantity for ${item.name}`}>
                      <button
                        type="button"
                        aria-label={`Remove one ${item.name}`}
                        onClick={() => onQuantityChange(item.id, quantity - 1)}
                      >
                        <Minus size={14} aria-hidden="true" />
                      </button>
                      <span aria-live="polite">{quantity}</span>
                      <button
                        type="button"
                        aria-label={`Add one ${item.name}`}
                        onClick={() => onQuantityChange(item.id, quantity + 1)}
                      >
                        <Plus size={14} aria-hidden="true" />
                      </button>
                    </div>
                    <button
                      className="cart-item__remove"
                      type="button"
                      aria-label={`Remove ${item.name} from cart`}
                      onClick={() => onRemove(item.id)}
                    >
                      <Trash2 size={13} aria-hidden="true" />
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="cart-drawer__footer">
              <div className="cart-subtotal">
                <span>Sample subtotal</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>
              <button className="button button--gold" type="button" onClick={onCheckout}>
                Continue to demo checkout
              </button>
              <p className="cart-checkout-note">Demo only. No payment is collected.</p>
              <button className="text-link" type="button" onClick={onClose}>
                Continue browsing
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}

export default CartDrawer
