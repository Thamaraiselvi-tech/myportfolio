import React from "react";

const Certifications = () => {
  const certifications = [
    { name: "Microsoft - AI Security", platform: "Microsoft", link: "#" },
    { name: "LeetCode: 300+ problems", platform: "LeetCode", link: "https://leetcode.com/u/ThamaraiSelvi05/" },
    { name: "Google Cloud Computing Foundations", platform: "Google", link: "#" },
    { name: "Java for Beginner", platform: "Coursera", link: "https://www.coursera.org/" },
    { name: "Spring 5 Basics with Spring Boot", platform: "Coursera", link: "https://www.coursera.org/" },
    { name: "Ethics in Engineering Practices", platform: "NPTEL", link: "https://onlinecourses.nptel.ac.in/" },
    { name: "Emotional Intelligence", platform: "NPTEL", link: "https://onlinecourses.nptel.ac.in/" },
  ];

  return (
    <section style={{ padding: "80px 20px", textAlign: "center", background: "#e3f2fd" }}>
      <h2 style={{ fontSize: "36px", color: "#0d47a1" }}>Certifications & Achievements</h2>
      <div style={{ display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap", marginTop: "40px" }}>
        {certifications.map((cert, index) => (
          <div key={index} style={{
            width: "280px",
            padding: "20px",
            background: "white",
            borderRadius: "10px",
            boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
            textAlign: "center"
          }}>
            <h3 style={{ marginBottom: "10px", color: "#0d47a1" }}>{cert.name}</h3>
            <p style={{ marginBottom: "10px" }}>{cert.platform}</p>
            {cert.link !== "#" && 
              <a href={cert.link} target="_blank" rel="noreferrer" style={buttonStyleSmall}>View</a>
            }
          </div>
        ))}
      </div>
    </section>
  );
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

export default Certifications;
