import "./PackageCard.css";
import {
  Clock3,
  Hotel,
  Utensils,
  BusFront,
  Star,
  ArrowRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

function PackageCard({ tourPackage }) {
  const navigate = useNavigate();

  function viewDetails() {
    navigate("/package-details", {
      state: {
        package: tourPackage,
      },
    });
  }

  return (
    <article className="package-card">
      <div className="package-card-header">
        <div>
          <span className="package-agency">{tourPackage.agency}</span>
          <h2>{tourPackage.title}</h2>
          <p className="package-destination">📍 {tourPackage.destination}</p>
        </div>

        <span className="package-rating">
          <Star size={13} fill="currentColor" />
          {tourPackage.rating}
        </span>
      </div>

      <div className="package-price">
        <span>Starting from</span>
        <strong>₹{tourPackage.price.toLocaleString()}</strong>
        <small>per person</small>
      </div>

      <div className="package-features">
        <div>
          <Clock3 size={16} />
          <span>{tourPackage.duration}</span>
        </div>
        <div>
          <Hotel size={16} />
          <span>{tourPackage.hotel}</span>
        </div>
        <div>
          <Utensils size={16} />
          <span>{tourPackage.meals}</span>
        </div>
        <div>
          <BusFront size={16} />
          <span>{tourPackage.transport}</span>
        </div>
      </div>

      <button type="button" className="package-view-button" onClick={viewDetails}>
        View Details
        <ArrowRight size={16} />
      </button>
    </article>
  );
}

export default PackageCard;
