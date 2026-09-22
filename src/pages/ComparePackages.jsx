import "./ComparePackages.css";
import { useMemo, useState } from "react";
import { Check, Crown, Star, ArrowLeft, GitCompare } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import packagesData from "../data/packages";

const comparisonDestinations = ["Goa", "Kerala", "Manali", "Kanyakumari", "Dandeli", "Ooty"];

function hotelScore(hotel = "") {
  const match = hotel.match(/(\d)\s*Star/i);
  return match ? Number(match[1]) : 3;
}

function mealsScore(meals = "") {
  const value = meals.toLowerCase();
  if (value.includes("dinner")) return 100;
  if (value.includes("breakfast")) return 65;
  return 50;
}

function transportScore(transport = "") {
  const value = transport.toLowerCase();
  if (value.includes("car") || value.includes("tempo")) return 100;
  if (value.includes("bus")) return 75;
  return 70;
}

function calculateOverallScore(item, allItems) {
  const minPrice = Math.min(...allItems.map((pkg) => pkg.price));
  const maxInclusions = Math.max(...allItems.map((pkg) => pkg.inclusions?.length || 0), 1);

  const rating = (item.rating / 5) * 100;
  const price = (minPrice / item.price) * 100;
  const hotel = (hotelScore(item.hotel) / 5) * 100;
  const meals = mealsScore(item.meals);
  const transport = transportScore(item.transport);
  const inclusions = ((item.inclusions?.length || 0) / maxInclusions) * 100;

  return Number(
    (rating * 0.30 + price * 0.25 + hotel * 0.15 + meals * 0.10 + transport * 0.10 + inclusions * 0.10).toFixed(1)
  );
}

function ComparePackages() {
  const location = useLocation();
  const navigate = useNavigate();

  const initialDestination = comparisonDestinations.includes(location.state?.destination)
    ? location.state.destination
    : "Kerala";

  const [destination, setDestination] = useState(initialDestination);
  const [selectedIds, setSelectedIds] = useState(
    location.state?.packages?.length
      ? location.state.packages.map((item) => item.id)
      : []
  );

  const destinationPackages = useMemo(
    () => packagesData.filter((item) => item.destination === destination),
    [destination]
  );

  const displayedPackages = useMemo(() => {
    if (destination === initialDestination && selectedIds.length > 0) {
      const selected = destinationPackages.filter((item) => selectedIds.includes(item.id));
      if (selected.length >= 2) return selected;
    }
    return destinationPackages.slice(0, 3);
  }, [destinationPackages, destination, initialDestination, selectedIds]);

  const scoredPackages = useMemo(
    () => displayedPackages.map((item) => ({ ...item, overallScore: calculateOverallScore(item, displayedPackages) })),
    [displayedPackages]
  );

  const bestPackage = scoredPackages.reduce(
    (best, item) => (!best || item.overallScore > best.overallScore ? item : best),
    null
  );

  function handleDestinationChange(event) {
    const nextDestination = event.target.value;
    setDestination(nextDestination);
    setSelectedIds([]);
  }

  return (
    <div className="compare-page">
      <div className="compare-topbar">
        <button type="button" className="compare-back" onClick={() => navigate("/agencies")}>
          <ArrowLeft size={16} /> Back to Agencies
        </button>
        <span className="compare-label"><GitCompare size={14} /> TRAVELHUB COMPARISON</span>
      </div>

      <div className="compare-header">
        <span>PACKAGE COMPARISON</span>
        <h1>Compare {destination} Packages</h1>
        <p>
          Compare the available agency packages across price, rating, hotel,
          meals, transport and inclusions.
        </p>
      </div>

      <div className="compare-destination-picker">
        <label htmlFor="compare-destination">Destination</label>
        <select id="compare-destination" value={destination} onChange={handleDestinationChange}>
          {comparisonDestinations.map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>
      </div>

      {bestPackage && (
        <section className="best-package-banner">
          <div className="best-icon"><Crown size={22} /></div>
          <div>
            <span>TRAVELHUB OVERALL MATCH</span>
            <h2>{bestPackage.agency} — {bestPackage.title}</h2>
            <p>
              Overall score <strong>{bestPackage.overallScore}/100</strong> based on rating,
              price, hotel, meals, transport and inclusions.
            </p>
          </div>
        </section>
      )}

      {scoredPackages.length > 0 ? (
        <div className="comparison-table-wrap">
          <table className="comparison-table">
            <thead>
              <tr>
                <th>Feature</th>
                {scoredPackages.map((item) => (
                  <th key={item.id} className={item.id === bestPackage?.id ? "best-column" : ""}>
                    {item.id === bestPackage?.id && <span className="best-tag">BEST OVERALL</span>}
                    <div className="table-agency">{item.agency}</div>
                    <div className="table-package">{item.title}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <th>Overall Score</th>
                {scoredPackages.map((item) => <td key={item.id} className="score-cell">{item.overallScore}/100</td>)}
              </tr>
              <tr>
                <th>Price</th>
                {scoredPackages.map((item) => <td key={item.id}>₹{item.price.toLocaleString()}</td>)}
              </tr>
              <tr>
                <th>Rating</th>
                {scoredPackages.map((item) => <td key={item.id}><Star size={14} fill="currentColor" /> {item.rating}</td>)}
              </tr>
              <tr>
                <th>Duration</th>
                {scoredPackages.map((item) => <td key={item.id}>{item.duration}</td>)}
              </tr>
              <tr>
                <th>Hotel</th>
                {scoredPackages.map((item) => <td key={item.id}>{item.hotel}</td>)}
              </tr>
              <tr>
                <th>Meals</th>
                {scoredPackages.map((item) => <td key={item.id}>{item.meals}</td>)}
              </tr>
              <tr>
                <th>Transport</th>
                {scoredPackages.map((item) => <td key={item.id}>{item.transport}</td>)}
              </tr>
              <tr>
                <th>Pickup / Drop</th>
                {scoredPackages.map((item) => <td key={item.id}>{item.pickup} / {item.drop}</td>)}
              </tr>
              <tr>
                <th>Inclusions</th>
                {scoredPackages.map((item) => (
                  <td key={item.id}>
                    <ul className="table-list">
                      {item.inclusions?.map((entry) => <li key={entry}><Check size={13} /> {entry}</li>)}
                    </ul>
                  </td>
                ))}
              </tr>
              <tr>
                <th>Action</th>
                {scoredPackages.map((item) => (
                  <td key={item.id}>
                    <button
                      type="button"
                      className="table-details-btn"
                      onClick={() => navigate("/package-details", { state: { package: item } })}
                    >
                      View Package
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      ) : (
        <div className="compare-empty">
          <h3>No comparison packages available</h3>
          <p>Please choose another destination.</p>
        </div>
      )}

      <div className="comparison-method">
        <h3>How the overall score is calculated</h3>
        <p>
          The demo score combines <strong>rating (30%)</strong>, <strong>price (25%)</strong>,
          <strong> hotel category (15%)</strong>, <strong>meals (10%)</strong>,
          <strong> transport (10%)</strong> and <strong>inclusions (10%)</strong>.
          This makes the comparison transparent instead of choosing a package only by price.
        </p>
      </div>
    </div>
  );
}

export default ComparePackages;
