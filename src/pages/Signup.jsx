import "./Signup.css";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

function Signup() {
  const navigate = useNavigate();

  const [signup, setSignup] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  function handleChange(e) {
    setSignup({
      ...signup,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (
      !signup.name ||
      !signup.email ||
      !signup.phone ||
      !signup.password ||
      !signup.confirmPassword
    ) {
      alert("Please fill all the fields.");
      return;
    }

    if (signup.password.length < 6) {
      alert("Password must be at least 6 characters.");
      return;
    }

    if (signup.password !== signup.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/signup",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: signup.name,
            email: signup.email,
            phone: signup.phone,
            password: signup.password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Signup failed.");
        return;
      }

      alert("Account created successfully!");

      setSignup({
        name: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
      });

      navigate("/login");
    } catch (error) {
      console.error("Signup error:", error);
      alert(
        "Unable to connect to the server. Please make sure the TravelHub backend is running."
      );
    }
  }

  return (
    <div className="signup-page">
      <div className="signup-card">

        <div className="signup-header">
          <h1>Create Account</h1>

          <p>
            Join TravelHub and start planning your next journey.
          </p>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="signup-field">
            <label>Full Name</label>

            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={signup.name}
              onChange={handleChange}
            />
          </div>

          <div className="signup-field">
            <label>Email Address</label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={signup.email}
              onChange={handleChange}
            />
          </div>

          <div className="signup-field">
            <label>Phone Number</label>

            <input
              type="tel"
              name="phone"
              placeholder="Enter your phone number"
              value={signup.phone}
              onChange={handleChange}
            />
          </div>

          <div className="signup-field">
            <label>Password</label>

            <div className="signup-password">

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Create a password"
                value={signup.password}
                onChange={handleChange}
              />

              <button
                type="button"
                className="signup-password-icon"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={
                  showPassword ? "Hide password" : "Show password"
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

          <div className="signup-field">
            <label>Confirm Password</label>

            <div className="signup-password">

              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                placeholder="Confirm your password"
                value={signup.confirmPassword}
                onChange={handleChange}
              />

              <button
                type="button"
                className="signup-password-icon"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
                aria-label={
                  showConfirmPassword
                    ? "Hide password"
                    : "Show password"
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
            className="signup-button"
          >
            Create Account
          </button>

        </form>

        <div className="signup-login">
          <p>
            Already have an account?{" "}
            <Link to="/login">Login</Link>
          </p>
        </div>

      </div>
    </div>
  );
}

export default Signup;