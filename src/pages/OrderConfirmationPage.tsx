import { Check } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { useDemoStore } from '../context/useDemoStore'
import { formatCurrency } from '../utils/formatCurrency'
import './DemoPages.css'

function OrderConfirmationPage() {
  const { orderId } = useParams()
  const { orders } = useDemoStore()
  const order = orders.find((candidate) => candidate.id === orderId)

  return (
    <main className="demo-page" id="main-content">
      <section className="container confirmation-card">
        <span className="confirmation-card__mark" aria-hidden="true">
          <Check size={26} />
        </span>
        {order ? (
          <>
            <p className="eyebrow">Demo order saved in this browser</p>
            <h2>Thank you, {order.customerName}.</h2>
            <p>
              Demo reference: <strong>{order.id}</strong>
            </p>
            <p>
              Sample total: <strong>{formatCurrency(order.subtotal)}</strong> · {order.fulfillment}
            </p>
            <p className="demo-disclaimer">
              The restaurant has not received this order. No payment was made or processed.
            </p>
          </>
        ) : (
          <>
            <p className="eyebrow">Demo confirmation</p>
            <h2>Order details not found.</h2>
            <p>This demo order may have been cleared from this browser.</p>
          </>
        )}
        <div className="form-actions">
          <Link className="button button--gold" to="/menu">
            Back to sample menu
          </Link>
          <Link className="text-link" to="/">
            Return home
          </Link>
        </div>
      </section>
    </main>
  )
}

export default OrderConfirmationPage
