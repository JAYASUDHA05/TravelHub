import "./DestinationCard.css";
import { Heart, GitCompare } from "lucide-react";
import { useNavigate } from "react-router-dom";
import packages from "../../data/packages";

import goaImage from "../../assets/images/goa.jpg";
import keralaImage from "../../assets/images/kerala.jpg";
import ootyImage from "../../assets/images/ooty.jpg";
import manaliImage from "../../assets/images/manali.jpg";
import kanyakumariImage from "../../assets/images/kanyakumari.jpg";
import dandeliImage from "../../assets/images/dandeli.jpg";
import kodaikanalImage from "../../assets/images/kodaikanal.jpg";
import pondicherryImage from "../../assets/images/pondicherry.jpg";
import maduraiImage from "../../assets/images/madurai.jpg";
import rameswaramImage from "../../assets/images/rameswaram.jpg";

const destinationImages = {
  "goa.jpg": goaImage,
  "kerala.jpg": keralaImage,
  "ooty.jpg": ootyImage,
  "manali.jpg": manaliImage,
  "kanyakumari.jpg": kanyakumariImage,
  "dandeli.jpg": dandeliImage,
  "kodaikanal.jpg": kodaikanalImage,
  "pondicherry.jpg": pondicherryImage,
  "madurai.jpg": maduraiImage,
  "rameswaram.jpg": rameswaramImage,
};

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

  const image =
    destinationImages[destination.image] || destination.image;

  return (
    <article className="destination-card">
      <div className="destination-image-wrapper">
        <img
          src={image}
          alt={destination.name}
          className="destination-image"
        />

        <button
          type="button"
          className={`destination-favorite ${
            isFavorite ? "saved" : ""
          }`}
          onClick={() => onToggleFavorite(destination)}
          aria-label={
            isFavorite
              ? `Remove ${destination.name} from favorites`
              : `Save ${destination.name} to favorites`
          }
        >
          <Heart
            size={18}
            fill={isFavorite ? "currentColor" : "none"}
          />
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
          <span>From ₹{Number(destination.price).toLocaleString()}</span>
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