import "./ForgotPassword.css";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
} from "lucide-react";

function ForgotPassword() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const email = form.email.trim();

    if (
      !email ||
      !form.newPassword ||
      !form.confirmPassword
    ) {
      alert("Please fill in all fields.");
      return;
    }

    if (form.newPassword.length < 6) {
      alert(
        "Password must contain at least 6 characters."
      );
      return;
    }

    if (
      form.newPassword !== form.confirmPassword
    ) {
      alert("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/auth/reset-password",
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
        throw new Error(
          data.message ||
            "Unable to reset password."
        );
      }

      alert(
        "Password updated successfully! Please login with your new password."
      );

      navigate("/login");
    } catch (error) {
      console.error(
        "Reset password error:",
        error
      );

      alert(
        error.message ||
          "Unable to reset password. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="forgot-password-page">

      <div className="forgot-password-container">

        <div className="forgot-password-header">

          <div className="forgot-password-icon">
            <LockKeyhole size={28} />
          </div>

          <h1>Reset Your Password</h1>

          <p>
            Enter your registered email and
            create a new password for your
            TravelHub account.
          </p>

        </div>

        <form
          className="forgot-password-form"
          onSubmit={handleSubmit}
        >

          {/* Email */}
          <div className="forgot-password-field">

            <label htmlFor="email">
              Email Address
            </label>

            <div className="forgot-password-input">

              <Mail size={18} />

              <input
                id="email"
                type="email"
                name="email"
                placeholder="Enter your registered email"
                value={form.email}
                onChange={handleChange}
                autoComplete="email"
              />

            </div>

          </div>

          {/* New Password */}
          <div className="forgot-password-field">

            <label htmlFor="newPassword">
              New Password
            </label>

            <div className="forgot-password-input">

              <LockKeyhole size={18} />

              <input
                id="newPassword"
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                name="newPassword"
                placeholder="Enter new password"
                value={form.newPassword}
                onChange={handleChange}
                autoComplete="new-password"
              />

              <button
                type="button"
                className="forgot-password-toggle"
                onClick={() =>
                  setShowPassword(
                    (current) => !current
                  )
                }
                aria-label={
                  showPassword
                    ? "Hide password"
                    : "Show password"
                }
              >
                {showPassword ? (
                  <EyeOff size={17} />
                ) : (
                  <Eye size={17} />
                )}
              </button>

            </div>

            <small>
              Password must contain at least
              6 characters.
            </small>

          </div>

          {/* Confirm Password */}
          <div className="forgot-password-field">

            <label htmlFor="confirmPassword">
              Confirm New Password
            </label>

            <div className="forgot-password-input">

              <LockKeyhole size={18} />

              <input
                id="confirmPassword"
                type={
                  showConfirmPassword
                    ? "text"
                    : "password"
                }
                name="confirmPassword"
                placeholder="Confirm new password"
                value={form.confirmPassword}
                onChange={handleChange}
                autoComplete="new-password"
              />

              <button
                type="button"
                className="forgot-password-toggle"
                onClick={() =>
                  setShowConfirmPassword(
                    (current) => !current
                  )
                }
                aria-label={
                  showConfirmPassword
                    ? "Hide password"
                    : "Show password"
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
            {loading
              ? "Updating Password..."
              : "Update Password"}
          </button>

        </form>

        <div className="forgot-password-login">

          <Link to="/login">
            ← Back to Login
          </Link>

        </div>

      </div>

    </div>
  );
}

export default ForgotPassword;