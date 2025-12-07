import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Details from "./pages/Details";
import Order from "./pages/Order";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./components/ProtectedRoute";

// ⭐ NEW IMPORTS
import About from "./pages/About/About";
import Contact from "./pages/Contact/Contact";
import Reviews from "./pages/Reviews/Reviews";
import Services from "./pages/Services/Services";

export default function App() {
  return (
    <>
      <Navbar />
      
      <main style={{ paddingTop: 12 }}>
        <Routes>

          {/* Existing Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/details/:id" element={<Details />} />
          <Route
            path="/order/:id"
            element={
              <ProtectedRoute>
                <Order />
              </ProtectedRoute>
            }
          />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          {/* ⭐ NEW ROUTES */}
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/services" element={<Services />} />

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </>
  );
}
