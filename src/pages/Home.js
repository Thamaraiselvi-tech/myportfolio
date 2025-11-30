import React from "react";
import bgImage from "../assets/bg.jpg"; // Background image path
import profile from "../assets/profile.jpg"; // Profile image path
import resume from "../assets/HCL.pdf"; // Resume PDF path
import aboutImg from "../assets/about.jpg";      // <-- Add this
import projectsImg from "../assets/projects.jpg"; // <-- Add this
import skillsImg from "../assets/skills.jpg";    
function Home() {
  return (
    <div style={{ fontFamily: "Arial" }}>

      {/* Hero Section */}
      <div
        style={{
          backgroundImage: `url("https://i.pinimg.com/736x/a2/4b/55/a24b55de7a5baf9b9e51872a91d19f6c.jpg")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "100vh",
          color: "white",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        
        <h1 style={{ fontSize: "50px", fontWeight: "bold",color:"black" }}>
          Hi, I'm Thamaraiselvi S
        </h1>
       

        <div style={{ marginTop: "30px", display: "flex", gap: "15px", flexWrap: "wrap" }}>
          <a href="https://github.com/Thamaraiselvi-tech" target="_blank" rel="noreferrer" style={buttonStyle}>GitHub (Main)</a>
          <a href="https://github.com/MAHIMALATHI/" target="_blank" rel="noreferrer" style={buttonStyle}>GitHub (Secondary)</a>
          <a href="https://leetcode.com/u/ThamaraiSelvi05/" target="_blank" rel="noreferrer" style={buttonStyle}>LeetCode</a>
          <a href="https://www.linkedin.com/in/thamaraiselvi-s-0a9518256/" target="_blank" rel="noreferrer" style={buttonStyle}>LinkedIn</a>
          <a href={resume} download style={buttonStyle}>Download Resume</a>
        </div>
      </div>

      {/* About Me Section */}
      <section  style={{
    padding: "80px 20px",
    textAlign: "center",
    backgroundImage: `url("https://i.pinimg.com/736x/d3/62/3e/d3623ece8043585918bd91f5621cccf3.jpg")`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  }}>
        <h2 style={{ fontSize: "36px", color: "#0d47a1" }}>About Me</h2>
        <p style={{ fontSize: "18px", maxWidth: "700px", margin: "20px auto", color: "#555" }}>
          I am Thamaraiselvi S, passionate about being a Software Developer with strong skills in Java, Spring Boot, SQL and basics in React.js, C++, and JavaScript. 
          I am currently a third-year Computer Science & Design Engineering student at Sri Krishna College of Engineering and Technology.
          <br /><br />
          I enjoy building web applications and solving practical problems by applying both my technical knowledge and creativity. 
          My projects focus on real-world solutions, including full-stack applications like automated resume builders and hospital management systems.
          <br /><br />
          I am eager to learn new technologies, improve my coding skills, and contribute to impactful projects. Apart from coding, I enjoy running and exploring innovative software solutions that make life easier.
        </p>
      </section>

      {/* Projects Section */}
<section style={{ backgroundImage:'url("https://i.pinimg.com/736x/a2/4b/55/a24b55de7a5baf9b9e51872a91d19f6c.jpg")' , padding: "80px 20px", textAlign: "center", background: "#e3f2fd" }}>
  <h2 style={{ fontSize: "36px", color: "#0d47a1" }}>Projects</h2>
  <div style={{ display: "flex", justifyContent: "center", gap: "30px", flexWrap: "wrap", marginTop: "40px" }}>
    
    {/* Resume Builder */}
    <div style={projectCard}>
      <h3>Resume Builder Web App</h3>
      <p>React | Spring Boot | MySQL</p>
      <a href="https://github.com/MAHIMALATHI/Resume-Builder-App" target="_blank" rel="noreferrer" style={buttonStyleSmall}>View</a>
    </div>

    {/* GoWell */}
    <div style={projectCard}>
      <h3>GoWell - Hospital Appointment System</h3>
      <p>Java | MySQL</p>
      <a href="https://github.com/sowbharnikadevin/Go_Well" target="_blank" rel="noreferrer" style={buttonStyleSmall}>View</a>
    </div>

    {/* Complaint Registration App */}
    <div style={projectCard}>
      <h3>Resolvio : Voice enabled complaint management system</h3>
      <p>React.js | Firebase</p>
      <a href="https://echo-desk-com.web.app/" target="_blank" rel="noreferrer" style={buttonStyleSmall}>View</a>
    </div>

    {/* Art Gallery App */}
    <div style={projectCard}>
      <h3>Art Gallery App</h3>
      <p>React | Springboot | MySQL</p>
      <a href="https://drive.google.com/file/d/1GP0D3W0Rx1t4w2S7_mjAqoixs_0JXa5r/view?usp=sharing" target="_blank" rel="noreferrer" style={buttonStyleSmall}>View</a>
    </div>

  </div>
</section>


      {/* Skills Section */}
<section
  style={{
    
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
    padding: "80px 20px",
    textAlign: "center"
  }}
>
  <h2 style={{ fontSize: "36px", color: "#0d47a1" }}>Skills</h2>


  {/* Programming Languages */}
  <h3 style={{ marginTop: "30px", color: "#0d47a1" }}>Programming Languages</h3>
  <div style={{ display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap", marginTop: "15px" }}>
    {["Java", "C++", "SQL"].map((skill, index) => (
      <div key={index} style={{ minWidth: "140px", padding: "10px", border: "1px solid #0d47a1", borderRadius: "10px" }}>
        {skill}
      </div>
    ))}
  </div>

  {/* Web Technologies */}
  <h3 style={{ marginTop: "30px", color: "#0d47a1" }}>Web Technologies</h3>
  <div style={{ display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap", marginTop: "15px" }}>
    {["HTML", "CSS"].map((skill, index) => (
      <div key={index} style={{ minWidth: "140px", padding: "10px", border: "1px solid #0d47a1", borderRadius: "10px" }}>
        {skill}
      </div>
    ))}
  </div>

  {/* Tools */}
  <h3 style={{ marginTop: "30px", color: "#0d47a1" }}>Tools</h3>
  <div style={{ display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap", marginTop: "15px" }}>
    {["STS (Spring Boot)", "MySQL", "VS Code", "Eclipse", "Postman"].map((tool, index) => (
      <div key={index} style={{ minWidth: "140px", padding: "10px", border: "1px solid #0d47a1", borderRadius: "10px" }}>
        {tool}
      </div>
    ))}
  </div>
</section>


    </div>
  );
}

const buttonStyle = {
  padding: "12px 22px",
  backgroundColor: "#007bff",
  color: "white",
  borderRadius: "8px",
  textDecoration: "none",
  fontWeight: "bold",
  transition: "0.3s",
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

const projectCard = {
  width: "250px",
  padding: "20px",
  background: "white",
  borderRadius: "10px",
  boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
  textAlign: "center",
};

export default Home;
