import "./ForgotPassword.css";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

function ForgotPassword() {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("");

  const [timeLeft, setTimeLeft] = useState(0);

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    if (timeLeft <= 0) {
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((currentTime) => currentTime - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  function generateOtp() {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }

  function sendOtp(e) {
    e.preventDefault();

    if (!email) {
      alert("Please enter your email address.");
      return;
    }

    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (!savedUser) {
      alert("No account found. Please create an account first.");
      return;
    }

    if (savedUser.email.toLowerCase() !== email.toLowerCase()) {
      alert("Email address not found.");
      return;
    }

    const newOtp = generateOtp();

    setGeneratedOtp(newOtp);
    setOtp("");
    setTimeLeft(60);
    setStep(2);
  }

  function verifyOtp(e) {
    e.preventDefault();

    if (!otp) {
      alert("Please enter the OTP.");
      return;
    }

    if (timeLeft <= 0) {
      alert("OTP has expired. Please request a new OTP.");
      return;
    }

    if (otp !== generatedOtp) {
      alert("Invalid OTP. Please try again.");
      return;
    }

    setStep(3);
  }

  function changePassword(e) {
    e.preventDefault();

    if (!newPassword || !confirmPassword) {
      alert("Please fill all the fields.");
      return;
    }

    if (newPassword.length < 6) {
      alert("Password must be at least 6 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (!savedUser) {
      alert("Account not found.");
      return;
    }

    const updatedUser = {
      ...savedUser,
      password: newPassword,
    };

    localStorage.setItem("user", JSON.stringify(updatedUser));

    alert("Password changed successfully!");

    navigate("/login");
  }

  return (
    <div className="forgot-password-page">
      <div className="forgot-password-card">

        {step === 1 && (
          <>
            <div className="forgot-password-header">
              <h1>Forgot Password?</h1>

              <p>
                Enter your registered email address to
                change your password.
              </p>
            </div>

            <form onSubmit={sendOtp}>
              <div className="forgot-password-field">
                <label>Email Address</label>

                <input
                  type="email"
                  placeholder="Enter your registered email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <button
                type="submit"
                className="forgot-password-button"
              >
                Send OTP
              </button>
            </form>

            <div className="back-to-login">
              <Link to="/login">
                ← Back to Login
              </Link>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <div className="forgot-password-header">
              <h1>Verify OTP</h1>

              <p>
                OTP sent successfully to your registered
                email.
              </p>
            </div>

            <div className="demo-otp">
              <span>Demo OTP</span>
              <strong>{generatedOtp}</strong>
            </div>

            <p className="demo-message">
              This OTP is displayed for testing because
              TravelHub is currently frontend-only.
            </p>

            <form onSubmit={verifyOtp}>
              <div className="forgot-password-field">
                <label>Enter OTP</label>

                <input
                  type="text"
                  inputMode="numeric"
                  maxLength="6"
                  placeholder="Enter 6-digit OTP"
                  value={otp}
                  onChange={(e) =>
                    setOtp(e.target.value.replace(/\D/g, ""))
                  }
                />
              </div>

              {timeLeft > 0 ? (
                <p className="otp-timer">
                  OTP expires in{" "}
                  <strong>{timeLeft}s</strong>
                </p>
              ) : (
                <p className="otp-expired">
                  OTP has expired.
                </p>
              )}

              <button
                type="submit"
                className="forgot-password-button"
              >
                Verify OTP
              </button>
            </form>

            <div className="resend-otp">
              {timeLeft <= 0 ? (
                <button
                  type="button"
                  onClick={sendOtp}
                >
                  Resend OTP
                </button>
              ) : (
                <span>
                  Resend OTP available after expiry
                </span>
              )}
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <div className="forgot-password-header">
              <h1>Change Password</h1>

              <p>
                Create a new password for your
                TravelHub account.
              </p>
            </div>

            <form onSubmit={changePassword}>
              <div className="forgot-password-field">
                <label>New Password</label>

                <div className="forgot-password-input">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter new password"
                    value={newPassword}
                    onChange={(e) =>
                      setNewPassword(e.target.value)
                    }
                  />

                  <button
                    type="button"
                    className="forgot-password-icon"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                  >
                    {showPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
                </div>
              </div>

              <div className="forgot-password-field">
                <label>Confirm New Password</label>

                <div className="forgot-password-input">
                  <input
                    type={
                      showConfirmPassword
                        ? "text"
                        : "password"
                    }
                    placeholder="Confirm new password"
                    value={confirmPassword}
                    onChange={(e) =>
                      setConfirmPassword(e.target.value)
                    }
                  />

                  <button
                    type="button"
                    className="forgot-password-icon"
                    onClick={() =>
                      setShowConfirmPassword(
                        !showConfirmPassword
                      )
                    }
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="forgot-password-button"
              >
                Change Password
              </button>
            </form>
          </>
        )}

      </div>
    </div>
  );
}

export default ForgotPassword;