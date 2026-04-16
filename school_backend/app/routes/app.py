from app.routes.ai import ai_bp
from app import create_app
app = create_app()

app.register_blueprint(ai_bp)
from flask_cors import CORS
CORS(app)