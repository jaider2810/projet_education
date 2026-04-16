import { useState } from "react";
import API from "../api/api";
import "./ai.css";

export default function AdminAI() {
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!message.trim()) {
      return;
    }

    try {
      setLoading(true);
      setReply("");

      const res = await API.post("/ai/admin", {
        message
      });

      setReply(res.data.reply);
    } catch (err) {
      setReply(err.response?.data?.error || "Erreur IA");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ai-card">
      <h3>Assistant IA admin</h3>

      <textarea
        placeholder="Pose une question d'administration..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button onClick={sendMessage}>
        Envoyer
      </button>

      <div className="ai-reply">
        {loading ? "Chargement..." : reply}
      </div>
    </div>
  );
}