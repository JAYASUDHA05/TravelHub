
import "./Login.css";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  LockKeyhole,
  Mail,
  Eye,
  EyeOff,
  Compass,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));

    setErrorMessage("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage("");

    if (!form.email.trim() || !form.password) {
      setErrorMessage("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: form.email.trim(),
            password: form.password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed.");
      }

      localStorage.setItem("user", JSON.stringify(data.user));
      localStorage.setItem("loggedIn", "true");

      navigate("/");
    } catch (error) {
      console.error("Login error:", error);

      setErrorMessage(
        error.message || "Unable to login. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="login-page">
      <div className="login-shell">
        <section className="login-visual">
          <div className="login-visual-overlay" />

          <Link to="/" className="login-brand">
            <span className="login-brand-icon">
              <Compass size={25} />
            </span>
            <span>Travel<span className="login-brand-accent">Hub</span></span>
          </Link>

          <div className="login-visual-content">
            <span className="login-eyebrow">
              YOUR NEXT ADVENTURE STARTS HERE
            </span>

            <h1>
              The world is
              <br />
              waiting for <em>you.</em>
            </h1>

            <p>
              Discover beautiful places, compare travel packages,
              and plan your next unforgettable journey with TravelHub.
            </p>

            <div className="login-travel-note">
              <span className="login-note-icon">
                <Compass size={20} />
              </span>
              <span>
                <strong>Explore more. Worry less.</strong>
                <small>Your journey, your way.</small>
              </span>
            </div>
          </div>

          <div className="login-visual-footer">
            Find your next favourite destination.
          </div>
        </section>

        <section className="login-panel">
          <div className="login-panel-top">
            <span className="login-mobile-brand">
              <Compass size={22} />
              TravelHub
            </span>
            <span className="login-welcome-tag">WELCOME BACK</span>
          </div>

          <div className="login-form-content">
            <div className="login-heading">
              <h2>Sign in to TravelHub</h2>
              <p>
                Pick up where your next adventure begins.
              </p>
            </div>

            <form className="login-form" onSubmit={handleSubmit}>
              <div className="login-field">
                <label htmlFor="email">Email address</label>

                <div className="login-input-wrapper">
                  <Mail size={19} aria-hidden="true" />

                  <input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    autoComplete="email"
                    required
                  />
                </div>
              </div>

              <div className="login-field">
                <div className="login-label-row">
                  <label htmlFor="password">Password</label>

                  <Link to="/forgot-password">
                    Forgot password?
                  </Link>
                </div>

                <div className="login-input-wrapper">
                  <LockKeyhole size={19} aria-hidden="true" />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    value={form.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                    required
                  />

                  <button
                    type="button"
                    className="login-password-toggle"
                    onClick={() =>
                      setShowPassword((current) => !current)
                    }
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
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

              {errorMessage && (
                <p className="login-error" role="alert">
                  {errorMessage}
                </p>
              )}

              <button
                type="submit"
                className="login-submit"
                disabled={loading}
              >
                <span>{loading ? "Signing you in..." : "Sign in"}</span>
                {!loading && <ArrowRight size={19} />}
              </button>

              <div className="login-security-note">
                <ShieldCheck size={16} />
                <span>Your account information stays protected.</span>
              </div>
            </form>

            <div className="login-signup">
              <span>New to TravelHub?</span>
              <Link to="/signup">
                Create an account <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <p className="login-panel-footer">
            Discover your next destination with TravelHub.
          </p>
        </section>
      </div>
    </main>
  );
}

export default Login;
