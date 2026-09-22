import "./Booking.css";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { CalendarDays, CheckCircle2, MapPin, Users } from "lucide-react";

function Booking() {
  const location = useLocation();
  const navigate = useNavigate();
  const selectedPackage = location.state?.package;

  const [booking, setBooking] = useState({
    name: "",
    email: "",
    phone: "",
    travelers: 1,
    date: "",
  });

  function handleChange(event) {
    setBooking((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (
      !booking.name.trim() ||
      !booking.email.trim() ||
      !booking.phone.trim() ||
      !booking.date
    ) {
      alert("Please fill all the required fields.");
      return;
    }

    if (Number(booking.travelers) < 1) {
      alert("Number of travelers must be at least 1.");
      return;
    }

    const newBooking = {
      id: Date.now(),
      package: selectedPackage,
      ...booking,
      travelers: Number(booking.travelers),
      createdAt: new Date().toISOString(),
    };

    let existingBookings = [];
    try {
      existingBookings = JSON.parse(localStorage.getItem("bookings")) || [];
    } catch {
      existingBookings = [];
    }

    localStorage.setItem(
      "bookings",
      JSON.stringify([...existingBookings, newBooking])
    );

    alert("Booking saved successfully!");
    navigate("/mybookings");
  }

  if (!selectedPackage) {
    return (
      <div className="booking-page">
        <div className="booking-empty">
          <h1>Book Your Tour</h1>
          <p>Select a package from the Packages page before booking.</p>
          <button type="button" onClick={() => navigate("/packages")}>
            Browse Packages
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-page">
      <div className="booking-header">
        <span>BOOK YOUR TRIP</span>
        <h1>Complete Your Booking</h1>
        <p>Enter your details and preferred travel date.</p>
      </div>

      <div className="booking-container">
        <div className="selected-package">
          <div className="booking-package-label">SELECTED PACKAGE</div>
          <h2>{selectedPackage.title}</h2>
          <p className="booking-agency">{selectedPackage.agency}</p>

          <div className="booking-summary-row">
            <MapPin size={16} />
            <span>{selectedPackage.destination}</span>
          </div>

          <div className="booking-summary-row">
            <CalendarDays size={16} />
            <span>{selectedPackage.duration}</span>
          </div>

          <div className="booking-summary-row">
            <Users size={16} />
            <span>{selectedPackage.transport}</span>
          </div>

          <div className="booking-price">
            <span>Package price</span>
            <strong>₹{selectedPackage.price.toLocaleString()}</strong>
          </div>

          <div className="booking-note">
            <CheckCircle2 size={17} />
            <span>Your booking is saved locally in this demo project.</span>
          </div>
        </div>

        <div className="booking-form">
          <h2>Traveler Details</h2>

          <form onSubmit={handleSubmit}>
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={booking.name}
              onChange={handleChange}
            />

            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={booking.email}
              onChange={handleChange}
            />

            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter your phone number"
              value={booking.phone}
              onChange={handleChange}
            />

            <label>Number of Travelers</label>
            <input
              type="number"
              name="travelers"
              min="1"
              value={booking.travelers}
              onChange={handleChange}
            />

            <label>Travel Date</label>
            <input
              type="date"
              name="date"
              min={new Date().toISOString().split("T")[0]}
              value={booking.date}
              onChange={handleChange}
            />

            <button type="submit">Confirm Booking</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Booking;
