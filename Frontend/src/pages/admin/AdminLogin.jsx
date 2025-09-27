import { useState, useContext } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../Context/AuthContext";
export default function AdminLogin() {
  const [form, setForm] = useState({ email: "", password: "" });
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", form);
      if (res.data.user.role !== "admin") {
        alert("You are not an admin!");
        return;
      }
      login(res.data); // save JWT + user
      navigate("/admin/dashboard");
    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div style={{ textAlign: "center", padding: "50px" }}>
      <h2>Admin Login</h2>
      <form onSubmit={handleSubmit} style={{ display: "inline-block", textAlign: "left", marginTop: "20px" }}>
        <div style={{ marginBottom: "10px" }}>
          <label>Email:</label><br/>
          <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
        </div>
        <div style={{ marginBottom: "10px" }}>
          <label>Password:</label><br/>
          <input type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
        </div>
        <button type="submit" style={{ padding: "10px 20px", background: "#0066cc", color: "white", border: "none", cursor: "pointer" }}>Login</button>
      </form>
    </div>
  );
}
