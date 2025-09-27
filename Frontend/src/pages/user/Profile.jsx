import { useState, useContext } from "react";
import { AuthContext } from "../../Context/AuthContext";
import axios from "axios";

export default function Profile() {
  const { user, token, updateUser } = useContext(AuthContext); // user info + JWT
  const [form, setForm] = useState({ name: user.name, email: user.email, password: "" });
  const [message, setMessage] = useState("");

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.put(
        `http://localhost:5000/api/users/${user._id}`,
        form,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      updateUser(res.data); // update context
      setMessage("Profile updated successfully!");
    } catch (err) {
      console.log(err);
      setMessage(err.response?.data?.message || "Update failed");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Your Profile</h1>
      <form onSubmit={handleUpdate} style={{ maxWidth: "400px" }}>
        <div style={{ marginBottom: "10px" }}>
          <label>Name:</label><br/>
          <input
            type="text"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            required
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>Email:</label><br/>
          <input
            type="email"
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
            required
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>Password (leave blank to keep current):</label><br/>
          <input
            type="password"
            value={form.password}
            onChange={e => setForm({ ...form, password: e.target.value })}
          />
        </div>

        <button type="submit" style={{ padding: "5px 10px", background: "#0066cc", color: "white", border: "none" }}>Update Profile</button>
      </form>

      {message && <p style={{ marginTop: "10px" }}>{message}</p>}
    </div>
  );
}
