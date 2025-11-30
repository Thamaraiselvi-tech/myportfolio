import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "15px 30px",
      background: "#0d47a1",
      color: "#fff"
    }}>
      <h2>My Portfolio</h2>

      <div style={{ display: "flex", gap: "25px" }}>
        <Link style={{ color: "white", textDecoration: "none", fontWeight: "500" }} to="/">Home</Link>
        <Link style={{ color: "white", textDecoration: "none", fontWeight: "500" }} to="/about">About</Link>
        <Link style={{ color: "white", textDecoration: "none", fontWeight: "500" }} to="/projects">Projects</Link>
        <Link style={{ color: "white", textDecoration: "none", fontWeight: "500" }} to="/skills">Skills</Link>
        <Link style={{ color: "white", textDecoration: "none", fontWeight: "500" }} to="/contact">Contact</Link>
      </div>
    </nav>
  );
}

export default Navbar;
