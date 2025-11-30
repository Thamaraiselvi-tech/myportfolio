import React from "react";

const projectCard = {
  width: "250px",
  padding: "20px",
  background: "white",
  borderRadius: "10px",
  boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
  textAlign: "center",
};

const buttonStyleSmall = {
  padding: "8px 16px",
  backgroundColor: "#0d47a1",
  color: "white",
  borderRadius: "6px",
  textDecoration: "none",
  fontWeight: "bold",
  marginTop: "10px",
  display: "inline-block",
};

const Projects = () => {
  return (
    <section style={{ padding: "80px 20px", textAlign: "center", background: "#e3f2fd" }}>
      <h2 style={{ fontSize: "36px", color: "#0d47a1" }}>Projects</h2>
      <div style={{ display: "flex", justifyContent: "center", gap: "30px", flexWrap: "wrap", marginTop: "40px" }}>
        <div style={projectCard}>
          <h3>Resume Builder Web App</h3>
          <p>React | Spring Boot | MySQL</p>
          <a href="https://github.com/Thamaraiselvi-tech" target="_blank" rel="noreferrer" style={buttonStyleSmall}>View</a>
        </div>
        <div style={projectCard}>
          <h3>GoWell - Hospital Appointment System</h3>
          <p>Java | MySQL</p>
          <a href="https://github.com/MAHIMALATHI/" target="_blank" rel="noreferrer" style={buttonStyleSmall}>View</a>
        </div>
        <div style={projectCard}>
          <h3>Complaint Registration App</h3>
          <p>Java | Spring Boot | MySQL</p>
          <a href="https://github.com/Thamaraiselvi-tech" target="_blank" rel="noreferrer" style={buttonStyleSmall}>View</a>
        </div>
        <div style={projectCard}>
          <h3>Art Gallery App</h3>
          <p>React | JavaScript | CSS</p>
          <a href="https://github.com/Thamaraiselvi-tech" target="_blank" rel="noreferrer" style={buttonStyleSmall}>View</a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
