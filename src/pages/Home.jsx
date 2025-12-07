import React, { useEffect, useState } from "react";
import { fetchProducts } from "../api/api";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    fetchProducts()
      .then(data => { if (mounted) setProducts(data); })
      .catch(err => { if (mounted) setError(err.message || "Error"); })
      .finally(() => { if (mounted) setLoading(false); });

    return () => (mounted = false);
  }, []);

  return (
    <div className="container">
      <h1 style={{ marginTop: 12 }}>Products</h1>
      {loading && <p>Loading products...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      <div className="grid">
        {products.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}
