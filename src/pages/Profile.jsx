import "./Profile.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Phone,
  CalendarDays,
  MapPin,
  ShieldCheck,
  Lock,
  LogOut,
  Pencil,
  Briefcase,
  Heart,
  ChevronRight,
  X,
  AlertCircle,
} from "lucide-react";

function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const [bookingCount, setBookingCount] = useState(0);
  const [savedTripsCount, setSavedTripsCount] = useState(0);

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user"));

    const savedBookings =
      JSON.parse(localStorage.getItem("bookings")) || [];

    const savedFavorites =
      JSON.parse(localStorage.getItem("favorites")) || [];

    if (savedUser) {
      setUser(savedUser);

      setProfile({
        name: savedUser.name || "",
        email: savedUser.email || "",
        phone: savedUser.phone || "",
      });
    }

    setBookingCount(savedBookings.length);
    setSavedTripsCount(savedFavorites.length);
  }, []);

  function handleChange(e) {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  }

  function handleEdit() {
    setIsEditing(true);
  }

  function handleCancelEdit() {
    setProfile({
      name: user.name || "",
      email: user.email || "",
      phone: user.phone || "",
    });

    setIsEditing(false);
  }

  function handleSave() {
    if (!profile.name.trim() || !profile.phone.trim()) {
      alert("Please fill in your name and phone number.");
      return;
    }

    const updatedUser = {
      ...user,
      name: profile.name.trim(),
      phone: profile.phone.trim(),
    };

    localStorage.setItem(
      "user",
      JSON.stringify(updatedUser)
    );

    setUser(updatedUser);

    setProfile({
      name: updatedUser.name,
      email: updatedUser.email,
      phone: updatedUser.phone,
    });

    setIsEditing(false);

    alert("Profile updated successfully!");
  }

  function openLogoutModal() {
    setShowLogoutModal(true);
  }

  function closeLogoutModal() {
    setShowLogoutModal(false);
  }

  function confirmLogout() {
    localStorage.removeItem("loggedIn");

    setShowLogoutModal(false);

    navigate("/login");
  }

  if (!user) {
    return (
      <div className="profile-page">
        <div className="profile-login-message">

          <User size={45} />

          <h2>Login Required</h2>

          <p>
            Please login to your TravelHub account to
            access your profile.
          </p>

          <button
            onClick={() => navigate("/login")}
          >
            Go to Login
          </button>

        </div>
      </div>
    );
  }

  const firstLetter = user.name
    ? user.name.charAt(0).toUpperCase()
    : "U";

  return (
    <div className="profile-page">

      <div className="profile-container">

        {/* =================================
            PROFILE HEADER
        ================================== */}

        <div className="profile-hero">

          <div className="profile-hero-left">

            <div className="profile-avatar-large">
              {firstLetter}
            </div>

            <div className="profile-hero-info">

              <div className="profile-name-row">

                <h1>{user.name}</h1>

                <span className="verified-badge">
                  <ShieldCheck size={14} />
                  Verified Account
                </span>

              </div>

              <p>
                <Mail size={15} />
                {user.email}
              </p>

              <p>
                <MapPin size={15} />
                TravelHub Member
              </p>

            </div>

          </div>

        </div>


        {/* =================================
            PROFILE STATISTICS
        ================================== */}

        <div className="profile-stats">

          {/* Total Bookings */}

          <div className="profile-stat">

            <div className="stat-icon">
              <Briefcase size={20} />
            </div>

            <div>
              <strong>{bookingCount}</strong>
              <span>Total Bookings</span>
            </div>

          </div>


          {/* Member Since */}

          <div className="profile-stat">

            <div className="stat-icon">
              <CalendarDays size={20} />
            </div>

            <div>
              <strong>2026</strong>
              <span>Member Since</span>
            </div>

          </div>


          {/* Saved Trips */}

          <div className="profile-stat">

            <div className="stat-icon">
              <Heart size={20} />
            </div>

            <div>
              <strong>{savedTripsCount}</strong>
              <span>Saved Trips</span>
            </div>

          </div>

        </div>


        {/* =================================
            PROFILE CONTENT
        ================================== */}

        <div className="profile-content">

          {/* =================================
              PERSONAL INFORMATION
          ================================== */}

          <div className="profile-section">

            <div className="section-heading">

              <div>

                <h2>Personal Information</h2>

                <p>
                  View and manage your personal account
                  information.
                </p>

              </div>

              {!isEditing && (
                <button
                  className="edit-profile-button"
                  onClick={handleEdit}
                >
                  <Pencil size={15} />
                  Edit Profile
                </button>
              )}

            </div>


            <div className="profile-form">

              {/* Full Name */}

              <div className="profile-input-group">

                <label>
                  <User size={15} />
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={profile.name}
                  onChange={handleChange}
                  disabled={!isEditing}
                  placeholder="Enter your full name"
                />

              </div>


              {/* Email */}

              <div className="profile-input-group">

                <label>
                  <Mail size={15} />
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={profile.email}
                  disabled
                />

                <small>
                  Your email address cannot be changed.
                </small>

              </div>


              {/* Phone */}

              <div className="profile-input-group">

                <label>
                  <Phone size={15} />
                  Phone Number
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={profile.phone}
                  onChange={handleChange}
                  disabled={!isEditing}
                  placeholder="Enter your phone number"
                />

              </div>

            </div>


            {/* Save / Cancel */}

            {isEditing && (
              <div className="edit-actions">

                <button
                  className="discard-button"
                  onClick={handleCancelEdit}
                >
                  Cancel
                </button>

                <button
                  className="save-profile-button"
                  onClick={handleSave}
                >
                  Save Changes
                </button>

              </div>
            )}

          </div>


          {/* =================================
              ACCOUNT SETTINGS
          ================================== */}

          <div className="profile-section">

            <div className="section-heading">

              <div>

                <h2>Account Settings</h2>

                <p>
                  Manage your account and security.
                </p>

              </div>

            </div>


            <div className="account-actions">

              {/* My Bookings */}

              <button
                className="account-action"
                onClick={() => navigate("/mybookings")}
              >

                <div className="action-icon blue">
                  <Briefcase size={19} />
                </div>

                <div className="action-content">

                  <strong>My Bookings</strong>

                  <span>
                    View and manage your travel bookings
                  </span>

                </div>

                <ChevronRight size={18} />

              </button>


              {/* Change Password */}

              <button
                className="account-action"
                onClick={() =>
                  navigate("/forgot-password")
                }
              >

                <div className="action-icon purple">
                  <Lock size={19} />
                </div>

                <div className="action-content">

                  <strong>Change Password</strong>

                  <span>
                    Update your TravelHub account password
                  </span>

                </div>

                <ChevronRight size={18} />

              </button>


              {/* Logout */}

              <button
                className="account-action logout-action"
                onClick={openLogoutModal}
              >

                <div className="action-icon red">
                  <LogOut size={19} />
                </div>

                <div className="action-content">

                  <strong>Logout</strong>

                  <span>
                    Sign out from your TravelHub account
                  </span>

                </div>

                <ChevronRight size={18} />

              </button>

            </div>

          </div>

        </div>

      </div>


      {/* =================================
          LOGOUT CONFIRMATION MODAL
      ================================== */}

      {showLogoutModal && (

        <div
          className="logout-overlay"
          onClick={closeLogoutModal}
        >

          <div
            className="logout-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              className="logout-close"
              onClick={closeLogoutModal}
              aria-label="Close"
            >
              <X size={18} />
            </button>


            <div className="logout-modal-icon">
              <AlertCircle size={25} />
            </div>


            <div className="logout-modal-content">

              <h2>Sign out of TravelHub?</h2>

              <p>
                You are currently signed in as{" "}
                <strong>{user.name}</strong>.
                <br />
                Are you sure you want to end your
                current session?
              </p>

            </div>


            <div className="logout-modal-actions">

              <button
                className="stay-logged-button"
                onClick={closeLogoutModal}
              >
                Stay Logged In
              </button>

              <button
                className="confirm-logout-button"
                onClick={confirmLogout}
              >
                <LogOut size={16} />
                Sign Out
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default Profile;