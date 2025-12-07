import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, useLocation, Link } from "react-router-dom";

export default function Login() {
  const { login, socialLogin } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/dashboard";

  async function handleSubmit(e) {
    e.preventDefault();
    setErr("");
    try {
      login({ email, password });
      navigate(from, { replace: true });
    } catch (e) {
      setErr(e.message);
    }
  }

  function handleSocial(p) {
    // Mock social login
    socialLogin(p);
    navigate(from, { replace: true });
  }

  return (
    <div className="container">
      <h2 style={{ marginTop: 12 }}>Login</h2>
      <div className="form">
        {err && <p style={{ color: "red" }}>{err}</p>}
        <form onSubmit={handleSubmit}>
          <label>Email</label>
          <input value={email} onChange={e => setEmail(e.target.value)} required />
          <label>Password</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
          <button className="btn btn-primary" type="submit">Login</button>
        </form>
        <div style={{ marginTop: 12 }}>
          <p>Or sign in with:</p>
          <button className="btn btn-outline" onClick={() => handleSocial("google")} style={{ marginRight: 6 }}>Google</button>
          <button className="btn btn-outline" onClick={() => handleSocial("github")}>GitHub</button>
        </div>
        <p style={{ marginTop: 12 }}>Don't have an account? <Link to="/register">Register</Link></p>
      </div>
    </div>
  );
}
