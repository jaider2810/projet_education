import { useState } from "react";
import { useNavigate,Link } from "react-router-dom";
import API from "../api/api";
import "./login.css";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");

  const handleLogin = async () => {
    try {
      const res = await API.post("/auth/login", {
        email,
        password,
        role
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);
      localStorage.setItem("user_id", res.data.user_id); // 🔥 IMPORTANTE

      if (role === "student") navigate("/student");
      if (role === "teacher") navigate("/teacher");
      if (role === "admin") navigate("/admin");

    } catch (err) {
      alert(err.response?.data?.error || "Erreur");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Connexion</h2>

        <input
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Mot de passe"
          onChange={(e) => setPassword(e.target.value)}
        />

        <select onChange={(e) => setRole(e.target.value)}>
          <option value="student">Étudiant</option>
          <option value="teacher">Professeur</option>
          <option value="admin">Admin</option>
        </select>

        <button onClick={handleLogin}>
          Se connecter
        </button>
        <button
  onClick={() => navigate("/")}
  className="back-home"
>
  Retourner à l'accueil
</button>
        <p>
          vous n'avez pas de compte?{" "}
          <Link to="/register">s'enregistrer</Link>
        </p>
      </div>
    </div>
  );
}