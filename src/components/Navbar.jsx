import { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <h2 className="logo">EcoTour Jharkhand</h2>

      {/* Hamburger Icon */}
      <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? "✖" : "☰"}
      </div>

      {/* Links */}
      <ul className={`nav-links ${isOpen ? "open" : ""}`}>
        <li><Link to="/" onClick={() => setIsOpen(false)}>Home</Link></li>
        <li><Link to="/itinerary" onClick={() => setIsOpen(false)}>AI Planner</Link></li>
        <li><Link to="/destinations" onClick={() => setIsOpen(false)}>Destinations</Link></li>
        <li><Link to="/marketplace" onClick={() => setIsOpen(false)}>Marketplace</Link></li>
        <li><Link to="/community" onClick={() => setIsOpen(false)}>Community</Link></li>
        <li><Link to="/dashboard" onClick={() => setIsOpen(false)}>Dashboard</Link></li>
        <li><Link to="/about" onClick={() => setIsOpen(false)}>About</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;

