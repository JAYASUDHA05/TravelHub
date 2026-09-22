import "./Packages.css";
import { useState } from "react";
import { Search, X } from "lucide-react";
import packages from "../data/packages";
import PackageCard from "../components/PackageCard/PackageCard";

function Packages() {
  const [search, setSearch] = useState("");

  const filteredPackages = packages.filter((tourPackage) => {
    const searchText = search.trim().toLowerCase();

    return (
      tourPackage.title.toLowerCase().includes(searchText) ||
      tourPackage.destination.toLowerCase().includes(searchText) ||
      tourPackage.agency.toLowerCase().includes(searchText)
    );
  });

  return (
    <div className="packages-page">
      <div className="packages-header">
        <span>TRAVEL PACKAGES</span>
        <h1>Explore Your Next Trip</h1>
        <p>
          Discover travel packages from different agencies and compare
          the details before planning your journey.
        </p>
      </div>

      <div className="package-search">
        <Search size={17} className="search-icon" />
        <input
          type="text"
          placeholder="Search packages, destinations or agencies..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        {search && (
          <button
            type="button"
            className="clear-search"
            onClick={() => setSearch("")}
            aria-label="Clear search"
          >
            <X size={15} />
          </button>
        )}
      </div>

      <div className="packages-results-header">
        <h2>Available Packages</h2>
        <span>
          {filteredPackages.length} package
          {filteredPackages.length !== 1 ? "s" : ""}
        </span>
      </div>

      {filteredPackages.length === 0 ? (
        <div className="no-packages">
          <h3>No packages found</h3>
          <p>Try searching for another package, destination or agency.</p>
          <button type="button" onClick={() => setSearch("")}>
            Clear Search
          </button>
        </div>
      ) : (
        <div className="packages-grid">
          {filteredPackages.map((tourPackage) => (
            <PackageCard key={tourPackage.id} tourPackage={tourPackage} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Packages;
