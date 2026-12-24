import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getCart } from "../utils/cart";
import "./Cart.css";

function Cart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const loadCart = () => {
      setCart(getCart());
    };

    loadCart();
    window.addEventListener("cartUpdated", loadCart);

    return () => {
      window.removeEventListener("cartUpdated", loadCart);
    };
  }, []);

  const saveCart = (updatedCart) => {
    localStorage.setItem("poiuyt", JSON.stringify(updatedCart));
    setCart(updatedCart);
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const increaseQuantity = (id, color) => {
    const updatedCart = cart.map((item) => {
      if (item.id === id && (item.selectedColor || null) === color) {
        return {
          ...item,
          quantity: (item.quantity || 1) + 1
        };
      }
      return item;
    });

    saveCart(updatedCart);
  };

  const decreaseQuantity = (id, color) => {
    const updatedCart = cart.map((item) => {
      if (item.id === id && (item.selectedColor || null) === color) {
        return {
          ...item,
          quantity: Math.max(1, (item.quantity || 1) - 1)
        };
      }
      return item;
    });

    saveCart(updatedCart);
  };

  const removeProduct = (id, color) => {
    const updatedCart = cart.filter(
      (item) =>
        !(item.id === id && (item.selectedColor || null) === color)
    );

    saveCart(updatedCart);
  };

  const totalItems = cart.reduce(
    (total, item) => total + (item.quantity || 1),
    0
  );

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * (item.quantity || 1),
    0
  );

  const formatPrice = (price) =>
    `₹${Number(price).toLocaleString("en-IN")}`;

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <div className="cart-banner">
          <div className="cart-banner-content">
            <h1>My Shopping Cart</h1>
            <p>Home <span>/</span> Shopping Cart</p>
          </div>
        </div>

        <div className="container">
          <div className="empty-cart">
            <div className="empty-cart-icon">
              <i className="bi bi-bag"></i>
            </div>

            <h2>Your Cart is Empty</h2>
            <p>
              Looks like you haven't added anything to your cart yet.
              Explore our collection and find something you love.
            </p>

            <Link to="/" className="cart-primary-btn">
              Explore Collection
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">

      {/* PAGE BANNER */}
      <div className="cart-banner">
        <div className="cart-banner-content">
          <h1>Shopping Cart</h1>
          <p>Home <span>/</span> Shopping Cart</p>
        </div>
      </div>

      <div className="container cart-container">

        <div className="cart-heading">
          <div>
            <p className="cart-eyebrow">YOUR SELECTION</p>
            <h2>Your Shopping Bag</h2>
          </div>

          <span className="cart-items-label">
            {totalItems} Items
          </span>
        </div>

        <div className="row g-4">

          {/* CART PRODUCTS */}
          <div className="col-lg-8">

            <div className="cart-products">

              {cart.map((item) => (
                <div
                  className="cart-product-card"
                  key={`${item.id}-${item.selectedColor || "default"}`}
                >

                  {/* PRODUCT IMAGE */}
                  <div className="cart-product-image">
                    <Link to={`/product/${item.id}`}>
                      <img
                        src={item.image}
                        alt={item.name}
                      />
                    </Link>
                  </div>

                  {/* PRODUCT DETAILS */}
                  <div className="cart-product-info">

                    <p className="cart-product-category">
                      {item.category}
                    </p>

                    <Link
                      to={`/product/${item.id}`}
                      className="cart-product-name"
                    >
                      {item.name}
                    </Link>

                    {item.selectedColor && (
                      <p className="cart-product-color">
                        Color: <strong>{item.selectedColor}</strong>
                      </p>
                    )}

                    <p className="cart-product-price">
                      {formatPrice(item.price)}
                    </p>

                  </div>

                  {/* QUANTITY */}
                  <div className="cart-quantity-area">

                    <span className="cart-small-label">
                      Quantity
                    </span>

                    <div className="cart-quantity-control">

                      <button
                        type="button"
                        onClick={() =>
                          decreaseQuantity(
                            item.id,
                            item.selectedColor || null
                          )
                        }
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>

                      <span>{item.quantity || 1}</span>

                      <button
                        type="button"
                        onClick={() =>
                          increaseQuantity(
                            item.id,
                            item.selectedColor || null
                          )
                        }
                        aria-label="Increase quantity"
                      >
                        +
                      </button>

                    </div>

                  </div>

                  {/* REMOVE */}
                  <button
                    type="button"
                    className="cart-remove-btn"
                    onClick={() =>
                      removeProduct(
                        item.id,
                        item.selectedColor || null
                      )
                    }
                  >
                    <i className="bi bi-trash3"></i>
                    <span>Remove</span>
                  </button>

                </div>
              ))}

            </div>

            <Link to="/" className="cart-back-link">
              <i className="bi bi-arrow-left"></i>
              Continue Shopping
            </Link>

          </div>

          {/* CART SUMMARY */}
          <div className="col-lg-4">

            <div className="cart-summary">

              <p className="cart-eyebrow">ORDER DETAILS</p>
              <h3>Cart Summary</h3>

              <div className="summary-line">
                <span>Total Items</span>
                <strong>{totalItems}</strong>
              </div>

              <div className="summary-line">
                <span>Subtotal</span>
                <strong>{formatPrice(totalPrice)}</strong>
              </div>

              <div className="summary-divider"></div>

              <div className="summary-total">
                <span>Total Amount</span>
                <strong>{formatPrice(totalPrice)}</strong>
              </div>

              <p className="summary-note">
                Shipping and other charges, if applicable, are not included.
              </p>

              <Link to="/" className="cart-summary-btn">
                Continue Shopping
                <i className="bi bi-arrow-right"></i>
              </Link>

              <div className="cart-secure-note">
                <i className="bi bi-shield-check"></i>
                <span>Thoughtfully selected for your home</span>
              </div>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

export default Cart;