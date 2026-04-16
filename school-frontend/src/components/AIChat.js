import { useState } from "react";
import API from "../api/api";

export default function AIChat() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMsg = { role: "user", text: message };
    setMessages(prev => [...prev, userMsg]);
    setMessage("");

    try {
      const res = await API.post("/api/ai", {
        prompt: message
      });

      const botMsg = {
        role: "bot",
        text: res.data.response
      };

      setMessages(prev => [...prev, botMsg]);

    } catch (err) {
      console.error(err);
      setMessages(prev => [
        ...prev,
        { role: "bot", text: "Erreur IA" }
      ]);
    }
  };

  return (
    <div>
      <h3>Assistant IA</h3>

      <div style={{ height: "200px", overflowY: "auto", background: "#eee", padding: "10px" }}>
        {messages.map((m, i) => (
          <div key={i} style={{ textAlign: m.role === "user" ? "right" : "left" }}>
            {m.text}
          </div>
        ))}
      </div>

      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Pose ta question..."
      />

      <button onClick={sendMessage}>Envoyer</button>
    </div>
  );
}