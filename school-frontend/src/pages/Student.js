import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API, { askAI } from "../api/api"; // 👈 añadimos askAI
import "./student.css";

export default function Student() {
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🔥 IA STATES
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [aiLoading, setAiLoading] = useState(false);

  const userId = localStorage.getItem("user_id");

  useEffect(() => {
    if (!userId) {
      navigate("/login");
      return;
    }

    API.get(`/student/dashboard/${userId}`)
      .then(res => {
        setData(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });

  }, [userId, navigate]);

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  // 🔥 FUNCIÓN IA
  const handleSend = async () => {
    if (!input.trim() || aiLoading) return;

    const newMessages = [
      ...messages,
      { role: "user", content: input }
    ];

    setMessages(newMessages);
    setInput("");
    setAiLoading(true);

const reply = await askAI(
  newMessages.length > 0
    ? newMessages
    : [{ role: "user", content: input }],
  "student"
);
    setMessages([
      ...newMessages,
      { role: "assistant", content: reply }
    ]);

    setAiLoading(false);
  };

  if (loading) return <h2>Chargement...</h2>;
  if (!data) return <h2>Aucune donnée</h2>;

  return (
    <div className="student-container">

      {/* SIDEBAR */}
      <div className="sidebar">
        <h2>🎓 Étudiant</h2>

        <ul>
          <li>Dashboard</li>
          <li onClick={() => navigate("/ai")}>🤖 Assistant IA</li>
        </ul>

        <button onClick={logout}>Déconnexion</button>
      </div>

      {/* CONTENT */}
      <div className="content">

        <h1>Profil</h1>

        <div className="card">
          <p><strong>Nom:</strong> {data.nom}</p>
          <p><strong>Email:</strong> {data.email}</p>
          <p><strong>Moyenne:</strong> {data.average || "—"}</p>
        </div>

        <h2>Mes matières</h2>

        <div className="card">
          <div className="table-header">
            <span>Matière</span>
            <span>Prof</span>
            <span>Note</span>
          </div>

          {data.courses.length === 0 && (
            <p>Aucune matière assignée</p>
          )}

          {data.courses.map((c, i) => (
            <div key={i} className="row">
              <span>{c.course}</span>
              <span>{c.teacher}</span>
              <span>{c.grade ?? "—"}</span>
            </div>
          ))}
        </div>

        {/* 🔥 CHATBOT IA */}
        <h2>🤖 Assistant IA</h2>

        <div className="card">
          <div style={{ maxHeight: "200px", overflowY: "auto" }}>
            {messages.map((msg, i) => (
              <p key={i}>
                <strong>{msg.role === "user" ? "Moi" : "IA"}:</strong> {msg.content}
              </p>
            ))}

            {aiLoading && <p>IA en train d'écrire...</p>}
          </div>

          <div style={{ display: "flex", marginTop: "10px" }}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Pose ta question..."
              style={{ flex: 1 }}
            />
            <button onClick={handleSend}>Envoyer</button>
          </div>
        </div>

      </div>
    </div>
  );
}