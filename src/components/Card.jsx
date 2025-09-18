import { assets } from "../assets/assets";
import "./Card.css";

function Card({ image, title, description, actionText, onClick }) {
  return (
    <div className="card">
      <img src={image} alt={title} className="card-img" />
      <div className="card-body">
        <h3 className="card-title">{title}</h3>
        <p className="card-desc">{description}</p>
        {actionText && (
          <button className="card-btn" onClick={onClick}>
            {actionText}
          </button>
        )}
      </div>
    </div>
  );
}

export default Card;
