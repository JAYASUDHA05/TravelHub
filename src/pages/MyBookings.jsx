import "./MyBookings.css";
import { useEffect, useState } from "react";
import { CalendarDays, MapPin, Users, Trash2 } from "lucide-react";

function getBookings() {
  try {
    return JSON.parse(localStorage.getItem("bookings")) || [];
  } catch {
    return [];
  }
}

function MyBookings() {
  const [bookings, setBookings] = useState(getBookings);

  useEffect(() => {
    setBookings(getBookings());
  }, []);

  function deleteBooking(id, index) {
    const shouldDelete = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!shouldDelete) return;

    const updatedBookings = id
      ? bookings.filter((booking) => booking.id !== id)
      : bookings.filter((_, bookingIndex) => bookingIndex !== index);

    setBookings(updatedBookings);
    localStorage.setItem("bookings", JSON.stringify(updatedBookings));
  }

  return (
    <div className="my-bookings">
      <div className="my-bookings-header">
        <span>TRAVEL PLANS</span>
        <h1>My Bookings</h1>
        <p>View and manage the trips you have saved through TravelHub.</p>
      </div>

      {bookings.length === 0 ? (
        <div className="bookings-empty">
          <h2>No bookings found</h2>
          <p>Your confirmed trips will appear here.</p>
        </div>
      ) : (
        <div className="bookings-list">
          {bookings.map((booking, index) => {
            const tourPackage = booking.package;

            return (
              <article className="booking-card" key={booking.id || index}>
                <div className="booking-card-main">
                  <div>
                    <span className="booking-status">CONFIRMED</span>
                    <h2>{tourPackage?.title || "Travel Package"}</h2>
                    <p className="booking-agency">
                      {tourPackage?.agency || "Travel Agency"}
                    </p>
                  </div>

                  <strong className="booking-card-price">
                    ₹{tourPackage?.price?.toLocaleString?.() || tourPackage?.price || "-"}
                  </strong>
                </div>

                <div className="booking-card-details">
                  <div>
                    <CalendarDays size={16} />
                    <span>
                      <small>Travel Date</small>
                      {booking.date}
                    </span>
                  </div>

                  <div>
                    <Users size={16} />
                    <span>
                      <small>Travelers</small>
                      {booking.travelers}
                    </span>
                  </div>

                  <div>
                    <MapPin size={16} />
                    <span>
                      <small>Destination</small>
                      {tourPackage?.destination || "-"}
                    </span>
                  </div>
                </div>

                <div className="booking-card-footer">
                  <span>
                    Booked by {booking.name} · {booking.email}
                  </span>

                  <button
                    type="button"
                    onClick={() => deleteBooking(booking.id, index)}
                  >
                    <Trash2 size={15} />
                    Cancel Booking
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default MyBookings;
