import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

// Import all pages
import HomePage from "./pages/Home";
import AboutMe from "./pages/AboutMe";
import Projects from "./pages/Projects";
import Skills from "./pages/Skills";
import Education from "./pages/Education";
import Certifications from "./pages/Certifications";

function App() {
  return (
    // {/* Navbar */}
    // <nav style={navStyle}>
    //   <Link to="/" style={navLink}>Home</Link>
    //   <Link to="/about" style={navLink}>About Me</Link>
    //   <Link to="/projects" style={navLink}>Projects</Link>
    //   <Link to="/skills" style={navLink}>Skills</Link>
    //   <Link to="/education" style={navLink}>Education</Link>
    //   <Link to="/certifications" style={navLink}>Certifications</Link>
    // </nav>
    <Router>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutMe />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/education" element={<Education />} />
        <Route path="/certifications" element={<Certifications />} />
      </Routes>
    </Router>
  );
}

// Navbar styles
const navStyle = {
  padding: "20px",
  textAlign: "center",
  backgroundColor: "#007bff",
  position: "sticky",
  top: 0,
  zIndex: 1000,
};

const navLink = {
  margin: "0 15px",
  color: "white",
  textDecoration: "none",
  fontWeight: "bold",
  fontSize: "16px",
  transition: "0.3s",
};

// Hover effect
navLink[':hover'] = {
  color: "#ffeb3b",
};

export default App;
