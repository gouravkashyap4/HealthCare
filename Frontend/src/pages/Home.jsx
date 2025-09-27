import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={{ textAlign: "center", padding: "50px" }}>
      {/* Hero Section */}
      <h1 style={{ fontSize: "3rem", color: "#0066cc" }}>Welcome to HealthCare Clinic</h1>
      <p style={{ fontSize: "1.2rem", margin: "20px 0" }}>
        Your health is our top priority. We provide world-class medical services and experienced doctors.
      </p>
      <Link to="/services">
        <button style={{ padding: "10px 20px", fontSize: "1rem", background: "#0066cc", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}>
          View Our Services
        </button>
      </Link>

      {/* Quick Links Section */}
      <div style={{ display: "flex", justifyContent: "center", gap: "40px", marginTop: "50px" }}>
        <Link to="/appointments">
          <div style={{ padding: "20px", border: "1px solid #ccc", borderRadius: "10px", width: "200px" }}>
            <h3>Book Appointment</h3>
            <p>Schedule a visit with our experts easily.</p>
          </div>
        </Link>
        <Link to="/contact">
          <div style={{ padding: "20px", border: "1px solid #ccc", borderRadius: "10px", width: "200px" }}>
            <h3>Contact Us</h3>
            <p>Send us your queries or feedback.</p>
          </div>
        </Link>
      </div>

      {/* About Section */}
      <div style={{ marginTop: "60px", maxWidth: "700px", marginLeft: "auto", marginRight: "auto" }}>
        <h2>About Our Clinic</h2>
        <p>
          We are a full-service health care clinic offering specialized treatments in cardiology, orthopedics,
          dentistry, pediatrics, and more. Our dedicated team ensures you receive the best care and comfort.
        </p>
      </div>
    </div>
  );
}
