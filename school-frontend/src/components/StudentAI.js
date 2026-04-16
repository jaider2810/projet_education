import React, { useState, useRef, useEffect } from "react";
import { sendMessageToAI } from "../api/api";
import "./ai.css";
import { askAI } from "../api/api";

const reply = await askAI([
  { role: "user", content: "Hola IA" }
]);
const StudentAI = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage = { role: "user", content: input };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    const res = await sendMessageToAI(updatedMessages);

    setMessages((prev) => [
      ...prev,
      { role: "assistant", content: res.reply || "Error" },
    ]);

    setLoading(false);
  };

  return (
    <div className="chat-container">
      <h2>🎓 Student AI</h2>

      <div className="chat-box">
        {messages.map((msg, i) => (
          <div key={i} className={`chat-message ${msg.role}`}>
            {msg.content}
          </div>
        ))}

        {loading && (
          <div className="chat-message assistant">Escribiendo...</div>
        )}

        <div ref={chatEndRef}></div>
      </div>

      <div className="chat-input-area">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Pregunta algo..."
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button onClick={handleSend}>Enviar</button>
      </div>
    </div>
  );
};

export default StudentAI;