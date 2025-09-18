import { useState } from "react";
import "./Itinerary.css"

function Itinerary() {
  const [days, setDays] = useState("");
  const [interest, setInterest] = useState("");
  const [plan, setPlan] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setPlan(`Your ${days}-day eco-trip will include ${interest} activities, with cultural events and local food experiences.`);
  };

  return (
    <div className="page-container">
      <h1>AI Trip Planner 🧳</h1>
      <form className="form-box" onSubmit={handleSubmit}>
        <label>Number of Days:</label>
        <input type="number" value={days} onChange={(e) => setDays(e.target.value)} required />

        <label>Main Interest:</label>
        <select value={interest} onChange={(e) => setInterest(e.target.value)} required>
          <option value="">Select...</option>
          <option>Nature & Wildlife</option>
          <option>Culture & Heritage</option>
          <option>Adventure</option>
          <option>Spiritual Tourism</option>
        </select>

        <button type="submit">Generate Itinerary</button>
      </form>

      {plan && <div className="plan-result"><p>{plan}</p></div>}
    </div>
  );
}

export default Itinerary;
