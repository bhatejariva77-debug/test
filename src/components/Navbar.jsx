
import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { getCartCount } from '../utils/cart';
import { productData } from '../Data/ProductData';
import './Navbar.css';

function Navbar() {

  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [profileOpen, setProfileOpen] = useState(false);

  // MOBILE MENU STATE
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  // SEARCH FILTER
  const filteredProducts = searchTerm.trim()
    ? productData.filter((product) =>
        `${product.name} ${product.category || ''}`
          .toLowerCase()
          .includes(searchTerm.trim().toLowerCase())
      )
    : [];

  // UPDATE CART AND WISHLIST COUNTS
  useEffect(() => {

    function updateCounts() {

      setCartCount(getCartCount());

      const wishlist = JSON.parse(
        localStorage.getItem('furniroWishlist') || '[]'
      );

      setWishlistCount(wishlist.length);

    }

    updateCounts();

    window.addEventListener('cartUpdated', updateCounts);
    window.addEventListener('wishlistUpdated', updateCounts);
    window.addEventListener('storage', updateCounts);

    return () => {
      window.removeEventListener('cartUpdated', updateCounts);
      window.removeEventListener('wishlistUpdated', updateCounts);
      window.removeEventListener('storage', updateCounts);
    };

  }, []);

  // CLOSE MOBILE MENU
  function closeMenu() {
    setMenuOpen(false);
  }

  // OPEN PRODUCT DETAILS
  function openProduct(id) {

    navigate(`/product/${id}`);

    setSearchOpen(false);
    setSearchTerm('');
    setMenuOpen(false);

  }

  // SHOP NAVIGATION
  function goToShop() {

    closeMenu();

    if (location.pathname !== '/') {

      navigate('/');

      setTimeout(() => {
        document.getElementById('shop')?.scrollIntoView({
          behavior: 'smooth'
        });
      }, 150);

    } else {

      document.getElementById('shop')?.scrollIntoView({
        behavior: 'smooth'
      });

    }

  }

  return (

    <header className="furniro-header">

      {/* LOGO */}

      <Link
        to="/"
        className="furniro-logo"
        onClick={closeMenu}
      >

        {/* <img
          src="https://furniro.archisacademy.com/assets/logo-eeab7dd6.svg"
          alt="Furniro Logo"
          width="120"
          height="45"
        /> */}

        <span>Furniro</span>

      </Link>


      {/* NAVIGATION */}

      <nav className={`furniro-nav ${menuOpen ? 'menu-open' : ''}`}>

        <Link to="/" onClick={closeMenu}>
          Home
        </Link>

        <a
          href="#shop"
          onClick={(e) => {
            e.preventDefault();
            goToShop();
          }}
        >
          Shop
        </a>

        <Link to="/about" onClick={closeMenu}>
          About
        </Link>

        <Link to="/contact" onClick={closeMenu}>
          Contact
        </Link>

{/* additional options */}


{/* MOBILE MENU ACTIONS */}

<div className="mobile-menu-actions">

  {/* PROFILE */}
  <button
    type="button"
    onClick={() => setProfileOpen(!profileOpen)}
  >
    <span>♙</span>
    Profile
    <span className="mobile-arrow">
      {profileOpen ? '−' : '+'}
    </span>
  </button>

  {profileOpen && (
    <div className="mobile-submenu">

      <Link to="/login" onClick={() => {
        closeMenu();
        setProfileOpen(false);
      }}>
        Login / Sign Up
      </Link>

      <Link to="/profile" onClick={() => {
        closeMenu();
        setProfileOpen(false);
      }}>
        My Profile
      </Link>

      <Link to="/orders" onClick={() => {
        closeMenu();
        setProfileOpen(false);
      }}>
        My Orders
      </Link>

    </div>
  )}

  {/* SEARCH */}
  <button
    type="button"
    onClick={() => {
      setSearchOpen(true);
      setMenuOpen(false);
    }}
  >
    <span>⌕</span>
    Search
  </button>

  {/* WISHLIST */}
  <Link to="/wishlist" onClick={closeMenu}>
    <span>♡</span>
    Wishlist
    {wishlistCount > 0 && (
      <span className="mobile-menu-count">
        {wishlistCount}
      </span>
    )}
  </Link>

  {/* CART */}
  <Link to="/cart" onClick={closeMenu}>
    <span>🛒</span>
    Cart
    {cartCount > 0 && (
      <span className="mobile-menu-count">
        {cartCount}
      </span>
    )}
  </Link>

</div>


      </nav>


      {/* HEADER ICONS */}

      <div className="furniro-icons">

       
{/* PROFILE */}

<div className="profile-dropdown-wrapper">

  <button
    type="button"
    aria-label="Profile"
    className="profile-icon-btn"
    onClick={() => {
      setProfileOpen(!profileOpen);
      setSearchOpen(false);
      setMenuOpen(false);
    }}
  >

    <svg viewBox="0 0 24 24">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 3.5-7 8-7s8 3 8 7" />
    </svg>

  </button>

  {profileOpen && (

    <div className="profile-dropdown">

      <div className="profile-dropdown-heading">
        <h5>Welcome to Furniro!</h5>
        <p>Manage your account and orders.</p>
      </div>

      <Link
        to="/login"
        onClick={() => setProfileOpen(false)}
      >
        <span>↪</span> Login / Sign Up
      </Link>

      <Link
        to="/profile"
        onClick={() => setProfileOpen(false)}
      >
        <span>♙</span> My Profile
      </Link>

      <Link
        to="/orders"
        onClick={() => setProfileOpen(false)}
      >
        <span>▤</span> My Orders
      </Link>

      <Link
        to="/wishlist"
        onClick={() => setProfileOpen(false)}
      >
        <span>♡</span> My Wishlist
      </Link>

      <Link
        to="/cart"
        onClick={() => setProfileOpen(false)}
      >
        <span>🛒</span> My Cart
      </Link>

    </div>

  )}

</div>



        {/* SEARCH */}

        <button
          type="button"
          aria-label="Search"
          onClick={() => {
            setSearchOpen(!searchOpen);
            setMenuOpen(false);
          }}
        >

          <svg viewBox="0 0 24 24">
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="m16 16 5 5" />
          </svg>

        </button>


        {/* WISHLIST */}

        <Link
          to="/wishlist"
          className="wishlist-link"
          aria-label={`Wishlist, ${wishlistCount} items`}
        >

          <div className="wishlist-icon-wrapper">

            <svg viewBox="0 0 24 24">
              <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
            </svg>

            {wishlistCount > 0 && (

              <span className="wishlist-count-badge">
                {wishlistCount}
              </span>

            )}

          </div>

        </Link>


        {/* CART */}

        <Link to="/cart" className="cart-link">

          <div className="cart-icon-wrapper">

            <svg viewBox="0 0 24 24">
              <path d="M3 3h2l2.5 12h11L21 7H6" />
              <circle cx="9" cy="20" r="1" />
              <circle cx="18" cy="20" r="1" />
            </svg>

            {cartCount > 0 && (

              <span className="cart-count-badge">
                {cartCount}
              </span>

            )}

          </div>

        </Link>

      </div>


      {/* MOBILE HAMBURGER BUTTON */}

      <button
        type="button"
        className="furniro-menu-toggle"
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
        onClick={() => {
          setMenuOpen(!menuOpen);
          setSearchOpen(false);
        }}
      >

        <svg viewBox="0 0 24 24">

          <path d="M3 6h18M3 12h18M3 18h18" />

        </svg>

      </button>


      {/* SEARCH BAR */}

      {searchOpen && (

        <div className="navbar-search-box">

          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            autoFocus
          />

          <button
            type="button"
            onClick={() => {
              setSearchOpen(false);
              setSearchTerm('');
            }}
          >
            ×
          </button>

          {searchTerm.trim() && (

            <div className="navbar-search-results">

              {filteredProducts.length > 0 ? (

                filteredProducts.map((product) => (

                  <button
                    type="button"
                    key={product.id}
                    onClick={() => openProduct(product.id)}
                  >
                    {product.name} - {product.category}
                  </button>

                ))

              ) : (

                <p>No products found.</p>

              )}

            </div>

          )}

        </div>

      )}

    </header>

  );

}

export default Navbar;
