import "./AgencyCard.css";
import { useNavigate } from "react-router-dom";

function AgencyCard({ agency }) {
  const navigate = useNavigate();

  function viewDetails() {
    navigate("/agency-details", {
      state: {
        agency: agency,
      },
    });
  }

  return (
    <div className="agency-card">

      <div className="agency-header">
        <h2>{agency.name}</h2>
        <span>⭐ {agency.rating}</span>
      </div>

      <p className="agency-city">
        📍 {agency.city}
      </p>

      <p className="agency-description">
        {agency.description}
      </p>

      <div className="agency-buttons">

        <button onClick={viewDetails}>
          View Details
        </button>

        <button
          onClick={() =>
            window.open(agency.website, "_blank")
          }
        >
          Visit Website
        </button>

      </div>

    </div>
  );
}

export default AgencyCard;