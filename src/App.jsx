
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Wishlist from './pages/Wishlist';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero';
import Categories from './components/Categories';
import Products from './components/Products';
import Inspiration from './components/Inspiration';
import Gallery from './components/Gallery';
import Footer from './components/Footer';
import NetworkGuard from './components/NetworkGuard'

import ProductDetails from './pages/ProductDetails.jsx';
import Cart from './pages/Cart.jsx';
import Login from './pages/Login.jsx';
import "./pages/Orders.css";


// HOME PAGE
function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Categories />
      <Products />
      <Inspiration />
      <Gallery />
      <Footer />
    
    </>
  );
}


// ABOUT PAGE
function About() {
  return (
    <>
      <Navbar />

      <div className="container py-5">
        <h1 className="mb-4">About Furniro</h1>

        <p>
          Welcome to Furniro! We create beautiful and
          comfortable furniture for modern homes.
        </p>

        <p>
          Our goal is to make every home stylish,
          comfortable and beautiful.
        </p>
      </div>

      <Footer />
    </>
  );
}


// CONTACT PAGE
function Contact() {
  return (
    <>
      <Navbar />

      <div className="container py-5">
        <h1 className="mb-4">Contact Us</h1>

        <p>We are here to help you!</p>
        <p>Email: support@furniro.com</p>
        <p>Phone: +91 9876543210</p>
      </div>

      <Footer />
    </>
  );
}

// PROFILE PAGE
function Profile() {
  return (
    <>
      <Navbar />
      <div className="container py-5">
        <h2>My Profile</h2>
        <p>Your account information will appear here.</p>
      </div>
      <Footer />
    </>
  );
}


function Orders() {
  return (
    <div className="orders-page">

      <div className="orders-heading">
        <h1>My Orders</h1>
        <p>Manage and track your orders</p>
      </div>

      <div className="container orders-content">
        <div className="orders-empty-card">
          <div className="orders-icon">▤</div>
          <h3>Your Orders</h3>
          <p>Your orders will appear here.</p>
        </div>
      </div>

    </div>
  );
}


// MAIN APP
function App() {
  return (
    <BrowserRouter>

      <NetworkGuard>

        <Routes>

          <Route path="/" element={<Home />} />

          <Route
            path="/product/:id"
            element={
              <>
                <Navbar />
                <ProductDetails />
                <Footer />
              </>
            }
          />

          <Route
            path="/cart"
            element={
              <>
                <Navbar />
                <Cart />
                <Footer />
              </>
            }
          />

          <Route path="/about" element={<About />} />

          <Route path="/contact" element={<Contact />} />
          
<Route
  path="/wishlist"
  element={
    <>
      <Navbar />
      <Wishlist />
      <Footer />
    </>
  }
/>

 {/* <Route path="/about" element={<About />} />

          <Route path="/contact" element={<Contact />} /> */}

          <Route path="/profile" element={<Profile />} />

          <Route path="/orders" element={<Orders />} />

          <Route
  path="/login"
  element={
    <>
      <Navbar />
      <Login />
      <Footer />
    </>
  }
/>

        </Routes>

      </NetworkGuard>

    </BrowserRouter>
  );
}

export default App;