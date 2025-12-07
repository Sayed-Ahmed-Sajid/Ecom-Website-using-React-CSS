import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchProductById } from "../api/api";
import { useAuth } from "../context/AuthContext";

export default function Order() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [qty, setQty] = useState(1);
  const [address, setAddress] = useState("");

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    fetchProductById(id)
      .then(data => { if (mounted) setProduct(data); })
      .catch(err => { if (mounted) setError(err.message || "Error"); })
      .finally(() => { if (mounted) setLoading(false); });
    return () => (mounted = false);
  }, [id]);

  function handleSubmit(e) {
    e.preventDefault();
    // For assignment: store order in localStorage (simple)
    const orders = JSON.parse(localStorage.getItem("rsa_orders_v1") || "[]");
    const order = {
      id: Date.now(),
      productId: product.id,
      productTitle: product.title,
      price: product.price,
      qty,
      address,
      userEmail: user?.email || "guest"
    };
    orders.push(order);
    localStorage.setItem("rsa_orders_v1", JSON.stringify(orders));
    alert("Order placed! (saved locally)");
    navigate("/dashboard");
  }

  if (!user) {
    return (
      <div className="container">
        <p>Please login to place an order.</p>
      </div>
    );
  }

  if (loading) return <div className="container">Loading product...</div>;
  if (error) return <div className="container" style={{ color: "red" }}>{error}</div>;
  if (!product) return <div className="container">Product not found</div>;

  return (
    <div className="container">
      <h2>Order: {product.title}</h2>
      <div style={{ display: "flex", gap: 20, marginTop: 12, flexWrap:"wrap" }}>
        <div style={{ flex:"1 1 320px" }}>
          <img src={product.image} alt={product.title} style={{ width:"100%", height:300, objectFit:"contain", background:"#fff", padding:12, borderRadius:8 }} />
        </div>
        <div style={{ flex:"1 1 320px" }}>
          <form className="form" onSubmit={handleSubmit}>
            <label>Quantity</label>
            <input type="number" min="1" value={qty} onChange={e => setQty(Number(e.target.value))} />
            <label>Shipping Address</label>
            <textarea rows="4" value={address} onChange={e => setAddress(e.target.value)} required />
            <p>Total: ${(product.price * qty).toFixed(2)}</p>
            <button type="submit" className="btn btn-primary">Place Order</button>
          </form>
        </div>
      </div>
    </div>
  );
}
