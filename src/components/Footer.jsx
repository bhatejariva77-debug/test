
import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {

  return (
    <footer className="furniro-footer">

      <div className="footer-container">

        {/* BRAND */}

        <div className="footer-brand">

          <Link to="/" className="footer-logo">
            Furniro<span>.</span>
          </Link>

          <p className="footer-tagline">
            Bringing comfort, beauty and elegance
            to every corner of your home.
          </p>

          <p className="footer-address">
            400 University Drive Suite 200,
            Coral Gables, FL 33134 USA
          </p>

        </div>


        {/* LINKS */}

        <div className="footer-column">

          <h4>Explore</h4>

          <Link to="/">Home</Link>
          <Link to="/#shop">Shop</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>

        </div>


        {/* HELP */}

        <div className="footer-column footer-help">

          <h4>Need Help?</h4>

          <p>
            Have questions about your shopping
            experience? We're here to help.
          </p>

          <Link to="/contact" className="footer-contact">
            Contact Us <span>↗</span>
          </Link>

        </div>


        {/* NEWSLETTER */}

        <div className="footer-newsletter">

          <h4>Stay Connected</h4>

          <p>
            Subscribe to receive updates and
            the latest furniture inspiration.
          </p>

          <form onSubmit={(e) => e.preventDefault()}>

            <input
              type="email"
              placeholder="Enter your email address"
              aria-label="Email address"
            />

            <button type="submit">
              SUBSCRIBE <span>→</span>
            </button>

          </form>

        </div>

      </div>


      {/* BOTTOM FOOTER */}

      <div className="footer-bottom">

        <div className="footer-legal-links">

          <a href="#payment">Payment Options</a>

          <span className="footer-separator">|</span>

          <a href="#returns">Returns</a>

          <span className="footer-separator">|</span>

          <a href="#privacy">Privacy Policies</a>

        </div>

        <p className="footer-copyright">
          © 2026 Furniro. All rights reserved.
        </p>

      </div>

    </footer>
  );

}

export default Footer;
