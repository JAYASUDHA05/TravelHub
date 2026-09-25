import "./Profile.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Phone,
  CalendarDays,
  Heart,
  Ticket,
  Pencil,
  LogOut,
  LockKeyhole,
  X,
  Check,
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

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // ==========================================
  // Load profile, bookings and favorites
  // ==========================================
  useEffect(() => {
    loadProfileData();
  }, []);

  async function loadProfileData() {
    try {
      const savedUser = localStorage.getItem("user");

      if (!savedUser) {
        setLoading(false);
        return;
      }

      let localUser;

      try {
        localUser = JSON.parse(savedUser);
      } catch (error) {
        console.error("Invalid user data:", error);

        localStorage.removeItem("user");
        localStorage.removeItem("loggedIn");

        setLoading(false);
        return;
      }

      if (!localUser?.id) {
        setLoading(false);
        return;
      }

      const userId = localUser.id;

      // Fetch all profile-related data from MySQL
      const [
        profileResponse,
        bookingsResponse,
        favoritesResponse,
      ] = await Promise.all([
        fetch(
          `http://localhost:5000/api/auth/profile/${userId}`
        ),
        fetch(
          `http://localhost:5000/api/bookings/user/${userId}`
        ),
        fetch(
          `http://localhost:5000/api/favorites/user/${userId}`
        ),
      ]);

      const profileData = await profileResponse.json();
      const bookingsData = await bookingsResponse.json();
      const favoritesData = await favoritesResponse.json();

      // ------------------------------------------
      // Profile
      // ------------------------------------------
      if (!profileResponse.ok) {
        throw new Error(
          profileData.message ||
            "Unable to load profile."
        );
      }

      const databaseUser = profileData.user;

      setUser(databaseUser);

      setProfile({
        name: databaseUser.name || "",
        email: databaseUser.email || "",
        phone: databaseUser.phone || "",
      });

      // Keep localStorage synchronized with MySQL
      localStorage.setItem(
        "user",
        JSON.stringify(databaseUser)
      );

      // ------------------------------------------
      // Booking count
      // ------------------------------------------
      if (bookingsResponse.ok) {
        setBookingCount(
          (bookingsData.bookings || []).length
        );
      } else {
        setBookingCount(0);
      }

      // ------------------------------------------
      // Favorites count
      // ------------------------------------------
      if (favoritesResponse.ok) {
        setSavedTripsCount(
          (favoritesData.favorites || []).length
        );
      } else {
        setSavedTripsCount(0);
      }
    } catch (error) {
      console.error(
        "Load profile data error:",
        error
      );

      // If backend is temporarily unavailable,
      // keep the locally saved user information visible.
      const savedUser = localStorage.getItem("user");

      if (savedUser) {
        try {
          const localUser = JSON.parse(savedUser);

          setUser(localUser);

          setProfile({
            name: localUser.name || "",
            email: localUser.email || "",
            phone: localUser.phone || "",
          });
        } catch {
          localStorage.removeItem("user");
          localStorage.removeItem("loggedIn");
        }
      }
    } finally {
      setLoading(false);
    }
  }

  // ==========================================
  // Handle profile field changes
  // ==========================================
  function handleChange(event) {
    const { name, value } = event.target;

    setProfile((currentProfile) => ({
      ...currentProfile,
      [name]: value,
    }));
  }

  // ==========================================
  // Save profile to MySQL
  // ==========================================
  async function handleSave() {
    if (!profile.name.trim() || !profile.phone.trim()) {
      alert(
        "Please fill in your name and phone number."
      );
      return;
    }

    if (!user?.id) {
      alert("User information is missing. Please login again.");
      navigate("/login");
      return;
    }

    try {
      setSaving(true);

      const response = await fetch(
        `http://localhost:5000/api/auth/profile/${user.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: profile.name.trim(),
            phone: profile.phone.trim(),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Unable to update profile."
        );
      }

      const updatedUser = data.user;

      // Update React state
      setUser(updatedUser);

      setProfile({
        name: updatedUser.name || "",
        email: updatedUser.email || "",
        phone: updatedUser.phone || "",
      });

      // Update localStorage
      localStorage.setItem(
        "user",
        JSON.stringify(updatedUser)
      );

      setIsEditing(false);

      alert("Profile updated successfully!");
    } catch (error) {
      console.error(
        "Update profile error:",
        error
      );

      alert(
        error.message ||
          "Unable to update profile. Please try again."
      );
    } finally {
      setSaving(false);
    }
  }

  // ==========================================
  // Cancel editing
  // ==========================================
  function handleCancelEdit() {
    if (user) {
      setProfile({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
      });
    }

    setIsEditing(false);
  }

  // ==========================================
  // Logout
  // ==========================================
  function confirmLogout() {
    localStorage.removeItem("loggedIn");
    localStorage.removeItem("user");

    setShowLogoutModal(false);

    navigate("/login");
  }

  // ==========================================
  // Loading screen
  // ==========================================
  if (loading) {
    return (
      <div className="profile-page">
        <div className="profile-loading">
          <h2>Loading Profile...</h2>
          <p>Please wait while we load your profile.</p>
        </div>
      </div>
    );
  }

  // ==========================================
  // Not logged in
  // ==========================================
  if (!user) {
    return (
      <div className="profile-page">
        <div className="profile-empty">
          <div className="profile-empty-icon">
            <User size={30} />
          </div>

          <h2>Please Login</h2>

          <p>
            Login to view and manage your profile.
          </p>

          <button
            type="button"
            onClick={() => navigate("/login")}
          >
            Login
          </button>
        </div>
      </div>
    );
  }

  // ==========================================
  // Member since year
  // ==========================================
  const memberSince = user.created_at
    ? new Date(user.created_at).getFullYear()
    : "2026";

  return (
    <div className="profile-page">

      {/* ======================================
          Header
      ======================================= */}
      <div className="profile-header">
        <span>MY ACCOUNT</span>

        <h1>My Profile</h1>

        <p>
          Manage your personal information and
          view your TravelHub activity.
        </p>
      </div>

      {/* ======================================
          Profile container
      ======================================= */}
      <div className="profile-container">

        {/* ====================================
            Profile Card
        ===================================== */}
        <div className="profile-card">

          <div className="profile-card-top">

            <div className="profile-avatar">
              <User size={34} />
            </div>

            <div className="profile-card-heading">
              <h2>{user.name || "Traveler"}</h2>

              <p>
                {user.email}
              </p>
            </div>

            {!isEditing && (
              <button
                type="button"
                className="profile-edit-button"
                onClick={() => setIsEditing(true)}
              >
                <Pencil size={16} />
                Edit Profile
              </button>
            )}
          </div>

          {/* ==================================
              Profile Information
          =================================== */}
          <div className="profile-information">

            {/* Name */}
            <div className="profile-field">

              <div className="profile-field-icon">
                <User size={18} />
              </div>

              <div className="profile-field-content">

                <span>Full Name</span>

                {isEditing ? (
                  <input
                    type="text"
                    name="name"
                    value={profile.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                  />
                ) : (
                  <strong>
                    {profile.name || "Not provided"}
                  </strong>
                )}

              </div>
            </div>

            {/* Email */}
            <div className="profile-field">

              <div className="profile-field-icon">
                <Mail size={18} />
              </div>

              <div className="profile-field-content">

                <span>Email Address</span>

                <strong>
                  {profile.email || "Not provided"}
                </strong>

              </div>
            </div>

            {/* Phone */}
            <div className="profile-field">

              <div className="profile-field-icon">
                <Phone size={18} />
              </div>

              <div className="profile-field-content">

                <span>Phone Number</span>

                {isEditing ? (
                  <input
                    type="tel"
                    name="phone"
                    value={profile.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                  />
                ) : (
                  <strong>
                    {profile.phone || "Not provided"}
                  </strong>
                )}

              </div>
            </div>

            {/* Member Since */}
            <div className="profile-field">

              <div className="profile-field-icon">
                <CalendarDays size={18} />
              </div>

              <div className="profile-field-content">

                <span>Member Since</span>

                <strong>
                  {memberSince}
                </strong>

              </div>
            </div>

          </div>

          {/* ==================================
              Edit Actions
          =================================== */}
          {isEditing && (
            <div className="profile-edit-actions">

              <button
                type="button"
                className="profile-cancel-button"
                onClick={handleCancelEdit}
                disabled={saving}
              >
                <X size={16} />
                Cancel
              </button>

              <button
                type="button"
                className="profile-save-button"
                onClick={handleSave}
                disabled={saving}
              >
                <Check size={16} />

                {saving
                  ? "Saving..."
                  : "Save Changes"}
              </button>

            </div>
          )}
        </div>

        {/* ====================================
            Activity Section
        ===================================== */}
        <div className="profile-activity">

          <h2>Your TravelHub Activity</h2>

          <div className="profile-stats">

            {/* Bookings */}
            <button
              type="button"
              className="profile-stat-card"
              onClick={() => navigate("/mybookings")}
            >
              <div className="profile-stat-icon">
                <Ticket size={22} />
              </div>

              <div>
                <strong>
                  {bookingCount}
                </strong>

                <span>
                  My Bookings
                </span>
              </div>
            </button>

            {/* Favorites */}
            <button
              type="button"
              className="profile-stat-card"
              onClick={() => navigate("/favorites")}
            >
              <div className="profile-stat-icon">
                <Heart size={22} />
              </div>

              <div>
                <strong>
                  {savedTripsCount}
                </strong>

                <span>
                  Saved Trips
                </span>
              </div>
            </button>

          </div>
        </div>

        {/* ====================================
            Account Actions
        ===================================== */}
        <div className="profile-account-section">

          <h2>Account Settings</h2>

          <div className="profile-account-actions">

            {/* Change Password */}
            <button
              type="button"
              onClick={() =>
                navigate("/forgot-password")
              }
            >
              <LockKeyhole size={18} />

              <span>
                <strong>
                  Change Password
                </strong>

                <small>
                  Update your account password
                </small>
              </span>
            </button>

            {/* Logout */}
            <button
              type="button"
              onClick={() =>
                setShowLogoutModal(true)
              }
            >
              <LogOut size={18} />

              <span>
                <strong>
                  Logout
                </strong>

                <small>
                  Sign out of your TravelHub account
                </small>
              </span>
            </button>

          </div>
        </div>

      </div>

      {/* ======================================
          Logout Confirmation Modal
      ======================================= */}
      {showLogoutModal && (
        <div className="logout-modal-overlay">

          <div className="logout-modal">

            <div className="logout-modal-icon">
              <LogOut size={24} />
            </div>

            <h2>
              Logout?
            </h2>

            <p>
              Are you sure you want to logout
              from your TravelHub account?
            </p>

            <div className="logout-modal-actions">

              <button
                type="button"
                onClick={() =>
                  setShowLogoutModal(false)
                }
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={confirmLogout}
              >
                Logout
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}

export default Profile;