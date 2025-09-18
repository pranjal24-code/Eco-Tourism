import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./Pages/Home";
import Itinerary from "./pages/Itinerary";
import Destinations from "./pages/Destinations";
import Marketplace from "./pages/Marketplace";
import Community from "./pages/Community";
import Dashboard from "./pages/Dashboard";
import About from "./pages/About";
import Chatbot from "./components/Chatbot";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/itinerary" element={<Itinerary />} />
        <Route path="/destinations" element={<Destinations />} />
        <Route path="/marketplace" element={<Marketplace />} />
        <Route path="/community" element={<Community />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/about" element={<About />} />
      </Routes>
      <Chatbot />
      <Footer />
    </>
  );
}

export default App;


