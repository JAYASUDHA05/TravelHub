import "./Login.css";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowRight,
  Plane,
  ShieldCheck,
} from "lucide-react";

function Login() {
  const navigate = useNavigate();

  const [login, setLogin] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  function handleChange(e) {
    setLogin({
      ...login,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!login.email || !login.password) {
      alert("Please fill all the fields.");
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: login.email,
            password: login.password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Invalid email or password.");
        return;
      }

      // Store login status
      localStorage.setItem("loggedIn", "true");

      // Store logged-in user information
      localStorage.setItem("user", JSON.stringify(data.user));

      // Go to Home
      navigate("/");
    } catch (error) {
      console.error("Login error:", error);

      alert(
        "Unable to connect to the server. Please make sure the TravelHub backend is running."
      );
    }
  }

  return (
    <div className="login-page">
      <div className="login-container">

        {/* Left Showcase Section */}
        <div className="login-showcase">

          <div className="login-brand">
            <div className="login-brand-icon">
              <Plane size={20} />
            </div>
            <span>TravelHub</span>
          </div>

          <div className="showcase-content">
            <span className="showcase-label">
              PLAN • COMPARE • TRAVEL
            </span>

            <h1>
              Your journey
              <br />
              starts here.
            </h1>

            <p>
              Discover destinations, compare travel packages,
              and find the right travel experience for you.
            </p>
          </div>

          <div className="showcase-features">

            <div className="showcase-feature">
              <ShieldCheck size={18} />

              <div>
                <strong>Trusted Travel Options</strong>

                <span>
                  Compare packages from different agencies.
                </span>
              </div>
            </div>

            <div className="showcase-feature">
              <Plane size={18} />

              <div>
                <strong>Plan With Confidence</strong>

                <span>
                  Find the trip that fits your preferences.
                </span>
              </div>
            </div>

          </div>
        </div>

        {/* Login Section */}
        <div className="login-section">
          <div className="login-card">

            <div className="login-header">

              <div className="mobile-login-icon">
                <Plane size={21} />
              </div>

              <h2>Welcome back</h2>

              <p>
                Login to continue your journey with TravelHub.
              </p>

            </div>

            <form onSubmit={handleSubmit}>

              {/* Email */}
              <div className="login-field">

                <label>Email Address</label>

                <div className="login-input-wrapper">

                  <Mail size={18} />

                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={login.email}
                    onChange={handleChange}
                  />

                </div>

              </div>

              {/* Password */}
              <div className="login-field">

                <div className="password-label">

                  <label>Password</label>

                  <Link to="/forgot-password">
                    Forgot Password?
                  </Link>

                </div>

                <div className="login-input-wrapper">

                  <Lock size={18} />

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    value={login.password}
                    onChange={handleChange}
                  />

                  <button
                    type="button"
                    className="password-icon"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                    aria-label={
                      showPassword
                        ? "Hide password"
                        : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>

                </div>

              </div>

              {/* Login Button */}
              <button
                type="submit"
                className="login-button"
              >
                <span>Login</span>
                <ArrowRight size={18} />
              </button>

            </form>

            {/* Divider */}
            <div className="login-divider">
              <span>New to TravelHub?</span>
            </div>

            {/* Signup */}
            <Link
              to="/signup"
              className="create-account-button"
            >
              Create an account
            </Link>

            <p className="login-footer-text">
              By continuing, you agree to use TravelHub
              for your travel planning needs.
            </p>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Login;