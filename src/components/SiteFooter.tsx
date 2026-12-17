import { ArrowUpRight, Clock3, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'

const currentYear = new Date().getFullYear()

const mapDirectionsUrl =
  'https://www.google.com/maps/dir/?api=1&destination=Black%20Bridge%20Main%20Road%2C%20Near%20Mummidivaram%20Gate%2C%20Amalapuram%2C%20Andhra%20Pradesh%20533201'

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__main">
        <div className="site-footer__brand">
          <Link className="footer-brand" to="/">
            <span className="footer-brand__mark" aria-hidden="true">
              S
            </span>
            <span>
              <strong>SRIKARA RESTAURANT</strong>
              <span lang="te">శ్రీకర రెస్టారెంట్</span>
            </span>
          </Link>
          <p>Authentic Taste of Andhra.</p>
        </div>

        <div className="site-footer__column">
          <h2>Explore</h2>
          <Link to="/about">About</Link>
          <Link to="/menu">Menu preview</Link>
          <Link to="/reviews">Reviews</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/reserve">Reserve a table</Link>
          <Link to="/admin">Admin demo</Link>
        </div>

        <div className="site-footer__column site-footer__contact">
          <h2>Visit us</h2>
          <a href="tel:09393959697">
            <Phone size={15} aria-hidden="true" />
            09393959697
          </a>
          <a href={mapDirectionsUrl} target="_blank" rel="noreferrer">
            <MapPin size={15} aria-hidden="true" />
            Get directions <ArrowUpRight size={13} aria-hidden="true" />
          </a>
          <p>
            <Clock3 size={15} aria-hidden="true" />
            Every day, 11 AM–11 PM
          </p>
        </div>
      </div>
      <div className="site-footer__bottom">
        <div className="container site-footer__bottom-inner">
          <span>© {currentYear} Srikara Restaurant</span>
          <span>Restaurant details supplied by the business.</span>
        </div>
      </div>
    </footer>
  )
}

export default SiteFooter
