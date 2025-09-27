import { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../Context/AuthContext";
export default function Appointments() {
  const [services, setServices] = useState([]);
  const [form, setForm] = useState({ patientName: "", email: "", phone: "", serviceId: "", date: "", doctor: "" });
  const { user } = useContext(AuthContext);

  useEffect(() => {
    axios.get("http://localhost:5000/api/services").then(res => setServices(res.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/appointments", form);
      alert("Appointment booked!");
      setForm({ patientName: "", email: "", phone: "", serviceId: "", date: "", doctor: "" });
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <h2>Book Appointment</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Name" value={form.patientName} onChange={e => setForm({...form, patientName: e.target.value})} /><br/>
        <input placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} /><br/>
        <input placeholder="Phone" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} /><br/>
        <select value={form.serviceId} onChange={e => setForm({...form, serviceId: e.target.value})}>
          <option value="">Select Service</option>
          {services.map(s => <option key={s._id} value={s._id}>{s.name}</option>)}
        </select><br/>
        <input type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})} /><br/>
        <input placeholder="Doctor (optional)" value={form.doctor} onChange={e => setForm({...form, doctor: e.target.value})} /><br/>
        <button type="submit">Book</button>
      </form>
    </div>
  );
}
