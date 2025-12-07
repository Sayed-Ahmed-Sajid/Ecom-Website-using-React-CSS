import React from "react";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();
  const orders = JSON.parse(localStorage.getItem("rsa_orders_v1") || "[]").filter(o => o.userEmail === user.email);

  return (
    <div className="container">
      <h2 style={{ marginTop: 12 }}>Dashboard</h2>
      <p>Welcome, <strong>{user.name}</strong> ({user.email})</p>

      <section style={{ marginTop: 16 }}>
        <h3>Your Orders</h3>
        {orders.length === 0 && <p>No orders yet.</p>}
        <div className="grid">
          {orders.map(o => (
            <div key={o.id} className="card">
              <h4>{o.productTitle}</h4>
              <p>Qty: {o.qty}</p>
              <p>Total: ${(o.price * o.qty).toFixed(2)}</p>
              <p style={{ color: "#6b7280" }}>{o.address}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
