
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productData } from '../Data/ProductData.jsx';
import { addToCart } from '../utils/cart';
import './Products.css';

function Products() {
  const [wishlist, setWishlist] = useState([]);
  // add
console.log("Products count:", productData.length);
console.log("Products:", productData.map(p => p.name));
console.log("Product names:", productData.map(p => p.name));
console.log("Current file:", import.meta.url);

  // Load wishlist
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

  // Add / Remove Wishlist
  function handleWishlist(product) {
    const alreadyAdded = wishlist.some(
      (item) => item.id === product.id
    );

    let updatedWishlist;

    if (alreadyAdded) {
      updatedWishlist = wishlist.filter(
        (item) => item.id !== product.id
      );
    } else {
      updatedWishlist = [...wishlist, product];
    }

    localStorage.setItem(
      'furniroWishlist',
      JSON.stringify(updatedWishlist)
    );

    setWishlist(updatedWishlist);
    window.dispatchEvent(new Event('wishlistUpdated'));
  }

  // Share Product
  async function handleShare(product) {
    const productUrl = `${window.location.origin}/product/${product.id}`;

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

  function handleAddToCart(product) {
    addToCart(product);
    alert(`${product.name} added to cart!`);
  }

  return (
    <section className="products-section" id="shop">

      <h2 className="products-heading">Our Products</h2>

      <p>Total Products: {productData.length}</p>

      <div className="products-container">

        {productData.map((product) => {

          const isWishlisted = wishlist.some(
            (item) => item.id === product.id
          );

          return (
            <div className="product-card" key={product.id}>

              <div className="product-image">

                <Link to={`/product/${product.id}`}>
                  <img src={product.image} alt={product.name} />
                </Link>

                {product.discount > 0 && (
                  <span className="product-discount">
                    -{product.discount}%
                  </span>
                )}

                <div className="product-overlay">

                  <button
                    className="cart-btn"
                    onClick={() => handleAddToCart(product)}
                  >
                    Add to Cart
                  </button>

                  <div className="product-actions">

                    <button
                      type="button"
                      onClick={() => handleShare(product)}
                    >
                      Share
                    </button>

                    <button type="button">
                      Compare
                    </button>

                    <button
                      type="button"
                      onClick={() => handleWishlist(product)}
                    >
                      {isWishlisted ? '♥ Liked' : '♡ Like'}
                    </button>

                  </div>

                </div>

              </div>

              <div className="product-info">

                <Link
                  to={`/product/${product.id}`}
                  className="product-name-link"
                >
                  <h3>{product.name}</h3>
                </Link>

                <p>{product.category}</p>

                <h4>
                  ₹{product.price.toLocaleString('en-IN')}
                </h4>

                {product.oldPrice && (
                  <span className="product-old-price">
                    ₹{product.oldPrice.toLocaleString('en-IN')}
                  </span>
                )}

              </div>

            </div>
          );
        })}

      </div>
    </section>
  );
}

export default Products;
