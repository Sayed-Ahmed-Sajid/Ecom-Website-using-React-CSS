import React from "react";

export default function Reviews() {
  
  const reviews = [
    { id: 1, name: "Arif Khan", text: "Amazing service! The website UI is beautiful.", color: "#FF6B6B" },
    { id: 2, name: "Tamanna Rahman", text: "Loved the user experience, very smooth & fast.", color: "#4ECDC4" },
    { id: 3, name: "Mehedi Hasan", text: "Everything works perfectly. Highly recommend!", color: "#45B7D1" },
    { id: 4, name: "Sarah Akter", text: "Professional design and very responsive.", color: "#FFA931" },
  ];

  return (
    <div className="container" style={{ marginTop: "40px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>User Reviews</h1>

      <div style={{ 
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "20px"
      }}>
        {reviews.map(r => (
          <div 
            key={r.id}
            style={{
              padding: "20px",
              border: `3px solid ${r.color}`,
              borderRadius: "12px",
              background: "#fff",
              boxShadow: "0 3px 8px rgba(0,0,0,0.15)",
              transition: "0.3s ease",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = "scale(1.05)";
              e.currentTarget.style.boxShadow = "0 6px 16px rgba(0,0,0,0.25)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = "0 3px 8px rgba(0,0,0,0.15)";
            }}
          >
            <h3 style={{ color: r.color }}>{r.name}</h3>
            <p style={{ marginTop: "8px" }}>{r.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
