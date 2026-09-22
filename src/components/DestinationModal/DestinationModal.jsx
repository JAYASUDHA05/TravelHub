import "./DestinationModal.css";

function DestinationModal({ destination, onClose }) {
  if (!destination) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
  <div
    className="modal"
    onClick={(e) => e.stopPropagation()}
  >

        <h2>{destination.name}</h2>

        <img
          src={destination.image}
          alt={destination.name}
        />

        <p>{destination.description}</p>

        <p>
          ⭐ {destination.rating}
        </p>

        <p>
          💰 {destination.price}
        </p>

        <ul>
          <li>📅 4 Days / 3 Nights</li>
          <li>🏨 Hotel Included</li>
          <li>🍽 Breakfast Included</li>
          <li>🚖 Airport Pickup</li>
        </ul>

        <button onClick={onClose}>
          Close
        </button>

      </div>

    </div>
  );
}

export default DestinationModal;