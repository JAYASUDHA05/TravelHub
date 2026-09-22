import { useState } from "react";

import "./TrendingDestinations.css";

import destinations from "../../data/destinations";

import DestinationCard from "../DestinationCard/DestinationCard";
import SearchBar from "../SearchBar/SearchBar";

function TrendingDestinations({ favorites = [], onToggleFavorite = () => {} }) {
  const [search, setSearch] = useState("");

  const filteredDestinations = destinations.filter((destination) =>
    destination.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="trending-section">
      <h2>Trending Destinations</h2>

      <SearchBar search={search} setSearch={setSearch} />

      <div className="destination-container">
        {filteredDestinations.map((destination) => (
          <DestinationCard
            key={destination.id}
            destination={destination}
            onToggleFavorite={onToggleFavorite}
            isFavorite={favorites.some((item) => item.id === destination.id)}
          />
        ))}
      </div>
    </section>
  );
}

export default TrendingDestinations;