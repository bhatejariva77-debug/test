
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




function About() {
  return (
    <>
      <Navbar />

      {/* ABOUT BANNER */}
      <div className="text-center bg-light py-5">
        <h1 className="display-4 fw-bold mb-3">
          About Furniro
        </h1>
        <p className="text-muted fs-5 mb-0">
          Making Your Home Beautiful & Comfortable
        </p>
      </div>

      {/* FULL WIDTH IMAGE */}
      <div className="w-100 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1800"
          alt="Furniro Interior"
          className="w-100"
          style={{
            height: "500px",
            objectFit: "cover",
            objectPosition: "center"
          }}
        />
      </div>

      {/* ABOUT CONTENT */}
      <section className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-10 text-center py-4">

            <h2 className="fw-bold mb-4">
              Welcome to Furniro
            </h2>

            <p className="text-muted fs-5 lh-lg mb-4">
              At Furniro, we believe that furniture is more
              than just a part of your home. It reflects your
              personality and lifestyle.
            </p>

            <p className="text-muted fs-5 lh-lg mb-0">
              We create beautiful, stylish and comfortable
              furniture designed to make every space special.
              Our goal is to bring quality and elegance into
              every home.
            </p>

          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-light py-5">
        <div className="container py-4">

          <div className="text-center mb-5">
            <h2 className="fw-bold mb-3">
              Why Choose Furniro?
            </h2>
            <p className="text-muted fs-5">
              We focus on quality, comfort and customer satisfaction.
            </p>
          </div>

          <div className="row g-4">

            <div className="col-md-4">
              <div className="bg-white rounded-3 shadow-sm p-5 text-center h-100">
                <h4 className="fw-bold mb-3">Quality</h4>
                <p className="text-muted lh-lg mb-0">
                  Premium quality furniture made for everyday living.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="bg-white rounded-3 shadow-sm p-5 text-center h-100">
                <h4 className="fw-bold mb-3">Comfort</h4>
                <p className="text-muted lh-lg mb-0">
                  Comfortable designs that make your home feel special.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="bg-white rounded-3 shadow-sm p-5 text-center h-100">
                <h4 className="fw-bold mb-3">Style</h4>
                <p className="text-muted lh-lg mb-0">
                  Modern furniture to match your lifestyle.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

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