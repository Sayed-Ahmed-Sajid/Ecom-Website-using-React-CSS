import React from "react";
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <div className="card product-card">
      <img src={product.image} alt={product.title} />

      <h3>
        {product.title.length > 60
          ? product.title.slice(0, 57) + "..."
          : product.title}
      </h3>

      <p>${product.price}</p>

      <div style={{ marginTop: "auto", display: "flex", gap: "0.5rem" }}>
        <Link to={`/details/${product.id}`} className="btn btn-outline">
          Details
        </Link>
        <Link to={`/order/${product.id}`} className="btn btn-primary">
          Order
        </Link>
      </div>
    </div>
  );
}
