import "./PackageDetails.css";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Check,
  MapPin,
  Star,
  Utensils,
  X,
} from "lucide-react";

function parseJsonArray(value) {
  if (Array.isArray(value)) {
    return value;
  }

  if (!value) {
    return [];
  }

  try {
    const parsed = JSON.parse(value);

    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("JSON parsing error:", error);

    return [];
  }
}

function preparePackage(packageData) {
  return {
    ...packageData,
    price: Number(packageData.price),
    rating: Number(packageData.rating),
    itinerary: parseJsonArray(packageData.itinerary),
    inclusions: parseJsonArray(packageData.inclusions),
    exclusions: parseJsonArray(packageData.exclusions),
  };
}

function splitPickupDrop(value = "") {
  if (!value) {
    return {
      pickup: "Not specified",
      drop: "Not specified",
    };
  }

  const separators = [
    " → ",
    "->",
    " - ",
    "/",
  ];

  for (const separator of separators) {
    if (value.includes(separator)) {
      const parts = value.split(separator);

      return {
        pickup: parts[0]?.trim() || "Not specified",
        drop: parts.slice(1).join(separator).trim() || "Not specified",
      };
    }
  }

  return {
    pickup: value,
    drop: value,
  };
}

function PackageDetails() {
  const location = useLocation();
  const navigate = useNavigate();

  const statePackage = location.state?.package;

  const [selectedPackage, setSelectedPackage] = useState(
    statePackage ? preparePackage(statePackage) : null
  );

  const [loading, setLoading] = useState(!statePackage);

  useEffect(() => {
    async function fetchPackage() {
      if (statePackage?.id) {
        return;
      }

      const packageId = location.state?.packageId;

      if (!packageId) {
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(
          `http://localhost:5000/api/packages/${packageId}`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Failed to fetch package."
          );
        }

        setSelectedPackage(
          preparePackage(data.package)
        );
      } catch (error) {
        console.error(
          "Package details fetch error:",
          error
        );
      } finally {
        setLoading(false);
      }
    }

    fetchPackage();
  }, [statePackage, location.state]);

  if (loading) {
    return (
      <div className="package-not-found">
        <h2>Loading package...</h2>
        <p>
          Please wait while we load the package details.
        </p>
      </div>
    );
  }

  if (!selectedPackage) {
    return (
      <div className="package-not-found">
        <h2>Package not found</h2>

        <p>
          Select a package from the Packages page to view
          its details.
        </p>

        <button
          type="button"
          onClick={() => navigate("/packages")}
        >
          Back to Packages
        </button>
      </div>
    );
  }

  const { pickup, drop } = splitPickupDrop(
    selectedPackage.pickup_drop
  );

  function handleBooking() {
    navigate("/booking", {
      state: {
        package: selectedPackage,
      },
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
            Organized by{" "}
            <strong>{selectedPackage.agency}</strong>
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

          <p>
            ₹{selectedPackage.price.toLocaleString()}
          </p>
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
              {pickup}
            </span>
          </div>

          <div>
            <MapPin size={17} />

            <span>
              <small>Drop</small>
              {drop}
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
          {selectedPackage.itinerary?.map(
            (day, index) => (
              <div
                className="itinerary-item"
                key={index}
              >
                <span>{index + 1}</span>

                <p>
                  {String(day).replace(
                    /^Day \d+ - /,
                    ""
                  )}
                </p>
              </div>
            )
          )}
        </div>
      </section>

      <section className="package-section">
        <div className="inclusion-grid">
          <div>
            <h2>What's Included</h2>

            <ul>
              {selectedPackage.inclusions?.map(
                (item, index) => (
                  <li key={index}>
                    <Check size={15} />
                    {item}
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h2>What's Not Included</h2>

            <ul>
              {selectedPackage.exclusions?.map(
                (item, index) => (
                  <li key={index}>
                    <X size={15} />
                    {item}
                  </li>
                )
              )}
            </ul>
          </div>
        </div>
      </section>

      <section className="package-booking">
        <div>
          <span>Starting from</span>

          <h2>
            ₹{selectedPackage.price.toLocaleString()}
          </h2>

          <small>per person</small>
        </div>

        <button
          type="button"
          onClick={handleBooking}
        >
          Book This Package
        </button>
      </section>
    </div>
  );
}

export default PackageDetails;