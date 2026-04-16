import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";
import "./teacher.css";

export default function Teacher() {
  const navigate = useNavigate();

  const [view, setView] = useState("students");

  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [enrollments, setEnrollments] = useState([]);

  const [selectedStudent, setSelectedStudent] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("");

  const [grade, setGrade] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    API.get("/teacher/students").then(res => setStudents(res.data));
    API.get("/teacher/courses").then(res => setCourses(res.data));
    API.get("/teacher/enrollments").then(res => setEnrollments(res.data));
  }, []);

  // 🔐 LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  // 📚 ASSIGNER
  const assignStudent = () => {
    if (!selectedStudent || !selectedCourse) {
      alert("Sélection manquante");
      return;
    }

    API.post("/teacher/assign", {
      student_id: parseInt(selectedStudent),
      teacher_id: 2,
      course_id: parseInt(selectedCourse)
    })
    .then(() => {
      alert("Assigné");
      return API.get("/teacher/enrollments");
    })
    .then(res => setEnrollments(res.data))
    .catch(err => alert(err.response?.data?.error));
  };

  // 📝 AGREGAR NOTA (🔥 ARREGLADO)
  const addGrade = () => {
    if (!selectedStudent || !selectedCourse) {
      alert("Sélection manquante");
      return;
    }

    if (!grade) {
      alert("Entrer une note");
      return;
    }

    const data = {
      student_id: parseInt(selectedStudent),
      course_id: parseInt(selectedCourse),
      grade: parseFloat(grade),
      description: description
    };

    console.log("GRADE DATA:", data);

    API.post("/teacher/grade", data)
      .then(() => {
        alert("Note ajoutée");
        return API.get("/teacher/enrollments");
      })
      .then(res => setEnrollments(res.data))
      .catch(err => {
        console.log(err.response);
        alert(err.response?.data?.error);
      });
  };

  return (
    <div className="dashboard">

      {/* SIDEBAR */}
      <div className="sidebar">
        <h2>👨‍🏫 Professeur</h2>

        <ul>
          <li onClick={() => setView("students")}>Étudiants</li>
          <li onClick={() => setView("assign")}>Assigner</li>
          <li onClick={() => setView("enrollments")}>
            Étudiants assignés
          </li>
        </ul>

        <button onClick={handleLogout} className="logout">
          Déconnexion
        </button>
      </div>

      {/* CONTENT */}
      <div className="content">

        {/* 👨‍🎓 LISTE */}
        {view === "students" && (
          <>
            <h1>Étudiants</h1>

            <div className="table">
              {students.map(s => (
                <div
                  key={s.id}
                  className={`row ${selectedStudent === s.id ? "active-row" : ""}`}
                  onClick={() => setSelectedStudent(s.id)}
                >
                  {s.email}
                </div>
              ))}
            </div>
          </>
        )}

        {/* 📚 ASSIGNER + NOTA */}
        {view === "assign" && (
          <>
            <h1>Assigner matière + note</h1>

            <select onChange={(e) => setSelectedStudent(e.target.value)}>
              <option value="">Choisir étudiant</option>
              {students.map(s => (
                <option key={s.id} value={s.id}>
                  {s.email}
                </option>
              ))}
            </select>

            <select onChange={(e) => setSelectedCourse(e.target.value)}>
              <option value="">Choisir matière</option>
              {courses.map(c => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>

            <button onClick={assignStudent}>
              Assigner
            </button>

            <hr />

            {/* 🔥 NOTAS */}
            <input
              type="number"
              placeholder="Note (4.5)"
              value={grade}
              onChange={(e) => setGrade(e.target.value)}
            />

            <input
              placeholder="Description (ex: examen)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            <button onClick={addGrade}>
              Ajouter note
            </button>
          </>
        )}

        {/* 📊 TABLA */}
        {view === "enrollments" && (
          <>
            <h1>Étudiants assignés</h1>

            <div className="table">

              <div className="table-header">
                <span>Étudiant</span>
                <span>Matière</span>
                <span>Note</span>
              </div>

              {enrollments.map(e => (
                <div className="row" key={e.id}>
                  <span>{e.student_email}</span>
                  <span>{e.course_name}</span>
                  <span>{e.grade || "—"}</span>
                </div>
              ))}

            </div>
          </>
        )}

      </div>
    </div>
  );
}