// import { Link } from "react-router-dom";
// import { useContext } from "react";
// // import { AuthContext } from "../context/AuthContext";
// import { AuthContext } from "../Context/AuthContext";

// export default function Navbar() {
//   const { user, logout } = useContext(AuthContext);

//   return (
//     <nav style={{ padding: "10px", background: "#0066cc", color: "white" }}>
//       <Link to="/" style={{ margin: "10px", color: "white" }}>Home</Link>
//       <Link to="/services" style={{ margin: "10px", color: "white" }}>Services</Link>
//       <Link to="/contact" style={{ margin: "10px", color: "white" }}>Contact</Link>
//       <Link to="/appointments" style={{ margin: "10px", color: "white" }}>Appointments</Link>
//       {!user && <Link to="/login" style={{ margin: "10px", color: "white" }}>Login</Link>}
//       {!user && <Link to="/signup" style={{ margin: "10px", color: "white" }}>Signup</Link>}
//       {user && <button onClick={logout} style={{ margin: "10px" }}>Logout</button>}
//     </nav>
//   );
// }


import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../Context/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav style={{ padding: "10px", background: "#0066cc", color: "white" }}>
      <Link to="/" style={{ margin: "10px", color: "white" }}>Home</Link>
      <Link to="/services" style={{ margin: "10px", color: "white" }}>Services</Link>
      <Link to="/contact" style={{ margin: "10px", color: "white" }}>Contact</Link>
      <Link to="/appointments" style={{ margin: "10px", color: "white" }}>Appointments</Link>

      {!user && <Link to="/login" style={{ margin: "10px", color: "white" }}>Login</Link>}
      {!user && <Link to="/signup" style={{ margin: "10px", color: "white" }}>Signup</Link>}

      {user && <Link to="/profile" style={{ margin: "10px", color: "white" }}>Profile</Link>}
      {user && <button onClick={logout} style={{ margin: "10px" }}>Logout</button>}
    </nav>
  );
}
