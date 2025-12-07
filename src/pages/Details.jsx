import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchProductById } from "../api/api";

export default function Details() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    fetchProductById(id)
      .then(data => { if (mounted) setProduct(data); })
      .catch(err => { if (mounted) setError(err.message || "Error"); })
      .finally(() => { if (mounted) setLoading(false); });
    return () => (mounted = false);
  }, [id]);

  if (loading) return <div className="container">Loading...</div>;
  if (error) return <div className="container" style={{ color: "red" }}>{error}</div>;
  if (!product) return <div className="container">Product not found</div>;

  return (
    <div className="container">
      <div style={{ display: "flex", gap: 24, marginTop: 16, flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 300px", background: "#fff", padding: 12, borderRadius: 8 }}>
          <img src={product.image} alt={product.title} style={{ width: "100%", height: 360, objectFit: "contain" }} />
        </div>
        <div style={{ flex: "1 1 320px" }}>
          <h2>{product.title}</h2>
          <p style={{ color: "#6b7280" }}>{product.category}</p>
          <p style={{ fontSize: 20, fontWeight: 700 }}>${product.price}</p>
          <p>{product.description}</p>
          <div style={{ marginTop: 12 }}>
            <Link to={`/order/${product.id}`} className="btn btn-primary">Order Now</Link>
            <Link to="/" style={{ marginLeft: 8 }} className="btn btn-outline">Back</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
