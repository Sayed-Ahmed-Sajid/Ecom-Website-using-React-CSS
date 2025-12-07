import React from "react";

export default function About() {
  return (
    <div className="container" style={{ marginTop: "50px" }}>
      <div style={{
        background: "#fff",
        padding: "30px",
        borderRadius: "15px",
        border: "2px solid #eee",
        maxWidth: "700px",
        margin: "0 auto",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
      }}>
        <h1 style={{ textAlign: "center", marginBottom: "20px" }}>About Me</h1>

        <p><strong>Name:</strong> Sayed Ahmed Sajid</p>
        <p><strong>Country:</strong> Bangladesh</p>
        <p><strong>Department:</strong> CSE</p>
        <p><strong>Skills:</strong> React, JS, Python, ML, SEO</p>

        <p style={{ marginTop: "20px" }}>
          I am a passionate developer focused on React, Machine Learning and complete Web development.
          I love building modern UI, API-based apps and scalable systems.
        </p>
      </div>
    </div>
  );
}
