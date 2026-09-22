import "./Home.css";
import Hero from "../components/Hero/Hero";
import Footer from "../components/Footer/Footer";

function Home() {
  return (
    <div className="home">
      <Hero />

      <section className="home-info-section">
        <div className="home-info-inner">
          <div className="home-info-heading">
            <span className="home-info-label">TRAVELHUB EXPERIENCE</span>
            <h2>Everything you need for a smoother travel plan</h2>
            <p>
              TravelHub brings useful travel information together in one place,
              making it easier to organize your trip and choose options that
              fit your plans.
            </p>
          </div>

          <div className="home-info-cards">
            <div className="home-info-card">
              <span className="home-info-number">01</span>
              <h3>Save Time</h3>
              <p>Find useful travel information in one convenient platform.</p>
            </div>

            <div className="home-info-card">
              <span className="home-info-number">02</span>
              <h3>Plan Easily</h3>
              <p>Keep important trip details organized while preparing your journey.</p>
            </div>

            <div className="home-info-card">
              <span className="home-info-number">03</span>
              <h3>Travel Your Way</h3>
              <p>Choose destinations and packages that match your travel preferences.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Home;
