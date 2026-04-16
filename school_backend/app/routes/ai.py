from flask import Blueprint, request, jsonify
import requests

ai_bp = Blueprint("ai", __name__)

OLLAMA_URL = "http://localhost:11434/api/chat"
import ollama 
@ai_bp.route("/chat", methods=["POST"])
def chat():
    data = request.get_json()
    print(data)
    messages = data.get("messages", [])

    # Prompt base (opcional pero recomendado)
    messages = [
        {
            "role": "system",
            "content": "Eres un asistente académico para una plataforma escolar."
        }
    ] + messages
    print("ligne 21")
    try:
        print("ligne 23")
        response = requests.post(
            OLLAMA_URL,
            json={
                "model": "gemma3",
                "messages": messages,
                "stream": False
            }
        )
        print("ligne 32")
 
        result = response.json()
        print(result)
        return jsonify({
            "reply": result["message"]["content"]
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500