import "./PackageDetails.css";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Check,
  MapPin,
  Star,
  Utensils,
  X,
} from "lucide-react";

function PackageDetails() {
  const location = useLocation();
  const navigate = useNavigate();
  const selectedPackage = location.state?.package;

  if (!selectedPackage) {
    return (
      <div className="package-not-found">
        <h2>Package not found</h2>
        <p>Select a package from the Packages page to view its details.</p>
        <button type="button" onClick={() => navigate("/packages")}>
          Back to Packages
        </button>
      </div>
    );
  }

  function handleBooking() {
    navigate("/booking", {
      state: { package: selectedPackage },
    });
  }

  return (
    <div className="package-details-page">
      <button
        type="button"
        className="package-back-button"
        onClick={() => navigate("/packages")}
      >
        <ArrowLeft size={16} />
        Back to Packages
      </button>

      <section className="package-header">
        <div>
          <span className="package-destination">
            <MapPin size={14} />
            {selectedPackage.destination}
          </span>

          <h1>{selectedPackage.title}</h1>

          <p className="package-agency">
            Organized by <strong>{selectedPackage.agency}</strong>
          </p>
        </div>

        <div className="package-rating">
          <Star size={15} fill="currentColor" />
          {selectedPackage.rating}
        </div>
      </section>

      <section className="package-info-grid">
        <div>
          <strong>Price</strong>
          <p>₹{selectedPackage.price.toLocaleString()}</p>
        </div>

        <div>
          <strong>Duration</strong>
          <p>{selectedPackage.duration}</p>
        </div>

        <div>
          <strong>Hotel</strong>
          <p>{selectedPackage.hotel}</p>
        </div>

        <div>
          <strong>Transport</strong>
          <p>{selectedPackage.transport}</p>
        </div>
      </section>

      <section className="package-section">
        <h2>Travel Information</h2>

        <div className="travel-info">
          <div>
            <MapPin size={17} />
            <span>
              <small>Pickup</small>
              {selectedPackage.pickup}
            </span>
          </div>

          <div>
            <MapPin size={17} />
            <span>
              <small>Drop</small>
              {selectedPackage.drop}
            </span>
          </div>

          <div>
            <Utensils size={17} />
            <span>
              <small>Meals</small>
              {selectedPackage.meals}
            </span>
          </div>
        </div>
      </section>

      <section className="package-section">
        <h2>Day-by-Day Itinerary</h2>

        <div className="itinerary">
          {selectedPackage.itinerary?.map((day, index) => (
            <div className="itinerary-item" key={index}>
              <span>{index + 1}</span>
              <p>{day.replace(/^Day \d+ - /, "")}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="package-section">
        <div className="inclusion-grid">
          <div>
            <h2>What's Included</h2>
            <ul>
              {selectedPackage.inclusions?.map((item, index) => (
                <li key={index}>
                  <Check size={15} />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2>What's Not Included</h2>
            <ul>
              {selectedPackage.exclusions?.map((item, index) => (
                <li key={index}>
                  <X size={15} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="package-booking">
        <div>
          <span>Starting from</span>
          <h2>₹{selectedPackage.price.toLocaleString()}</h2>
          <small>per person</small>
        </div>

        <button type="button" onClick={handleBooking}>
          Book This Package
        </button>
      </section>
    </div>
  );
}

export default PackageDetails;
