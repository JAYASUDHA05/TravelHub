import "./Destinations.css";
import { useState } from "react";
import { Search, X } from "lucide-react";
import DestinationCard from "../components/DestinationCard/DestinationCard";
import destinations from "../data/destinations";

function Destinations({ favorites = [], onToggleFavorite = () => {} }) {
  const [search, setSearch] = useState("");

  const filteredDestinations = destinations.filter((destination) =>
    destination.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <div className="destinations-page">
      <div className="destinations-header">
        <span>DESTINATIONS</span>
        <h1>Explore Beautiful Destinations</h1>
        <p>
          Discover popular places, compare available travel options,
          and save destinations you would like to visit.
        </p>
      </div>

      <div className="destinations-search">
        <Search size={18} />
        <input
          type="text"
          placeholder="Search destinations..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        {search && (
          <button
            type="button"
            onClick={() => setSearch("")}
            aria-label="Clear search"
          >
            <X size={16} />
          </button>
        )}
      </div>

      <div className="destinations-results">
        <h2>Popular Destinations</h2>
        <span>
          {filteredDestinations.length} destination
          {filteredDestinations.length !== 1 ? "s" : ""}
        </span>
      </div>

      {filteredDestinations.length > 0 ? (
        <div className="destination-grid">
          {filteredDestinations.map((destination) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
              onToggleFavorite={onToggleFavorite}
              isFavorite={favorites.some(
                (item) => item.id === destination.id
              )}
            />
          ))}
        </div>
      ) : (
        <div className="destination-empty">
          <h3>No destinations found</h3>
          <p>Try searching for another destination.</p>
          <button type="button" onClick={() => setSearch("")}>
            Clear Search
          </button>
        </div>
      )}
    </div>
  );
}

export default Destinations;
