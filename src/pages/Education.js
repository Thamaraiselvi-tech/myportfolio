import React from "react";

const Education = () => {
  const educationData = [
    {
      degree: "Bachelor of Engineering, Computer Science & Design",
      institution: "Sri Krishna College of Engineering and Technology, Coimbatore",
      period: "2022 – 2026",
      grade: "CGPA: 8.37",
    },
    {
      degree: "Higher Secondary Education",
      institution: "Kumutha Matric Hr Sec School, Nambiyur",
      period: "2021 – 2022",
      grade: "93.6%",
    },
    {
      degree: "Secondary School",
      institution: "Sri Ragavendra Vidyalya Hr Sec School, Avinashi",
      period: "2019 – 2020",
      grade: "99.2%",
    },
  ];

  return (
    <section style={{ padding: "80px 20px", textAlign: "center" }}>
      <h2 style={{ fontSize: "36px", color: "#0d47a1" }}>Education</h2>
      <div style={{ maxWidth: "700px", margin: "40px auto", textAlign: "left", fontSize: "18px", color: "#555" }}>
        {educationData.map((edu, index) => (
          <div key={index} style={{ marginBottom: "30px" }}>
            <h3 style={{ margin: "5px 0", color: "#0d47a1" }}>{edu.degree}</h3>
            <p style={{ margin: "5px 0" }}>{edu.institution}</p>
            <p style={{ margin: "5px 0" }}><b>Period:</b> {edu.period}</p>
            <p style={{ margin: "5px 0" }}><b>Grade:</b> {edu.grade}</p>
            <hr style={{ marginTop: "15px", borderColor: "#ccc" }} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
