import { ArrowRight, Clock3, MapPin, Phone, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading'
import './DemoPages.css'

const address =
  'Black Bridge Main Road, Near Mummidivaram Gate, Amalapuram, Andhra Pradesh 533201'

const mapDirectionsUrl =
  'https://www.google.com/maps/dir/?api=1&destination=Black%20Bridge%20Main%20Road%2C%20Near%20Mummidivaram%20Gate%2C%20Amalapuram%2C%20Andhra%20Pradesh%20533201'

export function AboutPage() {
  return (
    <main className="demo-page" id="main-content">
      <section className="page-hero page-hero--compact">
        <div className="container">
          <p className="eyebrow eyebrow--gold">Srikara Restaurant · Amalapuram</p>
          <h1>About <em>Srikara</em></h1>
          <p lang="te">శ్రీకర రెస్టారెంట్</p>
        </div>
      </section>
      <section className="container content-page">
        <SectionHeading
          eyebrow="A place at the table"
          title={<>Andhra cuisine, <em>in Amalapuram.</em></>}
          description="Srikara Restaurant is an Andhra restaurant on Black Bridge Main Road in Amalapuram. Visit for dine-in or use the reported drive-through and no-contact delivery options."
        />
        <div className="content-page__grid">
          <article className="content-card">
            <h2>Plan your visit</h2>
            <p>
              The restaurant is open Monday to Sunday, 11 AM–11 PM. The reported average price
              range is ₹200–₹400; actual menu prices have not been verified.
            </p>
            <Link to="/menu">View clearly labeled sample menu</Link>
          </article>
          <article className="content-card">
            <h2>Find Srikara</h2>
            <address>{address}</address>
            <p>No restaurant history or unverified claims are included on this page.</p>
            <Link to="/contact">Contact and directions</Link>
          </article>
        </div>
        <div className="reservation-cta">
          <div>
            <strong>Planning to visit?</strong>
            <span>Try a local-only demo reservation.</span>
          </div>
          <Link className="button button--gold" to="/reserve">
            Reserve a table <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  )
}

export function ReviewsPage() {
  return (
    <main className="demo-page" id="main-content">
      <section className="page-hero page-hero--compact">
        <div className="container">
          <p className="eyebrow eyebrow--gold">Customer feedback</p>
          <h1>Reviews at <em>a glance.</em></h1>
          <p>Only the supplied rating and review count are shown here.</p>
        </div>
      </section>
      <section className="container content-page">
        <div className="rating-card reviews-page-card">
          <span className="rating-card__label">Google rating supplied for Srikara Restaurant</span>
          <div className="rating-card__score">
            <strong>4.6</strong>
            <span>/ 5</span>
          </div>
          <div className="rating-card__stars" aria-label="4.6 out of 5 stars">
            {Array.from({ length: 5 }, (_, index) => (
              <Star key={index} size={20} fill="currentColor" strokeWidth={1.2} />
            ))}
          </div>
          <p>1,386 reviews</p>
          <p className="demo-disclaimer">
            Individual customer testimonials are intentionally not displayed because none were
            supplied for this project.
          </p>
          <a href={mapDirectionsUrl} target="_blank" rel="noreferrer">
            Find the restaurant on Google Maps
          </a>
        </div>
      </section>
    </main>
  )
}

export function ContactPage() {
  return (
    <main className="demo-page" id="main-content">
      <section className="page-hero page-hero--compact">
        <div className="container">
          <p className="eyebrow eyebrow--gold">We are easy to find</p>
          <h1>Contact <em>Srikara.</em></h1>
          <p>Call the restaurant, check today’s hours, or get directions.</p>
        </div>
      </section>
      <section className="container content-page">
        <SectionHeading
          eyebrow="Srikara Restaurant · శ్రీకర రెస్టారెంట్"
          title={<>Visit us in <em>Amalapuram.</em></>}
          description="Restaurant contact and opening details supplied for this project."
        />
        <div className="content-page__grid">
          <article className="content-card">
            <MapPin size={22} aria-hidden="true" />
            <h2>Address</h2>
            <address>{address}</address>
            <a href={mapDirectionsUrl} target="_blank" rel="noreferrer">
              Google Maps directions <ArrowRight size={15} aria-hidden="true" />
            </a>
          </article>
          <article className="content-card">
            <Phone size={22} aria-hidden="true" />
            <h2>Phone</h2>
            <p>Call for restaurant enquiries.</p>
            <a href="tel:09393959697">09393959697</a>
          </article>
          <article className="content-card">
            <Clock3 size={22} aria-hidden="true" />
            <h2>Opening hours</h2>
            <p>Monday to Sunday</p>
            <strong>11 AM–11 PM</strong>
          </article>
        </div>
      </section>
    </main>
  )
}
