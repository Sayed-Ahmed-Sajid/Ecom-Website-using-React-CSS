import React from "react";

export default function Services() {

  const services = [
    { id: 1, title: "Event Planning", desc: "Complete event planning from start to finish." },
    { id: 2, title: "Decoration Service", desc: "Stage, lighting and theme decoration." },
    { id: 3, title: "Photography", desc: "Professional photo & video coverage." },
    { id: 4, title: "Catering", desc: "Delicious food services for any event size." },
  ];

  return (
    <div className="container" style={{ marginTop: "40px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>Our Services</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
        }}
      >
        {services.map((s) => (
          <div
            key={s.id}
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "15px",
              border: "3px solid transparent",
              boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
              transition: "0.3s",
            }}
            className="service-card"
          >
            <h2>{s.title}</h2>
            <p style={{ marginTop: "10px" }}>{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
