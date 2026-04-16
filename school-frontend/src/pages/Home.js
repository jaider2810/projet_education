import "./home.css";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>

      {/* 🔝 NAVBAR */}
      <div className="navbar">
        <h1>🎓 console X</h1>

        <div className="navbar-links">
          <a href="#mision">notre mision</a>
          <a href="#servicios">Services</a>
          <a href="#cursos">courses</a>

          <Link to="/login" className="login-btn">
            Login / Register
          </Link>
        </div>
      </div>

      {/* 🎯 HERO */}
      <div className="hero">
        <h1>Bienvenu au Collegue x </h1>
        <p>Education moderne pour tous</p>
      </div>

      {/* 📌 MISIÓN */}
      <div id="mision" className="section">
        <h2>Notre mision</h2>
        <p>Former des étudiants à l'excellence académique</p>
      </div>

      {/* 📌 SERVICIOS */}
      <div id="servicios" className="section gray">
        <h2>Services</h2>
        <p>Cours en ligne, tutoriels, évaluations</p>
      </div>

      {/* 📌 CURSOS */}
      <div id="cursos" className="section">
        <h2>courses</h2>

        <div className="courses">
          <div className="course-card">
            <h3>📘 mathemtiques</h3>
            <p>aprendre numeros et loguiques</p>
          </div>

          <div className="course-card">
            <h3>📖 espagnol</h3>
            <p>langue et ecriture avancée</p>
          </div>

          <div className="course-card">
            <h3>🧠 Filosofie</h3>
            <p>pensée critique</p>
          </div>
        </div>
      </div>
    </div>
    
  );
}
