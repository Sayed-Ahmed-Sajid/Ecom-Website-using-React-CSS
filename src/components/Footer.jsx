import React from "react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <small>© {new Date().getFullYear()} Eventify. Built for assignment — demo auth (localStorage).</small>
      </div>
    </footer>
  );
}
