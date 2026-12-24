
import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { getCartCount } from '../utils/cart';
import { productData } from '../data/ProductData';
import './Navbar.css';

function Navbar() {

  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const navigate = useNavigate();
  const location = useLocation();

const filteredProducts = searchTerm.trim()
    ? productData.filter((product) =>
        `${product.name} ${product.category || ''}`
          .toLowerCase()
          .includes(searchTerm.trim().toLowerCase())
      )
    : [];

  // Update Cart and Wishlist Counts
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

// Open Product Details
function openProduct(id) {
  navigate(`/product/${id}`);
  setSearchOpen(false);
  setSearchTerm('');
}

  // Shop Navigation
  function goToShop() {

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
      <Link to="/" className="furniro-logo">

        <svg viewBox="0 0 32 32" width="32" height="32">
          <path
            d="M16 2 L30 28 H2 Z"
            fill="none"
            stroke="black"
            strokeWidth="2.5"
          />

          <path
            d="M16 11 L23 25 H9 Z"
            fill="none"
            stroke="black"
            strokeWidth="2"
          />
        </svg>

        <span>Furniro</span>

      </Link>

      {/* NAVIGATION */}
      <nav className="furniro-nav">

        <Link to="/">Home</Link>

        <a
          href="#shop"
          onClick={(e) => {
            e.preventDefault();
            goToShop();
          }}
        >
          Shop
        </a>

        <Link to="/about">About</Link>

        <Link to="/contact">Contact</Link>

      </nav>

      {/* HEADER ICONS */}
      <div className="furniro-icons">

        {/* PROFILE */}
        <button type="button" aria-label="Profile">
          <svg viewBox="0 0 24 24">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21c0-4 3.5-7 8-7s8 3 8 7" />
          </svg>
        </button>

        {/* SEARCH */}
<button
  type="button"
  aria-label="Search"
  onClick={() => setSearchOpen(!searchOpen)}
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

{/* search work */}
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
