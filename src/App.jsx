import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"; // ✅ use 'as Router'
import Home from "./Components/Home";
import Navbar from "./Components/Navbar";
import Booking from "./Components/Booking";
import Landing from "./Components/Landing";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/landing" element={<Landing />} />
      </Routes>
    </Router>
  );
}

export default App;
