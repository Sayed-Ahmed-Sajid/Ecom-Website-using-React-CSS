import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  const linkStyle = {
    border: "2px solid #4F46E5",
    padding: "6px 14px",
    borderRadius: "12px",
    color: "#4F46E5",
    fontWeight: "600",
    textDecoration: "none",
    transition: "0.25s ease",
    display: "inline-block",
  };

  return (
    <nav
      className="navbar"
      style={{
        padding: "15px 20px",
        borderBottom: "2px solid #ddd",
        background: "#fafafa",
      }}
    >
      <div
        className="nav-left container"
        style={{ display: "flex", alignItems: "center", gap: "25px" }}
      >
        {/* Logo */}
        <div
          className="logo"
          style={{
            border: "3px solid #4F46E5",
            padding: "6px 20px",
            borderRadius: "15px",
            fontSize: "28px",
            fontWeight: "700",
            color: "#4F46E5",
          }}
        >
          <Link to="/" style={{ textDecoration: "none", color: "#4F46E5" }}>
            Eventify
          </Link>
        </div>

        {/* Navigation Menu */}
        <div
          className="nav-links"
          style={{ display: "flex", gap: "15px", fontSize: "18px" }}
        >
          {[
            { to: "/", label: "Home" },
            { to: "/dashboard", label: "Dashboard" },
            { to: "/contact", label: "Contact" },
            { to: "/reviews", label: "Reviews" },
            { to: "/about", label: "About" },
            { to: "/services", label: "Services" },
          ].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              style={linkStyle}
              onMouseOver={(e) => {
                e.target.style.transform = "scale(1.05)";
                e.target.style.borderColor = "#312E81"; // darker purple
                e.target.style.color = "#312E81";
              }}
              onMouseOut={(e) => {
                e.target.style.transform = "scale(1)";
                e.target.style.borderColor = "#4F46E5";
                e.target.style.color = "#4F46E5";
              }}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Auth Buttons */}
      <div
        className="container"
        style={{ display: "flex", justifyContent: "flex-end" }}
      >
        {user ? (
          <>
            <span style={{ marginRight: 10 }}>Hi, {user.name}</span>
            <button className="btn btn-outline" onClick={logout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="btn btn-outline"
              style={{ marginRight: 8 }}
            >
              Login
            </Link>
            <Link to="/register" className="btn btn-primary">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
