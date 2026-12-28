
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { addToCart } from '../utils/cart';
import './Wishlist.css';

function Wishlist() {

  const [wishlist, setWishlist] = useState([]);
  const [productToRemove, setProductToRemove] = useState(null);

  // Load Wishlist Products
  useEffect(() => {

    function loadWishlist() {
      const savedWishlist = JSON.parse(
        localStorage.getItem('furniroWishlist') || '[]'
      );

      setWishlist(savedWishlist);
    }

    loadWishlist();

    window.addEventListener('wishlistUpdated', loadWishlist);

    return () => {
      window.removeEventListener('wishlistUpdated', loadWishlist);
    };

  }, []);

  // Remove Product
  function removeWishlist(id) {

    const updatedWishlist = wishlist.filter(
      (item) => item.id !== id
    );

    localStorage.setItem(
      'furniroWishlist',
      JSON.stringify(updatedWishlist)
    );

    setWishlist(updatedWishlist);

    window.dispatchEvent(new Event('wishlistUpdated'));
  }

//confirmation 
  function confirmRemove() {
  if (!productToRemove) return;

  removeWishlist(productToRemove.id);
  setProductToRemove(null);
}

  // Add Product To Cart
  function handleAddToCart(product) {

    addToCart(product);

    alert(product.name + ' added to cart!');

  }

  return (

    <div className="wishlist-page">

      {/* BANNER */}
      <section className="wishlist-banner">

        <div className="wishlist-banner-content">

          <div className="wishlist-banner-heart">♡</div>

          <h1>My Wishlist</h1>

          <p>
            Home <span>/</span> Wishlist
          </p>

        </div>

      </section>

      {/* MAIN CONTAINER */}
      <div className="container wishlist-container">

        {wishlist.length === 0 ? (

          <div className="wishlist-empty">

            <div className="wishlist-empty-heart">♡</div>

            <h3>Your Wishlist is Empty</h3>

            <p>
              Save your favourite furniture pieces
              and find them here whenever you need.
            </p>

            <Link to="/" className="wishlist-shop-btn">
              Continue Shopping →
            </Link>
             
          </div>

        ) : (

          <>

            {/* HEADING */}
            <div className="wishlist-heading">

              <div>

                <div className="wishlist-eyebrow">
                  YOUR FAVOURITES
                </div>

                <h2>My Wishlist</h2>

                <p className="wishlist-subtitle">
                  All your favourite products in one place.
                </p>

              </div>

              <div className="wishlist-count">

                <span>{wishlist.length}</span>

                <small>Products</small>

              </div>

            </div>

            {/* PRODUCT GRID */}
            <div className="row wishlist-grid">

              {wishlist.map((product) => (

                <div
                  className="col-12 col-sm-6 col-lg-4 col-xl-3"
                  key={product.id}
                >

                  <div className="wishlist-card">

                    {/* IMAGE */}
                    <div className="wishlist-image-wrapper">

                      <Link to={`/product/${product.id}`}>

                        <img
                          src={product.image}
                          alt={product.name}
                          className="wishlist-image"
                        />

                      </Link>

                      <div className="wishlist-image-label">
                        FAVOURITE
                      </div>

                     <button
  className="wishlist-remove-icon"
  onClick={() => setProductToRemove(product)}
  title="Remove from wishlist"
>
  ♥
</button>

                    </div>

                    {/* CARD BODY */}
                    <div className="wishlist-card-body">

                      <p className="wishlist-product-category">
                        {product.category}
                      </p>

                      <Link
                        to={`/product/${product.id}`}
                        className="wishlist-product-name"
                      >
                        {product.name}
                      </Link>

                      {/* PRICE */}
                      <div className="wishlist-price-row">

                        <strong>
                          ₹{product.price?.toLocaleString('en-IN')}
                        </strong>

                        {product.oldPrice && (
                          <del>
                            ₹{product.oldPrice.toLocaleString('en-IN')}
                          </del>
                        )}

                      </div>

                      {/* SELECTED COLOR */}
                      {product.selectedColor && (

                        <p className="wishlist-selected-color">
                          Selected Color:
                          {' '}
                          <strong>{product.selectedColor}</strong>
                        </p>

                      )}

                      {/* BUTTONS */}
                      <div className="wishlist-card-actions">

                        <button
                          className="wishlist-add-btn"
                          onClick={() => handleAddToCart(product)}
                        >
                          Add To Cart <span>+</span>
                        </button>

                        <button
  className="wishlist-remove-btn"
  onClick={() => setProductToRemove(product)}
>
  Remove
</button>
                        
                      </div>

                    </div>

                  </div>

                </div>

              ))}

            </div>

          </>

        )}

      </div>

{/* REMOVE CONFIRMATION POPUP */}
{productToRemove && (

  <div className="wishlist-modal-overlay">

    <div className="wishlist-confirm-modal">

      <div className="wishlist-modal-icon">
        ♥
      </div>

      <h3>Remove Item?</h3>

      <p>
        Are you sure you want to remove
        <strong> {productToRemove.name} </strong>
        from your wishlist?
      </p>

      <div className="wishlist-modal-actions">

        <button
          className="wishlist-cancel-btn"
          onClick={() => setProductToRemove(null)}
        >
          No, Keep It
        </button>

        <button
          className="wishlist-confirm-btn"
          onClick={confirmRemove}
        >
          Yes, Remove
        </button>

      </div>

    </div>

  </div>

)}

    </div>

  );

}

export default Wishlist;
