import "./Hero.css";
import heroImage from "../../assets/images/hero.jpg";
import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();

  function handleExplorePackages() {
    navigate("/packages");
  }

  function handleViewAgencies() {
    navigate("/agencies");
  }

  return (
    <section
      className="hero-section"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <div className="hero-overlay">

        <h1>Discover Your Next Adventure</h1>

        <p>
          Explore amazing destinations, compare travel packages,
          and connect with trusted travel agencies.
        </p>

        <div className="hero-buttons">

          <button
            type="button"
            onClick={handleExplorePackages}
          >
            Explore Packages
          </button>

          <button
            type="button"
            className="secondary-btn"
            onClick={handleViewAgencies}
          >
            View Agencies
          </button>

        </div>

      </div>
    </section>
  );
}

export default Hero;