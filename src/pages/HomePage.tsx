import { useState } from 'react'
import {
  ArrowDown,
  ArrowRight,
  Armchair,
  CarFront,
  Clock3,
  MapPin,
  PackageCheck,
  Phone,
  Star,
  Truck,
  UtensilsCrossed,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import MenuCard from '../components/MenuCard'
import SectionHeading from '../components/SectionHeading'
import { useDemoStore } from '../context/useDemoStore'
import type { MenuItem } from '../types/menu'
import './HomePage.css'

const restaurantAddress =
  'Black Bridge Main Road, Near Mummidivaram Gate, Amalapuram, Andhra Pradesh 533201'

const mapDirectionsUrl =
  'https://www.google.com/maps/dir/?api=1&destination=Black%20Bridge%20Main%20Road%2C%20Near%20Mummidivaram%20Gate%2C%20Amalapuram%2C%20Andhra%20Pradesh%20533201'

const highlights = [
  { title: 'Andhra Restaurant', detail: 'Regional cuisine', icon: UtensilsCrossed },
  { title: '₹200–₹400', detail: 'Average reported price', icon: PackageCheck },
  { title: 'Dine-in', detail: 'Visit the restaurant', icon: Armchair },
  { title: 'Drive-through', detail: 'Convenient pick-up', icon: CarFront },
  { title: 'No-contact delivery', detail: 'Delivery option', icon: Truck },
]

function HomePage() {
  const { menuItems, addToCart } = useDemoStore()
  const [aboutExpanded, setAboutExpanded] = useState(false)
  const [cartAnnouncement, setCartAnnouncement] = useState('')

  const handleAddToCart = (item: MenuItem) => {
    const added = addToCart(item)
    setCartAnnouncement(
      added
        ? `${item.name}, a sample item, added to your cart.`
        : 'The sample item could not be added because browser storage is unavailable.',
    )
  }

  return (
    <main id="main-content">
        <section className="hero-section" id="home" aria-labelledby="hero-title">
          <div className="container hero-section__inner">
            <div className="hero-copy">
              <p className="eyebrow eyebrow--gold">
                <span className="eyebrow__line" aria-hidden="true" />
                A taste of Andhra, in Amalapuram
              </p>
              <h1 id="hero-title">
                Authentic Taste
                <span>of Andhra.</span>
              </h1>
              <p className="hero-copy__telugu" lang="te">
                ఆంధ్ర రుచుల ఆత్మీయ స్వాగతం
              </p>
              <p className="hero-copy__description">
                A welcoming place to enjoy Andhra cuisine. Explore, plan your visit, and find
                Srikara Restaurant in Amalapuram.
              </p>
              <div className="hero-actions">
                <a className="button button--gold" href="#menu">
                  Explore Menu <ArrowDown size={16} aria-hidden="true" />
                </a>
                <Link className="button button--outline-light" to="/menu">
                  Order Now <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
              <div className="hero-rating" aria-label="4.6 out of 5 stars, 1,386 reviews">
                <div className="hero-rating__stars" aria-hidden="true">
                  {Array.from({ length: 5 }, (_, index) => (
                    <Star key={index} size={15} fill="currentColor" strokeWidth={1.2} />
                  ))}
                </div>
                <div className="hero-rating__copy">
                  <strong>4.6</strong>
                  <span>Google rating</span>
                  <span className="hero-rating__reviews">1,386 reviews</span>
                </div>
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-visual__frame">
                <img
                  src="https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=1600&q=90"
                  alt="Illustrative photograph of an Indian biryani dish"
                  fetchPriority="high"
                />
              </div>
              <div className="hero-visual__caption">
                <span className="hero-visual__caption-icon" aria-hidden="true">
                  <UtensilsCrossed size={17} />
                </span>
                <span>
                  <strong>Flavours to look forward to</strong>
                  <small>Illustrative food photography</small>
                </span>
              </div>
              <span className="hero-visual__seal" aria-hidden="true">
                <span>శ్రీకర</span>
                <span className="hero-visual__seal-dot">✦</span>
                <span>AMALAPURAM</span>
              </span>
            </div>
          </div>
          <div className="hero-section__ornament" aria-hidden="true" />
        </section>

        <section className="highlights-section" aria-label="Restaurant highlights">
          <div className="container highlights-grid">
            {highlights.map(({ title, detail, icon: Icon }) => (
              <div className="highlight-item" key={title}>
                <span className="highlight-item__icon" aria-hidden="true">
                  <Icon size={20} strokeWidth={1.6} />
                </span>
                <span className="highlight-item__copy">
                  <strong>{title}</strong>
                  <span>{detail}</span>
                </span>
              </div>
            ))}
          </div>
          <p className="highlights-note">
            Price range is reported information; menu prices have not been verified.
          </p>
        </section>

        <section className="about-section section-pad" id="about">
          <div className="container about-grid">
            <div className="about-visual">
              <img
                src="https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1100&q=85"
                alt="Illustrative photograph of an Indian meal served on a thali"
                loading="lazy"
                decoding="async"
              />
              <div className="about-visual__note">
                <span className="about-visual__note-mark" aria-hidden="true">
                  S
                </span>
                <span>
                  <strong>Srikara Restaurant</strong>
                  <small lang="te">శ్రీకర రెస్టారెంట్</small>
                </span>
              </div>
              <span className="about-visual__caption">Illustrative food photography</span>
            </div>

            <div className="about-copy">
              <SectionHeading
                eyebrow="A place at the table"
                title={
                  <>
                    A warm welcome,
                    <br />
                    <em>every day.</em>
                  </>
                }
                description="Srikara Restaurant welcomes you to enjoy Andhra cuisine in Amalapuram. Join us for dine-in, or choose from the reported drive-through and no-contact delivery options."
              />
              {aboutExpanded && (
                <p className="about-copy__more">
                  You can find us on Black Bridge Main Road, near Mummidivaram Gate. We are open
                  every day from 11 AM to 11 PM.
                </p>
              )}
              <button
                className="text-arrow-button"
                type="button"
                aria-expanded={aboutExpanded}
                onClick={() => setAboutExpanded((expanded) => !expanded)}
              >
                {aboutExpanded ? 'Read Less' : 'Read More'}
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        <section className="menu-section section-pad" id="menu">
          <div className="container">
            <div className="menu-section__top">
              <SectionHeading
                eyebrow="A little inspiration"
                title={
                  <>
                    Popular <em>menu</em>
                  </>
                }
                description="A preview of how the menu could look. Actual restaurant menu details are not yet available."
              />
              <Link className="text-arrow-button menu-section__link" to="/menu">
                Browse full menu <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <div className="sample-notice" role="note">
              <span className="sample-notice__icon" aria-hidden="true">
                <UtensilsCrossed size={17} />
              </span>
              <p>
                <strong>Sample menu only.</strong> Food names, descriptions, photos, and prices
                below are illustrative examples—not verified Srikara Restaurant offerings.
              </p>
            </div>
            <div className="menu-grid">
              {menuItems.slice(0, 3).map((item) => (
                <MenuCard key={item.id} item={item} onAddToCart={handleAddToCart} />
              ))}
            </div>
            <p className="cart-announcement" aria-live="polite" aria-atomic="true">
              {cartAnnouncement}
            </p>
          </div>
        </section>

        <section className="hours-section" id="hours">
          <div className="container hours-section__inner">
            <div className="hours-section__icon" aria-hidden="true">
              <Clock3 size={24} strokeWidth={1.5} />
            </div>
            <div className="hours-section__copy">
              <p className="eyebrow eyebrow--gold">Come by any day</p>
              <h2>Good food, on your time.</h2>
              <p>Monday to Sunday</p>
            </div>
            <div className="hours-section__time">
              <span>Opening hours</span>
              <strong>11 AM <i>—</i> 11 PM</strong>
            </div>
          </div>
        </section>

        <section className="reviews-section section-pad" id="reviews">
          <div className="container reviews-grid">
            <div>
              <SectionHeading
                eyebrow="A rating worth sharing"
                title={
                  <>
                    Local love,
                    <br />
                    <em>at a glance.</em>
                  </>
                }
                description="The rating and review count shown here were supplied for Srikara Restaurant. Individual customer testimonials are not displayed."
              />
            </div>
            <div className="rating-card">
              <span className="rating-card__label">Google rating</span>
              <div className="rating-card__score">
                <strong>4.6</strong>
                <span>/ 5</span>
              </div>
              <div className="rating-card__stars" aria-label="4.6 out of 5 stars">
                {Array.from({ length: 5 }, (_, index) => (
                  <Star key={index} size={19} fill="currentColor" strokeWidth={1.2} />
                ))}
              </div>
              <p>Based on 1,386 reviews</p>
              <a
                className="rating-card__link"
                href={mapDirectionsUrl}
                target="_blank"
                rel="noreferrer"
              >
                Find us on Google Maps <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="container">
            <SectionHeading
              eyebrow="We are easy to find"
              title={
                <>
                  Your table is
                  <br />
                  <em>in Amalapuram.</em>
                </>
              }
              description="Visit us, give us a call, or get directions to Srikara Restaurant."
            />
            <div className="contact-grid">
              <article className="contact-card">
                <span className="contact-card__icon" aria-hidden="true">
                  <MapPin size={21} />
                </span>
                <div>
                  <h3>Find us</h3>
                  <address>{restaurantAddress}</address>
                  <a
                    className="text-arrow-button"
                    href={mapDirectionsUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Get Google Maps directions <ArrowRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </article>
              <article className="contact-card">
                <span className="contact-card__icon" aria-hidden="true">
                  <Phone size={20} />
                </span>
                <div>
                  <h3>Call the restaurant</h3>
                  <p>We look forward to hearing from you.</p>
                  <a className="contact-card__phone" href="tel:09393959697">
                    09393959697
                  </a>
                </div>
              </article>
              <article className="contact-card">
                <span className="contact-card__icon" aria-hidden="true">
                  <Clock3 size={21} />
                </span>
                <div>
                  <h3>Opening hours</h3>
                  <p>Monday to Sunday</p>
                  <strong className="contact-card__hours">11 AM – 11 PM</strong>
                </div>
              </article>
            </div>
            <a className="map-direction-card" href={mapDirectionsUrl} target="_blank" rel="noreferrer">
              <span className="map-direction-card__pin" aria-hidden="true">
                <MapPin size={22} />
              </span>
              <span>
                <strong>Srikara Restaurant</strong>
                <small>Black Bridge Main Road · Amalapuram</small>
              </span>
              <span className="map-direction-card__action">
                Open directions <ArrowRight size={16} aria-hidden="true" />
              </span>
              <span className="map-direction-card__watermark" aria-hidden="true">
                AMALAPURAM
              </span>
            </a>
            <div className="reservation-cta">
              <div>
                <strong>Planning a visit?</strong>
                <span>Send a demo table reservation request.</span>
              </div>
              <Link className="button button--gold" to="/reserve">
                Reserve a table <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
    </main>
  )
}

export default HomePage
