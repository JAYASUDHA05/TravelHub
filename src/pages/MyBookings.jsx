import "./MyBookings.css";
import { useEffect, useState } from "react";
import {
  CalendarDays,
  MapPin,
  Users,
  Trash2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

function MyBookings() {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState(null);

  useEffect(() => {
    loadBookings();
  }, []);

  // ==========================================
  // Load bookings from MySQL
  // ==========================================
  async function loadBookings() {
    try {
      const userData = localStorage.getItem("user");

      if (!userData) {
        setLoading(false);
        return;
      }

      let user;

      try {
        user = JSON.parse(userData);
      } catch {
        localStorage.removeItem("user");
        localStorage.removeItem("loggedIn");
        setLoading(false);
        return;
      }

      if (!user?.id) {
        setLoading(false);
        return;
      }

      const response = await fetch(
        `http://localhost:5000/api/bookings/user/${user.id}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Unable to fetch bookings."
        );
      }

      setBookings(data.bookings || []);
    } catch (error) {
      console.error(
        "My Bookings error:",
        error
      );

      alert(
        error.message ||
          "Unable to load bookings. Please make sure the backend is running."
      );
    } finally {
      setLoading(false);
    }
  }

  // ==========================================
  // Cancel booking
  // ==========================================
  async function cancelBooking(id) {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmed) {
      return;
    }

    try {
      setCancellingId(id);

      const response = await fetch(
        `http://localhost:5000/api/bookings/${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Unable to cancel booking."
        );
      }

      // Remove the cancelled booking from the UI
      setBookings((currentBookings) =>
        currentBookings.filter(
          (booking) => booking.id !== id
        )
      );

      alert("Booking cancelled successfully!");
    } catch (error) {
      console.error(
        "Cancel booking error:",
        error
      );

      alert(
        error.message ||
          "Unable to cancel booking. Please try again."
      );
    } finally {
      setCancellingId(null);
    }
  }

  // ==========================================
  // Check login
  // ==========================================
  const userData = localStorage.getItem("user");

  if (!userData) {
    return (
      <div className="my-bookings">
        <div className="bookings-empty">
          <h2>Please Login</h2>

          <p>
            Login to view your bookings.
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
  // Page
  // ==========================================
  return (
    <div className="my-bookings">

      {/* ======================================
          Header
      ======================================= */}
      <div className="my-bookings-header">

        <span>TRAVEL PLANS</span>

        <h1>My Bookings</h1>

        <p>
          View and manage the trips you have
          booked through TravelHub.
        </p>

      </div>

      {/* ======================================
          Loading
      ======================================= */}
      {loading ? (
        <div className="bookings-empty">

          <h2>Loading bookings...</h2>

          <p>
            Please wait while we load your
            bookings.
          </p>

        </div>
      ) : bookings.length === 0 ? (

        /* ====================================
           Empty
        ===================================== */
        <div className="bookings-empty">

          <h2>No bookings found</h2>

          <p>
            Your confirmed trips will appear
            here.
          </p>

          <button
            type="button"
            onClick={() => navigate("/packages")}
          >
            Browse Packages
          </button>

        </div>
      ) : (

        /* ====================================
           Booking List
        ===================================== */
        <div className="bookings-list">

          {bookings.map((booking) => (

            <article
              className="booking-card"
              key={booking.id}
            >

              {/* ==============================
                  Main booking information
              =============================== */}
              <div className="booking-card-main">

                <div>

                  <span className="booking-status">
                    {booking.status || "Confirmed"}
                  </span>

                  <h2>
                    {booking.title ||
                      "Travel Package"}
                  </h2>

                  <p className="booking-agency">
                    {booking.agency ||
                      "Travel Agency"}
                  </p>

                </div>

                <strong className="booking-card-price">
                  ₹
                  {Number(
                    booking.total_amount
                  ).toLocaleString("en-IN")}
                </strong>

              </div>

              {/* ==============================
                  Booking details
              =============================== */}
              <div className="booking-card-details">

                {/* Travel date */}
                <div>

                  <CalendarDays size={16} />

                  <span>

                    <small>
                      Travel Date
                    </small>

                    {booking.travel_date
                      ? new Date(
                          `${booking.travel_date}T00:00:00`
                        ).toLocaleDateString(
                          "en-IN"
                        )
                      : "Not available"}

                  </span>

                </div>

                {/* Travelers */}
                <div>

                  <Users size={16} />

                  <span>

                    <small>
                      Travelers
                    </small>

                    {booking.travelers}

                  </span>

                </div>

                {/* Destination */}
                <div>

                  <MapPin size={16} />

                  <span>

                    <small>
                      Destination
                    </small>

                    {booking.destination ||
                      "Not available"}

                  </span>

                </div>

              </div>

              {/* ==============================
                  Footer
              =============================== */}
              <div className="booking-card-footer">

                <span>
                  Booking #
                  {booking.id}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    cancelBooking(booking.id)
                  }
                  disabled={
                    cancellingId === booking.id
                  }
                >
                  <Trash2 size={15} />

                  {cancellingId === booking.id
                    ? "Cancelling..."
                    : "Cancel Booking"}
                </button>

              </div>

            </article>

          ))}

        </div>

      )}

    </div>
  );
}

export default MyBookings;