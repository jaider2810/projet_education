import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";
import "./Admin.css";

export default function Admin() {
  const navigate = useNavigate();

  const [view, setView] = useState("users");
  const [users, setUsers] = useState([]);
  const [grades, setGrades] = useState([]);
  const [courses, setCourses] = useState([]);

  const [courseName, setCourseName] = useState("");
  const [editingCourseId, setEditingCourseId] = useState(null);

  useEffect(() => {
    loadUsers();
    loadGrades();
    loadCourses();
  }, []);

  const loadUsers = () => {
    API.get("/admin/users").then((res) => setUsers(res.data));
  };

  const loadGrades = () => {
    API.get("/admin/grades").then((res) => setGrades(res.data));
  };

  const loadCourses = () => {
    API.get("/admin/courses").then((res) => setCourses(res.data));
  };

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const saveCourse = async () => {
    if (!courseName.trim()) {
      alert("Entrez le nom de la matière");
      return;
    }

    try {
      if (editingCourseId) {
        await API.put(`/admin/courses/${editingCourseId}`, {
          name: courseName
        });
        alert("Matière modifiée");
      } else {
        await API.post("/admin/courses", {
          name: courseName
        });
        alert("Matière ajoutée");
      }

      setCourseName("");
      setEditingCourseId(null);
      loadCourses();
    } catch (err) {
      alert(err.response?.data?.error || "Erreur");
    }
  };

  const editCourse = (course) => {
    setCourseName(course.name);
    setEditingCourseId(course.id);
    setView("courses");
  };

  const deleteCourse = async (id) => {
    try {
      await API.delete(`/admin/courses/${id}`);
      loadCourses();
    } catch (err) {
      alert(err.response?.data?.error || "Erreur");
    }
  };

  const cancelEditCourse = () => {
    setCourseName("");
    setEditingCourseId(null);
  };

  return (
    <div className="admin-container">
      <div className="sidebar">
        <h2>⚙️ Admin</h2>

        <ul>
          <li onClick={() => setView("users")}>👤 Utilisateurs</li>
          <li onClick={() => setView("grades")}>📊 Notes</li>
          <li onClick={() => setView("courses")}>📚 Matières</li>
          <li onClick={() => navigate("/ai")}>🤖 Assistant IA</li>
        </ul>

        <button onClick={logout} className="logout">
          Déconnexion
        </button>
      </div>

      <div className="content">
        {view === "users" && (
          <>
            <h1>Utilisateurs</h1>

            <div className="card">
              <div className="table-header">
                <span>Email</span>
                <span>Rôle</span>
              </div>

              {users.map((u) => (
                <div key={u.id} className="row">
                  <span>{u.email}</span>
                  <span className={`role ${u.role}`}>{u.role}</span>
                </div>
              ))}
            </div>
          </>
        )}

        {view === "grades" && (
          <>
            <h1>Notes</h1>

            <div className="card">
              <div className="table-header table-3">
                <span>ID</span>
                <span>Matière</span>
                <span>Note</span>
              </div>

              {grades.map((g) => (
                <div key={g.id} className="row table-3">
                  <span>{g.id}</span>
                  <span>{g.course_name || "—"}</span>
                  <span>{g.grade ?? "—"}</span>
                </div>
              ))}
            </div>
          </>
        )}

        {view === "courses" && (
          <>
            <h1>Matières</h1>

            <div className="card form-card">
              <h3>{editingCourseId ? "Modifier matière" : "Ajouter matière"}</h3>

              <input
                type="text"
                placeholder="Nom de la matière"
                value={courseName}
                onChange={(e) => setCourseName(e.target.value)}
              />

              <div className="actions-inline">
                <button onClick={saveCourse}>
                  {editingCourseId ? "Modifier" : "Ajouter"}
                </button>

                {editingCourseId && (
                  <button className="secondary-btn" onClick={cancelEditCourse}>
                    Annuler
                  </button>
                )}
              </div>
            </div>

            <div className="card">
              <div className="table-header table-3">
                <span>ID</span>
                <span>Matière</span>
                <span>Actions</span>
              </div>

              {courses.map((course) => (
                <div key={course.id} className="row table-3">
                  <span>{course.id}</span>
                  <span>{course.name}</span>
                  <span className="actions-inline">
                    <button onClick={() => editCourse(course)}>Modifier</button>
                    <button
                      className="danger-btn"
                      onClick={() => deleteCourse(course.id)}
                    >
                      Supprimer
                    </button>
                  </span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}