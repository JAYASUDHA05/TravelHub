
import "./ForgotPassword.css";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  Compass,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

function ForgotPassword() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    newPassword: "",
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

    setError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const email = form.email.trim();

    if (!email || !form.newPassword || !form.confirmPassword) {
      setError("Please complete all fields.");
      return;
    }

    if (form.newPassword.length < 6) {
      setError("Your new password must contain at least 6 characters.");
      return;
    }

    if (form.newPassword !== form.confirmPassword) {
      setError("The passwords do not match. Please try again.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/auth/reset-password`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            newPassword: form.newPassword,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to reset password.");
      }

      alert(
        "Password updated successfully! Please log in with your new password."
      );

      navigate("/login");
    } catch (error) {
      console.error("Reset password error:", error);
      setError(
        error.message || "Unable to reset your password. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="forgot-password-page">
      <section className="forgot-password-layout">
        <div className="forgot-password-visual">
          <Link to="/" className="forgot-password-brand">
            <span className="forgot-password-brand-icon">
              <Compass size={25} />
            </span>
            <span>
              Travel<span className="forgot-password-brand-highlight">Hub</span>
            </span>
          </Link>

          <div className="forgot-password-visual-content">
            <span className="forgot-password-eyebrow">
              YOUR JOURNEY CONTINUES
            </span>
            <h2>A fresh start is just around the corner.</h2>
            <p>
              Get back to discovering destinations, comparing travel packages,
              and planning your next memorable trip.
            </p>

            <div className="forgot-password-trust">
              <ShieldCheck size={23} />
              <span>
                <strong>Account security matters</strong>
                <small>Choose a password you can keep secure.</small>
              </span>
            </div>
          </div>

          <p className="forgot-password-visual-footer">
            Discover. Compare. Connect.
          </p>
        </div>

        <div className="forgot-password-panel">
          <div className="forgot-password-container">
            <Link to="/" className="forgot-password-mobile-brand">
              <Compass size={21} />
              TravelHub
            </Link>

            <div className="forgot-password-header">
              <div className="forgot-password-icon">
                <LockKeyhole size={25} />
              </div>

              <span className="forgot-password-eyebrow">
                ACCOUNT RECOVERY
              </span>

              <h1>Reset your password</h1>

              <p>
                Enter your registered email and choose a new password to
                regain access to your TravelHub account.
              </p>
            </div>

            <form
              className="forgot-password-form"
              onSubmit={handleSubmit}
            >
              {error && (
                <div className="forgot-password-error" role="alert">
                  {error}
                </div>
              )}

              <div className="forgot-password-field">
                <label htmlFor="reset-email">Email address</label>

                <div className="forgot-password-input">
                  <Mail size={18} />
                  <input
                    id="reset-email"
                    type="email"
                    name="email"
                    placeholder="Enter your registered email"
                    value={form.email}
                    onChange={handleChange}
                    autoComplete="email"
                    required
                  />
                </div>
              </div>

              <div className="forgot-password-field">
                <label htmlFor="reset-new-password">New password</label>

                <div className="forgot-password-input">
                  <LockKeyhole size={18} />
                  <input
                    id="reset-new-password"
                    type={showPassword ? "text" : "password"}
                    name="newPassword"
                    placeholder="Create a new password"
                    value={form.newPassword}
                    onChange={handleChange}
                    autoComplete="new-password"
                    required
                  />

                  <button
                    type="button"
                    className="forgot-password-toggle"
                    onClick={() => setShowPassword((current) => !current)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>

                <small>Use at least 6 characters.</small>
              </div>

              <div className="forgot-password-field">
                <label htmlFor="reset-confirm-password">
                  Confirm new password
                </label>

                <div className="forgot-password-input">
                  <LockKeyhole size={18} />
                  <input
                    id="reset-confirm-password"
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    placeholder="Enter your new password again"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    autoComplete="new-password"
                    required
                  />

                  <button
                    type="button"
                    className="forgot-password-toggle"
                    onClick={() =>
                      setShowConfirmPassword((current) => !current)
                    }
                    aria-label={
                      showConfirmPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={17} />
                    ) : (
                      <Eye size={17} />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="forgot-password-submit"
                disabled={loading}
              >
                {loading ? "Updating password..." : "Update password"}
                {!loading && <ArrowRight size={18} />}
              </button>
            </form>

            <div className="forgot-password-login">
              <Link to="/login">← Back to login</Link>
            </div>

            <p className="forgot-password-note">
              Remembered your password? You can return to the login page
              anytime.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default ForgotPassword;
