
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productData } from '../Data/ProductData.jsx';
import { addToCart } from '../utils/cart';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import './Shop.css';

function Shop() {
  const [wishlist, setWishlist] = useState([]);
  const [compared, setCompared] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState('default');

  useEffect(() => {
    function updateWishlist() {
      const saved = JSON.parse(
        localStorage.getItem('furniroWishlist') || '[]'
      );
      setWishlist(saved);
    }

    updateWishlist();
    window.addEventListener('wishlistUpdated', updateWishlist);

    return () => {
      window.removeEventListener('wishlistUpdated', updateWishlist);
    };
  }, []);

  function getProductType(product) {
    const value = product.category.toLowerCase();

    if (value.includes('chair')) return 'Chairs';
    if (value.includes('sofa')) return 'Sofas';
    if (value.includes('table')) return 'Tables';
    return 'Decor';
  }

  const filteredProducts = productData
    .filter((product) => {
      return category === 'All' || getProductType(product) === category;
    })
    .sort((a, b) => {
      if (sortBy === 'low') return a.price - b.price;
      if (sortBy === 'high') return b.price - a.price;
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return a.id - b.id;
    });

  function handleAddToCart(product) {
    addToCart(product);
    alert(`${product.name} added to cart!`);
  }

  function handleWishlist(product) {
    const exists = wishlist.some((item) => item.id === product.id);

    const updated = exists
      ? wishlist.filter((item) => item.id !== product.id)
      : [...wishlist, product];

    localStorage.setItem('furniroWishlist', JSON.stringify(updated));
    setWishlist(updated);
    window.dispatchEvent(new Event('wishlistUpdated'));
  }

  async function handleShare(product) {
    const productUrl =
      `${window.location.origin}/product/${product.id}`;

    try {
      if (navigator.share) {
        await navigator.share({
          title: product.name,
          text: `Check out ${product.name} on Furniro!`,
          url: productUrl
        });
      } else {
        await navigator.clipboard.writeText(productUrl);
        alert('Product link copied!');
      }
    } catch (error) {
      if (error.name !== 'AbortError') {
        alert('Unable to share this product.');
      }
    }
  }

  function handleCompare(product) {
    const exists = compared.some((item) => item.id === product.id);

    setCompared((previous) =>
      exists
        ? previous.filter((item) => item.id !== product.id)
        : [...previous, product]
    );
  }

  return (
    <>
      <Navbar />

      <section className="shop-banner">
        <div>
          <h1>Shop</h1>
          <p>
            <Link to="/">Home</Link> <span>›</span> Shop
          </p>
        </div>
      </section>

      <section className="shop-toolbar">
        <div className="shop-toolbar-left">
          <button
            className="shop-filter-btn"
            onClick={() => setShowFilters(!showFilters)}
          >
            <i className="bi bi-sliders" /> Filter
          </button>

          <span className="shop-divider">|</span>
          <span>Showing {filteredProducts.length} of {productData.length} products</span>
        </div>

        <div className="shop-toolbar-right">
          <label htmlFor="shop-sort">Sort by:</label>
          <select
            id="shop-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="default">Default</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="name">Name</option>
          </select>
        </div>
      </section>

      {showFilters && (
        <div className="shop-filter-panel">
          <h3>Categories</h3>

          {['All', 'Chairs', 'Sofas', 'Tables', 'Decor'].map((item) => (
            <button
              key={item}
              className={category === item ? 'active' : ''}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
      )}

      <main className="shop-products-section">
        <div className="shop-products-grid">
          {filteredProducts.map((product) => {
            const isWishlisted = wishlist.some(
              (item) => item.id === product.id
            );

            const isCompared = compared.some(
              (item) => item.id === product.id
            );

            return (
              <div className="shop-product-card" key={product.id}>
                <div className="shop-product-image">
                  <Link to={`/product/${product.id}`}>
                    <img src={product.image} alt={product.name} />
                  </Link>

                  {product.discount > 0 && (
                    <span className="shop-discount">
                      -{product.discount}%
                    </span>
                  )}

                  <div className="shop-product-overlay">
                    <button
                      className="shop-cart-btn"
                      onClick={() => handleAddToCart(product)}
                    >
                      Add to Cart
                    </button>

                    <div className="shop-actions">
                      <button onClick={() => handleShare(product)}>
                        <i className="bi bi-share" /> Share
                      </button>

                      <button onClick={() => handleCompare(product)}>
                        <i className="bi bi-arrow-left-right" />
                        {isCompared ? ' Added' : ' Compare'}
                      </button>

                      <button onClick={() => handleWishlist(product)}>
                        <i className={isWishlisted ? 'bi bi-heart-fill' : 'bi bi-heart'} />
                        {isWishlisted ? ' Liked' : ' Like'}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="shop-product-info">
                  <Link to={`/product/${product.id}`}>
                    <h3>{product.name}</h3>
                  </Link>

                  <p>{product.category}</p>

                  <div className="shop-price">
                    <strong>
                      ₹ {product.price.toLocaleString('en-IN')}
                    </strong>

                    {product.oldPrice && (
                      <del>
                        ₹ {product.oldPrice.toLocaleString('en-IN')}
                      </del>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredProducts.length === 0 && (
          <p className="shop-no-products">No products found.</p>
        )}
      </main>

      <section className="shop-benefits">
  <div>
    <i className="bi bi-trophy-fill"></i>
    <div>
      <h4>High Quality</h4>
      <p>Crafted from top materials</p>
    </div>
  </div>

  <div>
    <i className="bi bi-patch-check-fill"></i>
    <div>
      <h4>Warranty Protection</h4>
      <p>Over 2 years</p>
    </div>
  </div>

  <div>
    <i className="bi bi-truck"></i>
    <div>
      <h4>Free Shipping</h4>
      <p>Order over ₹50,000</p>
    </div>
  </div>

  <div>
    <i className="bi bi-headset"></i>
    <div>
      <h4>24 / 7 Support</h4>
      <p>Dedicated support</p>
    </div>
  </div>
</section>
      <Footer />
    </>
  );
}

export default Shop;
