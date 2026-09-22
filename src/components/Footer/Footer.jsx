import "./Footer.css";
import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <div className="footer-logo">
            <span className="footer-logo-icon">✈</span>
            <span>TravelHub</span>
          </div>

          <p>
            Your simple companion for discovering places, organizing trips,
            and finding travel information for your next journey.
          </p>
        </div>

        <div className="footer-column">
          <h3>Travel Resources</h3>
          <Link to="/destinations">Destination Guides</Link>
          <Link to="/packages">Package Details</Link>
          <Link to="/agencies">Agency Information</Link>
          <Link to="/contact">Support &amp; Assistance</Link>
        </div>

        <div className="footer-column">
          <h3>Plan Better</h3>
          <span>Review your travel requirements</span>
          <span>Keep your trip details organized</span>
          <span>Check important package information</span>
          <span>Prepare before your journey</span>
        </div>

        <div className="footer-column footer-contact">
          <h3>Contact</h3>

          <span>
            <MapPin size={15} />
            Chennai, Tamil Nadu
          </span>

          <span>
            <Phone size={15} />
            +91 90000 00000
          </span>

          <span>
            <Mail size={15} />
            hello@travelhub.demo
          </span>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 TravelHub. All rights reserved.</span>
      </div>
    </footer>
  );
}

export default Footer;
