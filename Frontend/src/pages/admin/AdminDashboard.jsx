import { useState, useEffect } from "react";
import axios from "axios";

export default function AdminDashboard() {
  const [services, setServices] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [contacts, setContacts] = useState([]);

  // Fetch data
  useEffect(() => {
    axios.get("http://localhost:5000/api/services")
      .then(res => setServices(res.data))
      .catch(err => console.log(err));

    axios.get("http://localhost:5000/api/appointments")
      .then(res => setAppointments(res.data))
      .catch(err => console.log(err));

    axios.get("http://localhost:5000/api/contacts")
      .then(res => setContacts(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Admin Dashboard</h1>

      <section>
        <h2>Services</h2>
        {services.map(s => (
          <div key={s._id} style={{ border: "1px solid #ccc", margin: "5px", padding: "5px" }}>
            {s.name} - {s.price}$
          </div>
        ))}
      </section>

      <section>
        <h2>Appointments</h2>
        {appointments.map(a => (
          <div key={a._id} style={{ border: "1px solid #ccc", margin: "5px", padding: "5px" }}>
            {a.patientName} - {a.email} - {a.date}
          </div>
        ))}
      </section>

      <section>
        <h2>Contact Messages</h2>
        {contacts.map(c => (
          <div key={c._id} style={{ border: "1px solid #ccc", margin: "5px", padding: "5px" }}>
            {c.name} - {c.email} - {c.message}
          </div>
        ))}
      </section>
    </div>
  );
}
