
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-brand">
          <h2>Furniro.</h2>
          <p>
            400 University Drive Suite 200
            Coral Gables, FL 33134 USA
          </p>
        </div>

        <div className="footer-links">
          <h4>Links</h4>
          <a href="/">Home</a>
          <a href="#shop">Shop</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-help">
          <h4>Help</h4>
          <a href="#payment">Payment Options</a>
          <a href="#returns">Returns</a>
          <a href="#privacy">Privacy Policies</a>
        </div>

        <div className="footer-newsletter">
          <h4>Newsletter</h4>

          <form onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Enter Your Email Address"
            />

            <button type="submit">
              SUBSCRIBE
            </button>
          </form>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 Furniro. All rights reserved.</p>
      </div>

    </footer>
  );
}

export default Footer;
