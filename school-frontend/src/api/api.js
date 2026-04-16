import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:5000/api"
});

// 🔥 IA FIX
export const askAI = async (messages, role = "student") => {
  try {
    const res = await API.post("/ai/chat", {
      messages: messages,
      role: role
    });

    return res.data.reply;

  } catch (error) {
    console.error("❌ AI ERROR:", error.response?.data || error.message);
    return "⚠️ Error IA";
  }
};

export default API;