
import "./Signup.css";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Phone,
  LockKeyhole,
  Eye,
  EyeOff,
  Compass,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));

    if (error) setError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const name = form.name.trim();
    const email = form.email.trim();
    const phone = form.phone.trim();

    if (!name || !email || !form.password || !form.confirmPassword) {
      setError("Please complete all required fields.");
      return;
    }

    if (form.password.length < 6) {
      setError("Your password must contain at least 6 characters.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/auth/signup`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            password: form.password,
            phone: phone || null,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to create your account.");
      }

      alert("Account created successfully! Please log in.");
      navigate("/login");
    } catch (err) {
      console.error("Signup error:", err);

      setError(
        err.message ||
          "Unable to create your account. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="signup-page">
      <section className="signup-visual">
        <Link to="/" className="signup-brand">
          <span className="signup-brand-icon">
            <Compass size={25} />
          </span>
          <span>TravelHub</span>
        </Link>

        <div className="signup-visual-content">
          <span className="signup-eyebrow">
            YOUR NEXT ADVENTURE STARTS HERE
          </span>

          <h1>
            The world is waiting
            <br />
            <span>for you.</span>
          </h1>

          <p>
            Create your account, discover amazing destinations,
            and find travel packages for your next unforgettable journey.
          </p>

          <div className="signup-trust">
            <span className="signup-trust-icon">
              <ShieldCheck size={20} />
            </span>
            <span>
              <strong>Your journey, your way</strong>
              <small>Explore and compare travel options with ease.</small>
            </span>
          </div>
        </div>

        <p className="signup-photo-caption">
          Discover places that stay with you.
        </p>
      </section>

      <section className="signup-form-section">
        <div className="signup-container">
          <div className="signup-mobile-brand">
            <Compass size={23} />
            <span>TravelHub</span>
          </div>

          <div className="signup-header">
            <span className="signup-form-eyebrow">GET STARTED FOR FREE</span>
            <h2>Create your account</h2>
            <p>
              Join TravelHub and start planning your next journey.
            </p>
          </div>

          <form className="signup-form" onSubmit={handleSubmit}>
            <div className="signup-field">
              <label htmlFor="name">Full name</label>
              <div className="signup-input-wrapper">
                <User size={19} />
                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={handleChange}
                  autoComplete="name"
                  required
                />
              </div>
            </div>

            <div className="signup-field">
              <label htmlFor="email">Email address</label>
              <div className="signup-input-wrapper">
                <Mail size={19} />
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

            <div className="signup-field">
              <label htmlFor="phone">
                Phone number <span className="signup-optional">Optional</span>
              </label>
              <div className="signup-input-wrapper">
                <Phone size={19} />
                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  placeholder="Enter your phone number"
                  value={form.phone}
                  onChange={handleChange}
                  autoComplete="tel"
                />
              </div>
            </div>

            <div className="signup-field">
              <label htmlFor="password">Password</label>
              <div className="signup-input-wrapper">
                <LockKeyhole size={19} />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Create a password"
                  value={form.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                  minLength={6}
                  required
                />
                <button
                  type="button"
                  className="signup-password-toggle"
                  onClick={() => setShowPassword((current) => !current)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              <small>Use at least 6 characters.</small>
            </div>

            <div className="signup-field">
              <label htmlFor="confirmPassword">Confirm password</label>
              <div className="signup-input-wrapper">
                <LockKeyhole size={19} />
                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Enter your password again"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  autoComplete="new-password"
                  required
                />
                <button
                  type="button"
                  className="signup-password-toggle"
                  onClick={() =>
                    setShowConfirmPassword((current) => !current)
                  }
                  aria-label={
                    showConfirmPassword
                      ? "Hide confirm password"
                      : "Show confirm password"
                  }
                >
                  {showConfirmPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <div className="signup-error" role="alert">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="signup-submit"
              disabled={loading}
            >
              <span>
                {loading ? "Creating account..." : "Create account"}
              </span>
              {!loading && <ArrowRight size={19} />}
            </button>

            <p className="signup-terms">
              By creating an account, you agree to use TravelHub responsibly.
            </p>
          </form>

          <div className="signup-login">
            <span>Already have an account?</span>
            <Link to="/login">Log in</Link>
          </div>

          <Link to="/" className="signup-home-link">
            ← Back to TravelHub
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Signup;
