import { useState, type FormEvent } from 'react'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { useDemoStore } from '../context/useDemoStore'
import type {
  MenuItem,
  OrderStatus,
  ReservationStatus,
} from '../types/menu'
import { formatCurrency } from '../utils/formatCurrency'
import { sampleMenuItems } from '../utils/sampleMenu'
import './AdminPage.css'

const orderStatuses: OrderStatus[] = [
  'Received',
  'Preparing',
  'Ready',
  'Completed',
  'Cancelled',
]

const reservationStatuses: ReservationStatus[] = [
  'Requested',
  'Confirmed',
  'Seated',
  'Cancelled',
]

interface MenuFormState {
  name: string
  description: string
  category: string
  price: string
  dietaryType: 'Veg' | 'Non-veg'
  imageUrl: string
}

const emptyMenuForm: MenuFormState = {
  name: '',
  description: '',
  category: '',
  price: '',
  dietaryType: 'Veg' as const,
  imageUrl: '',
}

function formatDemoDate(value: string) {
  return new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value))
}

function AdminPage() {
  const {
    menuItems,
    orders,
    reservations,
    saveMenuItem,
    deleteMenuItem,
    updateOrderStatus,
    updateReservationStatus,
  } = useDemoStore()
  const [formValues, setFormValues] = useState<MenuFormState>(emptyMenuForm)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [feedback, setFeedback] = useState('')

  const activeOrders = orders.filter((order) => order.status !== 'Cancelled')
  const demoRevenue = activeOrders.reduce((total, order) => total + order.subtotal, 0)

  const handleMenuSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!event.currentTarget.reportValidity()) {
      return
    }

    const item: MenuItem = {
      id: editingId ?? `sample-admin-${crypto.randomUUID()}`,
      name: formValues.name.trim(),
      description: formValues.description.trim(),
      category: formValues.category.trim(),
      price: Number(formValues.price),
      dietaryType: formValues.dietaryType,
      imageUrl: formValues.imageUrl.trim() || sampleMenuItems[0].imageUrl,
      imageAlt: `Illustrative sample photography for ${formValues.name.trim()}`,
    }

    const saved = saveMenuItem(item)

    if (!saved) {
      setFeedback('The sample item could not be saved in this browser.')
      return
    }

    setFeedback(editingId ? 'Sample food item updated.' : 'Sample food item added.')
    setEditingId(null)
    setFormValues(emptyMenuForm)
    event.currentTarget.reset()
  }

  const beginEdit = (item: MenuItem) => {
    setEditingId(item.id)
    setFormValues({
      name: item.name,
      description: item.description,
      category: item.category,
      price: String(item.price),
      dietaryType: item.dietaryType,
      imageUrl: item.imageUrl,
    })
    setFeedback('')
    document.getElementById('food-form')?.scrollIntoView({ behavior: 'smooth' })
  }

  const cancelEdit = () => {
    setEditingId(null)
    setFormValues(emptyMenuForm)
    setFeedback('')
  }

  return (
    <main className="demo-page admin-page" id="main-content">
      <section className="page-hero page-hero--compact">
        <div className="container">
          <p className="eyebrow eyebrow--gold">Local browser demo · no admin authentication</p>
          <h1>Admin <em>dashboard</em></h1>
          <p>Manage illustrative sample data stored only in this browser.</p>
        </div>
      </section>

      <div className="container admin-content">
        <p className="demo-disclaimer admin-disclaimer">
          This is a public demo dashboard, not a secured admin system. Orders, reservations, food
          and totals below are local sample data. No payments are processed and no real restaurant
          records are changed.
        </p>

        <section className="admin-stats" aria-label="Demo dashboard overview">
          <article className="admin-stat">
            <span>Demo orders</span>
            <strong>{orders.length}</strong>
            <small>{activeOrders.length} not cancelled</small>
          </article>
          <article className="admin-stat">
            <span>Demo revenue total</span>
            <strong>{formatCurrency(demoRevenue)}</strong>
            <small>Order values only · not payments</small>
          </article>
          <article className="admin-stat">
            <span>Sample food items</span>
            <strong>{menuItems.length}</strong>
            <small>All listings are demo data</small>
          </article>
          <article className="admin-stat">
            <span>Demo reservations</span>
            <strong>{reservations.length}</strong>
            <small>Not sent to the restaurant</small>
          </article>
        </section>

        <section className="admin-section" id="admin-food">
          <SectionHeading
            eyebrow="Menu management"
            title={<>Sample <em>food items.</em></>}
            description="Add, edit, or remove illustrative menu entries. All items remain marked as sample data."
          />
          <div className="admin-food-grid">
            <form className="admin-card admin-food-form" id="food-form" onSubmit={handleMenuSubmit}>
              <h2>{editingId ? 'Edit sample item' : 'Add sample item'}</h2>
              <label className="form-field">
                Food name
                <input
                  required
                  minLength={2}
                  maxLength={70}
                  value={formValues.name}
                  onChange={(event) =>
                    setFormValues((current) => ({ ...current, name: event.target.value }))
                  }
                  placeholder="e.g. Sample veg pulao"
                />
              </label>
              <label className="form-field">
                Sample description
                <textarea
                  required
                  minLength={5}
                  maxLength={180}
                  value={formValues.description}
                  onChange={(event) =>
                    setFormValues((current) => ({
                      ...current,
                      description: event.target.value,
                    }))
                  }
                  placeholder="Clearly describe this as an illustrative item"
                />
              </label>
              <div className="form-grid">
                <label className="form-field">
                  Category
                  <input
                    required
                    minLength={2}
                    maxLength={35}
                    value={formValues.category}
                    onChange={(event) =>
                      setFormValues((current) => ({
                        ...current,
                        category: event.target.value,
                      }))
                    }
                    placeholder="Tiffins"
                  />
                </label>
                <label className="form-field">
                  Sample price (₹)
                  <input
                    type="number"
                    required
                    min={1}
                    max={100000}
                    step={1}
                    value={formValues.price}
                    onChange={(event) =>
                      setFormValues((current) => ({ ...current, price: event.target.value }))
                    }
                    placeholder="250"
                  />
                </label>
                <label className="form-field">
                  Sample dietary label
                  <select
                    value={formValues.dietaryType}
                    onChange={(event) =>
                      setFormValues((current) => ({
                        ...current,
                        dietaryType: event.target.value as MenuFormState['dietaryType'],
                      }))
                    }
                  >
                    <option value="Veg">Veg (sample)</option>
                    <option value="Non-veg">Non-veg (sample)</option>
                  </select>
                </label>
                <label className="form-field">
                  Image URL (optional)
                  <input
                    type="url"
                    value={formValues.imageUrl}
                    onChange={(event) =>
                      setFormValues((current) => ({
                        ...current,
                        imageUrl: event.target.value,
                      }))
                    }
                    placeholder="https://…"
                  />
                </label>
              </div>
              {feedback && (
                <p className="form-feedback" role="status">
                  {feedback}
                </p>
              )}
              <div className="form-actions">
                <button className="button button--gold" type="submit">
                  {editingId ? <Pencil size={15} aria-hidden="true" /> : <Plus size={16} aria-hidden="true" />}
                  {editingId ? 'Save changes' : 'Add sample item'}
                </button>
                {editingId && (
                  <button className="text-link" type="button" onClick={cancelEdit}>
                    Cancel edit
                  </button>
                )}
              </div>
            </form>

            <div className="admin-card">
              <h2>Food list <span className="admin-count">{menuItems.length}</span></h2>
              {menuItems.length === 0 ? (
                <p className="form-hint">No sample food items. Add one using the form.</p>
              ) : (
                <ul className="admin-food-list">
                  {menuItems.map((item) => (
                    <li key={item.id}>
                      <img src={item.imageUrl} alt="" loading="lazy" />
                      <span className="admin-food-list__details">
                        <strong>{item.name}</strong>
                        <small>
                          Sample · {item.dietaryType} · {formatCurrency(item.price)}
                        </small>
                      </span>
                      <button
                        type="button"
                        aria-label={`Edit ${item.name}`}
                        onClick={() => beginEdit(item)}
                      >
                        <Pencil size={15} aria-hidden="true" />
                      </button>
                      <button
                        className="admin-delete-button"
                        type="button"
                        aria-label={`Delete ${item.name}`}
                        onClick={() => {
                          deleteMenuItem(item.id)
                          if (editingId === item.id) {
                            cancelEdit()
                          }
                        }}
                      >
                        <Trash2 size={15} aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>

        <section className="admin-section" id="admin-orders">
          <SectionHeading
            eyebrow="Order management"
            title={<>Demo <em>orders.</em></>}
            description="Change a demo order's status. No order has been sent to the restaurant."
          />
          <div className="admin-card admin-table-wrap">
            {orders.length === 0 ? (
              <p className="form-hint">
                No demo orders yet. Add sample items to the cart and submit the demo checkout.
              </p>
            ) : (
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Demo order</th>
                    <th>Customer</th>
                    <th>Items</th>
                    <th>Sample total</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id}>
                      <td>
                        <strong>{order.id.slice(0, 15)}</strong>
                        <small>{formatDemoDate(order.createdAt)}</small>
                      </td>
                      <td>
                        {order.customerName}
                        <small>{order.fulfillment}</small>
                      </td>
                      <td>{order.items.reduce((sum, line) => sum + line.quantity, 0)}</td>
                      <td>{formatCurrency(order.subtotal)}</td>
                      <td>
                        <select
                          aria-label={`Status for order ${order.id}`}
                          value={order.status}
                          onChange={(event) =>
                            updateOrderStatus(order.id, event.target.value as OrderStatus)
                          }
                        >
                          {orderStatuses.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </section>

        <section className="admin-section" id="admin-reservations">
          <SectionHeading
            eyebrow="Reservation management"
            title={<>Demo <em>reservations.</em></>}
            description="Review local demo requests and update their sample status."
          />
          <div className="admin-card admin-table-wrap">
            {reservations.length === 0 ? (
              <p className="form-hint">
                No demo reservation requests yet. Try the reservation form.
              </p>
            ) : (
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Guest</th>
                    <th>Date & time</th>
                    <th>Guests</th>
                    <th>Contact</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {reservations.map((reservation) => (
                    <tr key={reservation.id}>
                      <td>
                        <strong>{reservation.name}</strong>
                        <small>{reservation.id.slice(0, 14)}</small>
                      </td>
                      <td>
                        {reservation.date}
                        <small>{reservation.time}</small>
                      </td>
                      <td>{reservation.guests}</td>
                      <td>
                        {reservation.phone}
                        {reservation.email && <small>{reservation.email}</small>}
                      </td>
                      <td>
                        <select
                          aria-label={`Status for reservation ${reservation.id}`}
                          value={reservation.status}
                          onChange={(event) =>
                            updateReservationStatus(
                              reservation.id,
                              event.target.value as ReservationStatus,
                            )
                          }
                        >
                          {reservationStatuses.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </section>
      </div>
    </main>
  )
}

export default AdminPage
