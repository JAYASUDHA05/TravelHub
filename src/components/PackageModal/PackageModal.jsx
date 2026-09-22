import "./PackageModal.css";
import { useNavigate } from "react-router-dom";

function PackageModal({ tourPackage, onClose }) {
  const navigate = useNavigate();

  if (!tourPackage) return null;

  function handleBooking() {
  navigate("/booking", {
    state: {
      package: tourPackage,
    },
  });
}

  return (
    <div className="modal-overlay">
      <div className="modal">

        <h2>{tourPackage.title}</h2>

        <p>
          <strong>Location:</strong> {tourPackage.location}
        </p>

        <p>
          <strong>Duration:</strong> {tourPackage.duration}
        </p>

        <p>
          <strong>Price:</strong> {tourPackage.price}
        </p>

        <p>
          <strong>Rating:</strong> ⭐ {tourPackage.rating}
        </p>

        <p>
          <strong>Description:</strong> {tourPackage.description}
        </p>

        <p>
          <strong>Includes:</strong> {tourPackage.includes}
        </p>

        <div className="modal-buttons">
          <button
            className="book-btn"
            onClick={handleBooking}
          >
            Book Now
          </button>

          <button
            className="close-btn"
            onClick={onClose}
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}

export default PackageModal;