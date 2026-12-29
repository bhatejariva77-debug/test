
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { productData } from "../Data/ProductData";
import { addToCart } from "../utils/cart";
import "./ProductDetails.css";
import { useEffect } from 'react';

function ProductDetails() {

  // Get Product ID from URL  
  const { id } = useParams();
  useEffect(() => {
  window.scrollTo(0, 0);
}, [id]);

  // Find Product
  const product = productData.find(
    (item) => Number(item.id) === Number(id)
  );

  // States
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [cartMessage, setCartMessage] = useState("");
  const [wishlistMessage, setWishlistMessage] = useState("");
  const [isWishlisted, setIsWishlisted] = useState(false);

  // Product Images
  const productImages = product
    ? product.images?.length > 0
      ? product.images
      : [product.image]
    : [];

  // Product Colors
  const productColors = product
    ? product.colors?.length
      ? product.colors
      : product.color || []
    : [];

  // Check Wishlist
  useEffect(() => {

    if (!product) return;

    function checkWishlist() {

      const wishlist = JSON.parse(
        localStorage.getItem("furniroWishlist") || "[]"
      );

      setIsWishlisted(
        wishlist.some(
          (item) => Number(item.id) === Number(product.id)
        )
      );
    }

    checkWishlist();

    window.addEventListener("wishlistUpdated", checkWishlist);

    return () => {
      window.removeEventListener(
        "wishlistUpdated",
        checkWishlist
      );
    };

  }, [product]);

  // Product Not Found
  if (!product) {
    return (
      <div className="not-found text-center py-5">
        <h2>Product Not Found</h2>
        <Link to="/" className="btn btn-dark mt-3">
          Back to Home
        </Link>
      </div>
    );
  }

  // Add To Cart
  const handleAddToCart = () => {

    if (productColors.length > 0 && !selectedColor) {
      setCartMessage("Please select a color first!");
      return;
    }

    addToCart(product, quantity, selectedColor || null);

    setCartMessage("Product added to cart successfully!");
    setWishlistMessage("");

  };

  // Add / Remove Wishlist
  const handleWishlist = () => {

    const wishlist = JSON.parse(
      localStorage.getItem("furniroWishlist") || "[]"
    );

    const alreadyAdded = wishlist.some(
      (item) => Number(item.id) === Number(product.id)
    );

    let updatedWishlist;

    if (alreadyAdded) {

      updatedWishlist = wishlist.filter(
        (item) => Number(item.id) !== Number(product.id)
      );

      setIsWishlisted(false);
      setWishlistMessage("Removed from Wishlist!");

    } else {

      updatedWishlist = [
        ...wishlist,
        {
          ...product,
          selectedColor: selectedColor || null
        }
      ];

      setIsWishlisted(true);
      setWishlistMessage("Added to Wishlist!");

    }

    localStorage.setItem(
      "furniroWishlist",
      JSON.stringify(updatedWishlist)
    );

    window.dispatchEvent(new Event("wishlistUpdated"));

    setCartMessage("");

  };

  return (

    <div className="product-details-page">

      {/* BREADCRUMB */}
      <div className="details-breadcrumb">

        <Link to="/">Home</Link>

        <span>/</span>

        <span>{product.category}</span>

        <span>/</span>

        <strong>{product.name}</strong>

      </div>

      {/* PRODUCT DETAILS */}
      <div className="details-container">

        {/* PRODUCT GALLERY */}
        <div className="details-gallery">

          <div className="thumbnail-list">

            {productImages.map((img, index) => (

              <img
                key={index}
                src={img}
                alt={product.name}
                className={
                  selectedImage === index
                    ? "active-thumb"
                    : ""
                }
                onClick={() => setSelectedImage(index)}
              />

            ))}

          </div>

          <div className="main-product-image">

            <img
              src={
                productImages[selectedImage] || product.image
              }
              alt={product.name}
            />

          </div>

        </div>

        {/* PRODUCT INFORMATION */}
        <div className="details-info">

          <h1>{product.name}</h1>

          <p className="details-category">
            {product.category}
          </p>

          {/* RATING */}
          <div className="details-rating">

            <span>★★★★★</span>

            <strong>{product.rating ?? "N/A"}/5</strong>

            <small>
              ({product.reviews ?? 0} Reviews)
            </small>

          </div>

          {/* PRICE */}
          <div className="details-price">

            <h2>
              ₹{product.price.toLocaleString("en-IN")}
            </h2>

            {product.oldPrice && (
              <del>
                ₹{product.oldPrice.toLocaleString("en-IN")}
              </del>
            )}

            {product.discount > 0 && (
              <span>{product.discount}% OFF</span>
            )}

          </div>

          {/* DESCRIPTION */}
          <p className="details-description">
            {product.description}
          </p>

          
{/* COLOR SELECTION */}
<div className="color-selection">

  <h4>Select Color</h4>

  <div className="color-options">

    {productColors.length > 0 ? (

      productColors.map((color, index) => {

        const colorName =
          typeof color === "string"
            ? color
            : color.name;

        const isSelected = selectedColor === colorName;

        const bgColor = {
          Brown: "#A47545",
          Black: "#222222",
          Cream: "#F5E6C8"
        }[colorName] || colorName.toLowerCase();

        return (
          <button
            key={index}
            type="button"
            className={isSelected ? "selected-color" : ""}
            style={{
              backgroundColor: isSelected ? bgColor : "#ffffff",
              color: isSelected
                ? (colorName === "Cream" ? "#333333" : "#ffffff")
                : "#333333",
              border: "1px solid #b88e2f"
            }}
            onClick={() => {
              setSelectedColor(colorName);
              setCartMessage("");
            }}
          >
            {colorName}
          </button>
        );

      })

    ) : (

      <p>No colors available</p>

    )}

  </div>

  {selectedColor && (
    <p className="selected-color-text">
      Selected Color: {selectedColor}
    </p>
  )}

</div>

          {/* QUANTITY */}
          <div className="quantity-section">

            <h4>Quantity</h4>

            <div className="quantity-box">

              <button
                type="button"
                onClick={() =>
                  setQuantity((prev) => Math.max(1, prev - 1))
                }
              >
                -
              </button>

              <span>{quantity}</span>

              <button
                type="button"
                onClick={() =>
                  setQuantity((prev) => prev + 1)
                }
              >
                +
              </button>

            </div>

          </div>

          {/* BUTTONS */}
          <div className="details-buttons">

            <button
              type="button"
              className="add-cart-btn"
              onClick={handleAddToCart}
            >
              Add To Cart
            </button>

            <button
              type="button"
              className={`wishlist-btn ${
                isWishlisted ? "wishlist-active" : ""
              }`}
              onClick={handleWishlist}
            >
              {isWishlisted ? "♥ Wishlisted" : "♡ Wishlist"}
            </button>

          </div>

          {/* MESSAGES */}
          {cartMessage && (
            <p className="cart-message">
              {cartMessage}
            </p>
          )}

          {wishlistMessage && (
            <p className="wishlist-message">
              {wishlistMessage}
            </p>
          )}

          <hr />

          {/* PRODUCT SPECIFICATIONS */}
          <div className="product-meta">

            <p>
              <strong>Material:</strong>{" "}
              {product.material || "Not available"}
            </p>

            <p>
              <strong>Dimensions:</strong>{" "}
              {product.dimensions || "Not available"}
            </p>

            <p>
              <strong>Weight:</strong>{" "}
              {product.weight || "Not available"}
            </p>

            <p>
              <strong>Availability:</strong>{" "}
              {product.availability || "Not available"}
            </p>

            <p>
              <strong>Product ID:</strong> {product.id}
            </p>

          </div>

        </div>

      </div>

      {/* PRODUCT FEATURES */}
      <section className="product-extra">

        <h2>Product Description</h2>

        <p>{product.description}</p>

        <h2>Product Features</h2>

        <ul className="features-list">

          {product.features?.length > 0 ? (

            product.features.map((feature, index) => (

              <li key={index}>
                <span>✓</span> {feature}
              </li>

            ))

          ) : (

            <li>No features available</li>

          )}

        </ul>

      </section>

      {/* RELATED PRODUCTS */}
      <section className="related-products">

        <h2>Related Products</h2>

        <div className="related-grid">

          {productData

            .filter((item) => item.id !== product.id)

            .slice(0, 3)

            .map((item) => (

              <Link
                to={`/product/${item.id}`}
                className="related-card"
                key={item.id}
              >

                <img
                  src={item.image}
                  alt={item.name}
                />

                <h3>{item.name}</h3>

                <p>
                  ₹{item.price.toLocaleString("en-IN")}
                </p>

              </Link>

            ))}

        </div>

      </section>

    </div>

  );

}

export default ProductDetails;
