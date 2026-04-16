export const askAI = async (prompt) => {
  try {
    const res = await fetch("http://localhost:5000/ai", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ prompt })
    });

    const data = await res.json();

    return data.response || "Error IA";

  } catch (error) {
    console.error("AI Error:", error);
    return "Erreur IA";
  }
};