import { useEffect, useState } from "react";
import axios from "axios";

export default function Services() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/services")
      .then(res => setServices(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div>
      <h2>Our Services</h2>
      {services.map(s => (
        <div key={s._id} style={{ border: "1px solid gray", padding: "10px", margin: "10px" }}>
          <h3>{s.name}</h3>
          <p>{s.description}</p>
          {s.doctor && <p>Doctor: {s.doctor}</p>}
          {s.price && <p>Price: ${s.price}</p>}
        </div>
      ))}
    </div>
  );
}
