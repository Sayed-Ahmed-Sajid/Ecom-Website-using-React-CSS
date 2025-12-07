import React from "react";

export default function Contact() {
  return (
    <div className="container" style={{ marginTop: "50px" }}>
      <div style={{
        padding: "30px",
        background: "#fff",
        borderRadius: "15px",
        border: "2px solid #eee",
        maxWidth: "600px",
        margin: "0 auto",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
      }}>
        <h1 style={{ textAlign: "center", marginBottom: "20px" }}>Contact Me</h1>

        <p><strong>Phone:</strong> +88018XXXXXXXX</p>
        <p><strong>Email:</strong> sajid@example.com</p>
        <p><strong>Address:</strong> Chattogram, Bangladesh</p>

        <form style={{ marginTop: "20px" }}>
          <input 
            type="text"
            placeholder="Your Name"
            style={inputStyle}
          />
          <input 
            type="email"
            placeholder="Your Email"
            style={inputStyle}
          />
          <textarea 
            placeholder="Your Message"
            style={{ ...inputStyle, height: "120px" }}
          ></textarea>

          <button style={btnStyle}>Send Message</button>
        </form>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "10px",
  borderRadius: "8px",
  border: "1px solid #ccc"
};

const btnStyle = {
  width: "100%",
  padding: "12px",
  background: "#4f46e5",
  color: "#fff",
  border: "none",
  cursor: "pointer",
  borderRadius: "8px",
  marginTop: "5px"
};
