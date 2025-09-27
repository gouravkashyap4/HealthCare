import { useState } from "react";
import axios from "axios";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/contact", form);
      alert("Message sent!");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <h2>Contact Us</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} /><br/>
        <input placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} /><br/>
        <input placeholder="Phone" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} /><br/>
        <textarea placeholder="Message" value={form.message} onChange={e => setForm({...form, message: e.target.value})}></textarea><br/>
        <button type="submit">Send</button>
      </form>
    </div>
  );
}
