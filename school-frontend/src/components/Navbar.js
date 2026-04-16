import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div style={{ marginBottom: 20 }}>
      <Link to="/dashboard">Dashboard</Link> |{" "}
      <Link to="/courses">Cursos</Link>
    </div>
  );
}