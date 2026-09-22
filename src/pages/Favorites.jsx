import "./Favorites.css";
import { Heart } from "lucide-react";
import DestinationCard from "../components/DestinationCard/DestinationCard";

function Favorites({ favorites = [], onToggleFavorite = () => {} }) {
  return (
    <div className="favorites-page">
      <div className="favorites-header">
        <span>SAVED TRIPS</span>
        <h1>My Favorite Destinations</h1>
        <p>Keep the destinations you are interested in and compare them later.</p>
      </div>

      {favorites.length === 0 ? (
        <div className="favorites-empty">
          <div className="favorites-empty-icon">
            <Heart size={28} />
          </div>
          <h2>No saved destinations yet</h2>
          <p>Visit Destinations and tap the heart icon to save a trip.</p>
        </div>
      ) : (
        <div className="favorites-grid">
          {favorites.map((destination) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
              onToggleFavorite={onToggleFavorite}
              isFavorite
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;
