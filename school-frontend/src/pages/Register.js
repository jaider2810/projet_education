import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";
import "./login.css";

export default function Register() {
  const navigate = useNavigate();

  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");

  const handleRegister = async () => {
    // 🔥 VALIDACIÓN FRONTEND
    if (!nom || !email || !password || !role) {
      alert("Tous les champs sont obligatoires");
      return;
    }

    try {
      await API.post("/auth/register", {
        nom,
        email,
        password,
        role
      });

      alert("Compte créé !");
      navigate("/login");

    } catch (err) {
      console.log(err.response);
      alert(err.response?.data?.error || "Erreur");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">

        <h2>Créer un compte</h2>

        <input
          placeholder="Nom"
          onChange={(e) => setNom(e.target.value)}
        />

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

        <button onClick={handleRegister}>
          S'inscrire
        </button>

        <button
          onClick={() => navigate("/login")}
          className="back-home"
        >
          Retour login
        </button>

      </div>
    </div>
  );
}