import swal from 'sweetalert';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import './pages/Login.css';

function Login() {

  const [isSignup, setIsSignup] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

const handleSubmit = (e) => {
  e.preventDefault();

  if (isSignup) {

    const user = {
      name: formData.name,
      email: formData.email
    };

    localStorage.setItem(
      'furniroUser',
      JSON.stringify(user)
    );

    swal({
      title: "Account Created!",
      text: `Welcome to Furniro, ${formData.name}!`,
      icon: "success",
      button: "Continue"
    });

  } else {

    swal({
      title: "Welcome Back!",
      text: "Login form submitted successfully!",
      icon: "success",
      button: "Continue"
    });

  }
};

  return (

    <div className="furniro-login-page">

      <div className="login-wrapper">

        {/* LEFT PANEL */}

        <div className="login-left-panel">

          <Link to="/" className="login-brand">
            Furniro<span>.</span>
          </Link>

          <div className="login-left-content">

            <p className="login-tagline">
              COMFORT MEETS ELEGANCE
            </p>

            <h1>
              Make Your Home
              <br />
              Beautiful.
            </h1>

            <p>
              Discover timeless furniture and create
              a space that feels truly yours.
            </p>

            <div className="login-room-image">
              <img
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900"
                alt="Beautiful living room"
              />
            </div>

          </div>

          <p className="login-left-footer">
            Thoughtfully designed for your home.
          </p>

        </div>

        {/* RIGHT PANEL */}

        <div className="login-right-panel">

          <div className="login-form-container">

            <p className="login-eyebrow">
              WELCOME TO FURNIRO
            </p>

            <h2>
              {isSignup ? 'Create Account' : 'Welcome Back'}
            </h2>

            <p className="login-description">
              {isSignup
                ? 'Create your account to get started.'
                : 'Login to access your account and explore more.'}
            </p>

            <form onSubmit={handleSubmit}>

              {isSignup && (

                <div className="login-input-group">

                  <label>Full Name</label>

                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />

                </div>

              )}

              <div className="login-input-group">

                <label>Email Address</label>

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="login-input-group">

                <label>Password</label>

                <input
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  minLength={6}
                />

              </div>

              <button
                type="submit"
                className="login-submit-btn"
              >
                {isSignup ? 'Create Account' : 'Login'}
                <span>→</span>
              </button>

            </form>

            <div className="login-switch">

              {isSignup
                ? 'Already have an account?'
                : "Don't have an account?"}

              <button
                type="button"
                onClick={() => setIsSignup(!isSignup)}
              >
                {isSignup ? 'Login' : 'Sign Up'}
              </button>

            </div>

            <div className="login-terms">
              By continuing, you agree to our Terms of Use
              and Privacy Policy.
            </div>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Login;
