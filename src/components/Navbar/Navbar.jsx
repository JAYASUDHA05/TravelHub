import "./Navbar.css";
import { Link, NavLink } from "react-router-dom";
import { Plane, Heart, User, Menu, X } from "lucide-react";
import { useState } from "react";

function Navbar() {
  const [mobileMenu, setMobileMenu] = useState(false);

  let savedUser = null;

  try {
    savedUser = JSON.parse(localStorage.getItem("user"));
  } catch {
    savedUser = null;
  }

  const isLoggedIn = localStorage.getItem("loggedIn") === "true";

  function closeMenu() {
    setMobileMenu(false);
  }

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo" onClick={closeMenu}>
        <div className="navbar-logo-icon">
          <Plane size={19} />
        </div>
        <span>TravelHub</span>
      </Link>

      <ul className={`nav-links ${mobileMenu ? "mobile-open" : ""}`}>
        <li>
          <NavLink to="/" end onClick={closeMenu}>
            Home
          </NavLink>
        </li>

        <li>
          <NavLink to="/destinations" onClick={closeMenu}>
            Destinations
          </NavLink>
        </li>

        <li>
          <NavLink to="/packages" onClick={closeMenu}>
            Packages
          </NavLink>
        </li>

        <li>
          <NavLink to="/agencies" onClick={closeMenu}>
            Agencies
          </NavLink>
        </li>

        <li>
          <NavLink to="/contact" onClick={closeMenu}>
            Contact
          </NavLink>
        </li>

        <li>
          <NavLink to="/favorites" onClick={closeMenu}>
            <Heart size={15} />
            Favorites
          </NavLink>
        </li>

        <li className="mobile-account">
          {isLoggedIn && savedUser ? (
            <NavLink to="/profile" onClick={closeMenu}>
              <User size={15} />
              My Profile
            </NavLink>
          ) : (
            <>
              <NavLink to="/login" onClick={closeMenu}>
                Login
              </NavLink>
              <NavLink to="/signup" onClick={closeMenu}>
                Sign Up
              </NavLink>
            </>
          )}
        </li>
      </ul>

      <div className="navbar-right">
        {isLoggedIn && savedUser ? (
          <Link to="/profile" className="profile-btn">
            <span className="profile-avatar-small">
              {savedUser.name
                ? savedUser.name.charAt(0).toUpperCase()
                : "U"}
            </span>
            <span className="profile-name">{savedUser.name}</span>
          </Link>
        ) : (
          <div className="auth-buttons">
            <Link to="/signup" className="signup-btn">
              Sign Up
            </Link>
            <Link to="/login" className="login-btn">
              Login
            </Link>
          </div>
        )}
      </div>

      <button
        type="button"
        className="mobile-menu-button"
        onClick={() => setMobileMenu((current) => !current)}
        aria-label="Toggle navigation menu"
        aria-expanded={mobileMenu}
      >
        {mobileMenu ? <X size={23} /> : <Menu size={23} />}
      </button>
    </nav>
  );
}

export default Navbar;
