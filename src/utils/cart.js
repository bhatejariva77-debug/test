
const CART_KEY = 'poiuyt';

// Get Cart
export function getCart() {
  return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
}

// Get Total Cart Quantity
export function getCartCount() {
  return getCart().reduce(
    (total, item) => total + (item.quantity || 1),
    0
  );
}

// Add To Cart
export function addToCart(product, quantity = 1, selectedColor = null) {
  const cart = getCart();

  const color = selectedColor?.name || selectedColor || null;

  // Check whether same product with same color already exists
  const existingProduct = cart.find(
    (item) =>
      item.id === product.id &&
      (item.selectedColor || null) === color
  );

  if (existingProduct) {

    // Increase existing quantity
    existingProduct.quantity =
      (existingProduct.quantity || 1) + quantity;

  } else {

    // Add new product
    cart.push({
      ...product,
      selectedColor: color,
      quantity: quantity
    });

  }

  localStorage.setItem(CART_KEY, JSON.stringify(cart));

  // Notify Navbar and other components
  window.dispatchEvent(new Event('cartUpdated'));
}
