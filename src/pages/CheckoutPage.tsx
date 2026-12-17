import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDemoStore } from '../context/useDemoStore'
import type { FulfillmentMethod } from '../types/menu'
import { formatCurrency } from '../utils/formatCurrency'
import './DemoPages.css'

function CheckoutPage() {
  const { cartItems, cartSubtotal, createDemoOrder } = useDemoStore()
  const [fulfillment, setFulfillment] = useState<FulfillmentMethod>('Pickup')
  const [errorMessage, setErrorMessage] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget

    if (!form.reportValidity()) {
      return
    }

    const formData = new FormData(form)

    try {
      const orderId = createDemoOrder({
        customerName: String(formData.get('name')).trim(),
        phone: String(formData.get('phone')).trim(),
        fulfillment,
        deliveryAddress:
          fulfillment === 'Delivery' ? String(formData.get('address')).trim() : '',
      })

      navigate(`/order-confirmation/${encodeURIComponent(orderId)}`)
    } catch (error) {
      console.error('Unable to create the demo order.', error)
      setErrorMessage(
        error instanceof Error ? error.message : 'The demo order could not be created.',
      )
    }
  }

  return (
    <main className="demo-page" id="main-content">
      <section className="page-hero page-hero--compact">
        <div className="container">
          <p className="eyebrow eyebrow--gold">No payment is collected</p>
          <h1>Demo <em>checkout</em></h1>
          <p>Submit a local demo order to preview the customer flow.</p>
        </div>
      </section>

      {cartItems.length === 0 ? (
        <section className="container empty-results checkout-empty">
          <h2>Your cart is empty</h2>
          <p>Add sample menu items before trying the checkout demo.</p>
          <Link className="button button--gold" to="/menu">
            Browse sample menu
          </Link>
        </section>
      ) : (
        <div className="container form-page">
          <form className="form-card" onSubmit={handleSubmit}>
            <h2>Contact and fulfilment</h2>
            <p className="demo-disclaimer">
              This is a demo only. No order is sent to the restaurant and no payment is processed.
            </p>
            <div className="form-grid">
              <label className="form-field form-field--full">
                Full name
                <input
                  autoComplete="name"
                  name="name"
                  required
                  minLength={2}
                  maxLength={80}
                  placeholder="Your name"
                />
              </label>
              <label className="form-field">
                Phone number
                <input
                  autoComplete="tel"
                  name="phone"
                  type="tel"
                  required
                  minLength={7}
                  maxLength={15}
                  pattern="[0-9]{7,15}"
                  title="Enter a phone number using 7 to 15 digits."
                  placeholder="Your phone number"
                />
              </label>
              <label className="form-field">
                Order type
                <select
                  value={fulfillment}
                  onChange={(event) => setFulfillment(event.target.value as FulfillmentMethod)}
                >
                  <option value="Pickup">Pickup</option>
                  <option value="Dine-in">Dine-in</option>
                  <option value="Delivery">Delivery</option>
                </select>
              </label>
              {fulfillment === 'Delivery' && (
                <label className="form-field form-field--full">
                  Delivery address
                  <textarea
                    autoComplete="street-address"
                    name="address"
                    required
                    minLength={8}
                    maxLength={240}
                    placeholder="Enter your delivery address"
                  />
                </label>
              )}
            </div>
            {errorMessage && (
              <p className="form-feedback form-feedback--error" role="alert">
                {errorMessage}
              </p>
            )}
            <div className="form-actions">
              <button className="button button--gold" type="submit">
                Place demo order (no payment)
              </button>
              <Link className="text-link" to="/menu">
                Back to sample menu
              </Link>
            </div>
          </form>

          <aside className="summary-card" aria-label="Demo order summary">
            <h2>Sample order summary</h2>
            <p className="demo-disclaimer">Illustrative items and prices only.</p>
            {cartItems.map(({ item, quantity }) => (
              <div className="summary-line" key={item.id}>
                <span>
                  {item.name} × {quantity}
                </span>
                <strong>{formatCurrency(item.price * quantity)}</strong>
              </div>
            ))}
            <div className="summary-total">
              <span>Sample total</span>
              <strong>{formatCurrency(cartSubtotal)}</strong>
            </div>
          </aside>
        </div>
      )}
    </main>
  )
}

export default CheckoutPage
