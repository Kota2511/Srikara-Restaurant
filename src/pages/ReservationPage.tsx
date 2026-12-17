import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { useDemoStore } from '../context/useDemoStore'
import './DemoPages.css'

const timeSlots = Array.from({ length: 24 }, (_, index) => {
  const hour = 11 + Math.floor(index / 2)
  const minute = index % 2 === 0 ? '00' : '30'
  return `${String(hour).padStart(2, '0')}:${minute}`
})

function getTodayDate() {
  const today = new Date()
  today.setMinutes(today.getMinutes() - today.getTimezoneOffset())
  return today.toISOString().slice(0, 10)
}

function ReservationPage() {
  const { createDemoReservation } = useDemoStore()
  const [confirmation, setConfirmation] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const today = getTodayDate()

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget

    if (!form.reportValidity()) {
      return
    }

    const formData = new FormData(form)
    const date = String(formData.get('date'))

    if (date < today) {
      setErrorMessage('Choose today or a future date for the demo reservation.')
      return
    }

    try {
      const reservationId = createDemoReservation({
        name: String(formData.get('name')).trim(),
        phone: String(formData.get('phone')).trim(),
        email: String(formData.get('email')).trim(),
        date,
        time: String(formData.get('time')),
        guests: Number(formData.get('guests')),
        note: String(formData.get('note')).trim(),
      })
      setConfirmation(
        `Demo request ${reservationId} was saved in this browser. The restaurant has not received it.`,
      )
      setErrorMessage('')
      form.reset()
    } catch (error) {
      console.error('Unable to save the demo reservation.', error)
      setErrorMessage(
        error instanceof Error ? error.message : 'The demo reservation could not be saved.',
      )
    }
  }

  return (
    <main className="demo-page" id="main-content">
      <section className="page-hero page-hero--compact">
        <div className="container">
          <p className="eyebrow eyebrow--gold">Plan a visit</p>
          <h1>Table <em>reservation</em></h1>
          <p>Send a demo reservation request. Opening hours are daily, 11 AM–11 PM.</p>
        </div>
      </section>

      <div className="container form-page">
        <form className="form-card" onSubmit={handleSubmit}>
          <h2>Reservation details</h2>
          <p className="demo-disclaimer">
            Demo only: this request is stored in this browser and is not sent to the restaurant.
          </p>
          <div className="form-grid">
            <label className="form-field">
              Name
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
              Email (optional)
              <input
                autoComplete="email"
                name="email"
                type="email"
                maxLength={120}
                placeholder="you@example.com"
              />
            </label>
            <label className="form-field">
              Number of guests
              <select name="guests" defaultValue="2" required>
                {Array.from({ length: 12 }, (_, index) => index + 1).map((count) => (
                  <option key={count} value={count}>
                    {count} {count === 1 ? 'guest' : 'guests'}
                  </option>
                ))}
              </select>
            </label>
            <label className="form-field">
              Date
              <input name="date" type="date" min={today} required />
            </label>
            <label className="form-field">
              Time
              <select name="time" defaultValue="" required>
                <option value="" disabled>
                  Select a time
                </option>
                {timeSlots.map((time) => (
                  <option key={time} value={time}>
                    {new Intl.DateTimeFormat('en-IN', {
                      hour: 'numeric',
                      minute: '2-digit',
                    }).format(new Date(`2000-01-01T${time}:00`))}
                  </option>
                ))}
              </select>
            </label>
            <label className="form-field form-field--full">
              Note (optional)
              <textarea name="note" maxLength={300} placeholder="Anything else we should know?" />
            </label>
          </div>
          {errorMessage && (
            <p className="form-feedback form-feedback--error" role="alert">
              {errorMessage}
            </p>
          )}
          {confirmation && (
            <p className="form-feedback" role="status">
              {confirmation}
            </p>
          )}
          <div className="form-actions">
            <button className="button button--gold" type="submit">
              Save demo reservation
            </button>
            <Link className="text-link" to="/contact">
              Contact details
            </Link>
          </div>
        </form>

        <aside className="summary-card">
          <h2>Visit Srikara</h2>
          <p className="summary-line">
            <span>Hours</span>
            <strong>Every day, 11 AM–11 PM</strong>
          </p>
          <p className="form-hint">
            A saved demo reservation is visible in the Admin demo page on this browser only.
          </p>
        </aside>
      </div>
    </main>
  )
}

export default ReservationPage
