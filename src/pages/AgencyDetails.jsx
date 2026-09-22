import "./AgencyDetails.css";
import { useLocation, useNavigate } from "react-router-dom";
import packages from "../data/packages";

function AgencyDetails() {
  const location = useLocation();
  const navigate = useNavigate();

  const agency = location.state?.agency;

  if (!agency) {
    return (
      <div className="agency-details-page">
        <div className="agency-not-found">
          <h2>Agency details not found</h2>

          <p>
            Please go back to the Agencies page
            and select an agency.
          </p>

          <button
            onClick={() => navigate("/agencies")}
          >
            Back to Agencies
          </button>
        </div>
      </div>
    );
  }

  const agencyPackages = packages.filter(
    (item) => item.agency === agency.name
  );

  function bookPackage(packageItem) {
    navigate("/booking", {
      state: {
        package: packageItem,
      },
    });
  }

  return (
    <div className="agency-details-page">

      {/* =========================
          HERO SECTION
      ========================= */}

      <section className="agency-details-hero">

        <button
          className="back-agencies-btn"
          onClick={() => navigate("/agencies")}
        >
          ← Back to Agencies
        </button>

        <div className="agency-hero-content">

          <div className="agency-logo-placeholder">
            {agency.name
              .charAt(0)
              .toUpperCase()}
          </div>

          <div className="agency-hero-info">

            <h1>
              {agency.name}
            </h1>

            <p className="agency-city">
              📍 {agency.city}
            </p>

            <div className="agency-hero-rating">
              ⭐ {agency.rating}
              <span>
                Highly Rated
              </span>
            </div>

          </div>

        </div>

      </section>


      {/* =========================
          ABOUT AGENCY
      ========================= */}

      <section className="agency-about-section">

        <div className="agency-about">

          <h2>
            About {agency.name}
          </h2>

          <p>
            {agency.description}
          </p>

        </div>


        {/* Quick Information */}

        <div className="agency-quick-info">

          <div>
            <span>⭐</span>
            <strong>
              {agency.rating}
            </strong>
            <small>
              Rating
            </small>
          </div>

          <div>
            <span>📦</span>
            <strong>
              {agencyPackages.length}
            </strong>
            <small>
              Packages
            </small>
          </div>

          <div>
            <span>📍</span>
            <strong>
              Tamil Nadu
            </strong>
            <small>
              Location
            </small>
          </div>

        </div>

      </section>


      {/* =========================
          SERVICES
      ========================= */}

      <section className="agency-services">

        <h2>
          Services Offered
        </h2>

        <div className="services-grid">

          {agency.services?.map(
            (service, index) => (

              <div
                className="service-item"
                key={index}
              >

                <span>
                  ✓
                </span>

                <p>
                  {service}
                </p>

              </div>

            )
          )}

        </div>

      </section>


      {/* =========================
          PACKAGES
      ========================= */}

      <section className="agency-packages">

        <div className="packages-heading">

          <div>
            <h2>
              Packages by {agency.name}
            </h2>

            <p>
              Explore available packages
              and choose the one that
              suits your trip.
            </p>
          </div>

          <span>
            {agencyPackages.length} Packages
          </span>

        </div>


        <div className="agency-package-grid">

          {agencyPackages.length === 0 ? (

            <div className="no-packages">
              <h3>
                No packages available
              </h3>

              <p>
                Packages for this agency
                will be available soon.
              </p>
            </div>

          ) : (

            agencyPackages.map(
              (packageItem) => (

                <div
                  className="agency-package-card"
                  key={packageItem.id}
                >

                  {/* Package Header */}

                  <div className="package-card-top">

                    <div>

                      <h3>
                        {packageItem.title}
                      </h3>

                      <p>
                        📍 {packageItem.destination}
                      </p>

                    </div>

                    <div className="package-rating">
                      ⭐ {packageItem.rating}
                    </div>

                  </div>


                  {/* Package Price */}

                  <div className="package-price-section">

                    <span>
                      Starting from
                    </span>

                    <strong>
                      ₹{packageItem.price}
                    </strong>

                    <small>
                      per person
                    </small>

                  </div>


                  {/* Package Details */}

                  <div className="package-details-list">

                    <div>
                      <span>⏳</span>

                      <div>
                        <small>
                          Duration
                        </small>

                        <strong>
                          {packageItem.duration}
                        </strong>
                      </div>

                    </div>


                    <div>
                      <span>🏨</span>

                      <div>
                        <small>
                          Hotel
                        </small>

                        <strong>
                          {packageItem.hotel}
                        </strong>
                      </div>

                    </div>


                    <div>
                      <span>🍽️</span>

                      <div>
                        <small>
                          Meals
                        </small>

                        <strong>
                          {packageItem.meals}
                        </strong>
                      </div>

                    </div>


                    <div>
                      <span>🚌</span>

                      <div>
                        <small>
                          Transport
                        </small>

                        <strong>
                          {packageItem.transport}
                        </strong>
                      </div>

                    </div>

                  </div>


                  {/* Inclusions */}

                  <div className="package-inclusions">

                    <h4>
                      Package Includes
                    </h4>

                    <ul>

                      {packageItem.inclusions
                        ?.slice(0, 4)
                        .map(
                          (item, index) => (
                            <li key={index}>
                              ✓ {item}
                            </li>
                          )
                        )}

                    </ul>

                  </div>


                  {/* Actions */}

                  <div className="package-card-actions">

                    <button
                      className="view-itinerary-btn"
                      onClick={() =>
                        alert(
                          packageItem.itinerary?.join(
                            "\n"
                          )
                        )
                      }
                    >
                      View Itinerary
                    </button>

                    <button
                      className="book-package-btn"
                      onClick={() =>
                        bookPackage(packageItem)
                      }
                    >
                      Book Now
                    </button>

                  </div>

                </div>

              )
            )

          )}

        </div>

      </section>


      {/* =========================
          WHY CHOOSE
      ========================= */}

      <section className="why-agency-section">

        <h2>
          Why Choose {agency.name}?
        </h2>

        <div className="why-agency-grid">

          <div>
            <span>⭐</span>
            <h3>
              Highly Rated
            </h3>
            <p>
              Trusted by travelers based
              on customer ratings.
            </p>
          </div>

          <div>
            <span>🧳</span>
            <h3>
              Multiple Packages
            </h3>
            <p>
              Choose from different
              travel options.
            </p>
          </div>

          <div>
            <span>💬</span>
            <h3>
              Customer Support
            </h3>
            <p>
              Assistance available for
              your travel needs.
            </p>
          </div>

          <div>
            <span>🗺️</span>
            <h3>
              Tamil Nadu Tours
            </h3>
            <p>
              Explore popular destinations
              across Tamil Nadu.
            </p>
          </div>

        </div>

      </section>


      {/* =========================
          CONTACT
      ========================= */}

      <section className="agency-contact">

        <h2>
          Need Help Choosing a Package?
        </h2>

        <p>
          Compare this agency with other
          travel agencies before making
          your decision.
        </p>

        <button
          onClick={() =>
            navigate("/agencies", {
              state: {
                destination: agencyPackages[0]?.destination || "Goa",
                selectedAgency: agency.name,
              },
            })
          }
        >
          Compare Agencies
        </button>

      </section>

    </div>
  );
}

export default AgencyDetails;