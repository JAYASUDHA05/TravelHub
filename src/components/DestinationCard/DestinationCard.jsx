import "./DestinationCard.css";
import { Heart, GitCompare } from "lucide-react";
import { useNavigate } from "react-router-dom";
import packages from "../../data/packages";

function DestinationCard({
  destination,
  onToggleFavorite,
  isFavorite,
}) {
  const navigate = useNavigate();

  function compareAgencies() {
    const destinationPackages = packages.filter(
      (item) => item.destination === destination.name
    );

    navigate("/compare-packages", {
      state: {
        destination: destination.name,
        packages: destinationPackages,
      },
    });
  }

  return (
    <article className="destination-card">
      <div className="destination-image-wrapper">
        <img
          src={destination.image}
          alt={destination.name}
          className="destination-image"
        />

        <button
          type="button"
          className={`destination-favorite ${isFavorite ? "saved" : ""}`}
          onClick={() => onToggleFavorite(destination)}
          aria-label={
            isFavorite
              ? `Remove ${destination.name} from favorites`
              : `Save ${destination.name} to favorites`
          }
        >
          <Heart size={18} fill={isFavorite ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="destination-content">
        <div className="destination-title-row">
          <div>
            <h2>{destination.name}</h2>
            <p>{destination.description}</p>
          </div>
          <span className="destination-rating">
            ⭐ {destination.rating}
          </span>
        </div>

        <div className="destination-details">
          <span>From {destination.price}</span>
          <span>Popular choice</span>
        </div>

        <button
          type="button"
          className="compare-destination-button"
          onClick={compareAgencies}
        >
          <GitCompare size={16} />
          Compare Agencies
        </button>
      </div>
    </article>
  );
}

export default DestinationCard;
