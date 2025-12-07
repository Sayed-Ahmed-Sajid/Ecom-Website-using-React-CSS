import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="container" style={{ textAlign: "center", paddingTop: 40 }}>
      <h1>404</h1>
      <p>Page not found</p>
      <Link to="/" className="btn btn-outline">Go Home</Link>
    </div>
  );
}
