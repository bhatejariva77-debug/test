
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { addToCart } from '../utils/cart';
import "./Wishlist.css";

function Wishlist() {

  const [wishlist, setWishlist] = useState([]);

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

  // Add Product To Cart
  function handleAddToCart(product) {

    addToCart(product);

    alert(product.name + ' added to cart!');

  }

  return (

    <div className="container py-5">

      <h2 className="text-center mb-5">
        My Wishlist
      </h2>

      {wishlist.length === 0 ? (

        <div className="text-center py-5">

          <h4>Your Wishlist is Empty</h4> 

          <p>Save your favourite products here.</p>

          <Link to="/" className="btn btn-dark mt-3">
            Continue Shopping
          </Link>

        </div>

      ) : (

        <div className="row g-4">

          {wishlist.map((product) => (

            <div className="col-md-6 col-lg-3" key={product.id}>

              <div className="card h-100 shadow-sm">

                <Link to={`/product/${product.id}`}>

                  <img
                    src={product.image}
                    className="card-img-top"
                    alt={product.name}
                    style={{
                      height: '230px',
                      objectFit: 'cover'
                    }}
                  />

                </Link>

                <div className="card-body">

                  <h5>{product.name}</h5>

                  <p className="text-muted">
                    {product.category}
                  </p>

                  <h6>
                    ₹{product.price?.toLocaleString('en-IN')}
                  </h6>

                  {product.selectedColor && (
                    <p>
                      Selected Color: {product.selectedColor}
                    </p>
                  )}

                  <button
                    className="btn btn-dark btn-sm me-2 mb-2"
                    onClick={() => handleAddToCart(product)}
                  >
                    Add To Cart
                  </button>

                  <button
                    className="btn btn-outline-danger btn-sm mb-2"
                    onClick={() => removeWishlist(product.id)}
                  >
                    Remove ♥
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>

  );

}

export default Wishlist;
