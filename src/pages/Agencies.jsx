import "./Agencies.css";
import { useEffect, useMemo, useState } from "react";
import { GitCompare, MapPin, Star, Check } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import agenciesData from "../data/agencies";

function Agencies() {
  const navigate = useNavigate();
  const location = useLocation();

  const comparisonDestinations = [
    "Goa",
    "Kerala",
    "Manali",
    "Kanyakumari",
    "Dandeli",
    "Ooty",
  ];

  const requestedDestination = location.state?.destination;
  const requestedAgency = location.state?.selectedAgency;

  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);

  const [destination, setDestination] = useState(
    comparisonDestinations.includes(requestedDestination)
      ? requestedDestination
      : "Goa"
  );

  const [selectedAgencies, setSelectedAgencies] = useState(
    requestedAgency ? [requestedAgency] : []
  );

  // Fetch packages from MySQL through the backend API
  useEffect(() => {
    async function fetchPackages() {
      try {
        const response = await fetch(
          "http://localhost:5000/api/packages"
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Failed to fetch packages."
          );
        }

        setPackages(data.packages);
      } catch (error) {
        console.error("Package fetch error:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchPackages();
  }, []);

  // Keep destination/agency selection when coming from another page
  useEffect(() => {
    if (
      requestedDestination &&
      comparisonDestinations.includes(requestedDestination)
    ) {
      setDestination(requestedDestination);
    }

    if (requestedAgency) {
      setSelectedAgencies([requestedAgency]);
    }
  }, [requestedDestination, requestedAgency]);

  const availableDestinations = comparisonDestinations.filter((item) =>
    packages.some((pkg) => pkg.destination === item)
  );

  const destinationPackages = useMemo(
    () =>
      packages.filter(
        (item) => item.destination === destination
      ),
    [packages, destination]
  );

  const agencyPackages = useMemo(
    () =>
      [
        ...new Map(
          destinationPackages.map((item) => [
            item.agency,
            item,
          ])
        ).values(),
      ],
    [destinationPackages]
  );

  function toggleCompare(agencyName) {
    setSelectedAgencies((current) => {
      if (current.includes(agencyName)) {
        return current.filter((name) => name !== agencyName);
      }

      if (current.length >= 3) {
        return current;
      }

      return [...current, agencyName];
    });
  }

  function handleDestinationChange(event) {
    setDestination(event.target.value);
    setSelectedAgencies([]);
  }

  function openComparison() {
    const selectedPackages = destinationPackages.filter((item) =>
      selectedAgencies.includes(item.agency)
    );

    navigate("/compare-packages", {
      state: {
        destination,
        packages: selectedPackages,
      },
    });
  }

  function viewDetails(packageItem) {
    const agency = agenciesData.find(
      (item) => item.name === packageItem.agency
    );

    navigate("/agency-details", {
      state: {
        agency: agency || {
          name: packageItem.agency,
          city: packageItem.pickup_drop || "Chennai, Tamil Nadu",
          rating: packageItem.rating,
          description:
            "Travel agency offering curated travel packages.",
          services: [
            "Tour Packages",
            "Hotel Booking",
            "Transportation",
            "Sightseeing",
          ],
          support: "Customer Support",
          website: "#",
        },
      },
    });
  }

  return (
    <div className="agencies-page">
      <div className="agencies-header">
        <span>TRAVEL AGENCIES</span>

        <h1>Compare Travel Agencies</h1>

        <p>
          Select a destination, choose up to three agencies, and compare their
          packages across price, rating, stay, meals and transport.
        </p>
      </div>

      <div className="destination-filter">
        <label htmlFor="agency-destination">
          Select Destination
        </label>

        <select
          id="agency-destination"
          value={destination}
          onChange={handleDestinationChange}
          disabled={loading}
        >
          {availableDestinations.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="agency-empty">
          <h3>Loading travel packages...</h3>

          <p>
            Please wait while we load packages from TravelHub.
          </p>
        </div>
      ) : agencyPackages.length > 0 ? (
        <>
          <div className="agency-grid">
            {agencyPackages.map((packageItem) => {
              const isSelected = selectedAgencies.includes(
                packageItem.agency
              );

              return (
                <article
                  className={`agency-card ${
                    isSelected ? "selected-agency" : ""
                  }`}
                  key={packageItem.id}
                >
                  <div className="agency-card-top">
                    <div>
                      <h2>{packageItem.agency}</h2>

                      <p className="agency-location">
                        <MapPin size={13} />

                        {packageItem.pickup_drop ||
                          "India"}
                      </p>
                    </div>

                    <div className="agency-rating">
                      <Star
                        size={13}
                        fill="currentColor"
                      />

                      {packageItem.rating}
                    </div>
                  </div>

                  <div className="agency-package-info">
                    <span className="package-label">
                      PACKAGE
                    </span>

                    <h3>{packageItem.title}</h3>

                    <p>⏳ {packageItem.duration}</p>

                    <p>🏨 {packageItem.hotel}</p>

                    <p>🚌 {packageItem.transport}</p>

                    <div className="agency-price">
                      ₹{Number(packageItem.price).toLocaleString()}
                      <small> / person</small>
                    </div>
                  </div>

                  <div className="agency-actions">
                    <button
                      className="details-btn"
                      onClick={() =>
                        viewDetails(packageItem)
                      }
                    >
                      View Details
                    </button>

                    <button
                      className={`compare-btn ${
                        isSelected ? "active" : ""
                      }`}
                      onClick={() =>
                        toggleCompare(packageItem.agency)
                      }
                    >
                      {isSelected ? (
                        <>
                          <Check size={15} />
                          Selected
                        </>
                      ) : (
                        <>
                          <GitCompare size={15} />
                          Compare
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="compare-action">
            <div>
              <strong>
                {selectedAgencies.length} of 3 agencies selected
              </strong>

              <span>
                Select at least 2 agencies for a meaningful
                comparison.
              </span>
            </div>

            <button
              className="open-comparison-btn"
              disabled={selectedAgencies.length < 2}
              onClick={openComparison}
            >
              Compare Selected →
            </button>
          </div>
        </>
      ) : (
        <div className="agency-empty">
          <h3>No packages available</h3>

          <p>
            There are currently no comparison packages for
            this destination.
          </p>
        </div>
      )}
    </div>
  );
}

export default Agencies;