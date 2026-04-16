from flask import Blueprint, jsonify
from app.models import Course

courses_bp = Blueprint("courses", __name__)

@courses_bp.route("/", methods=["GET"])
def get_courses():
    courses = Course.query.all()

    return jsonify([
        {
            "id": c.id,
            "titre": c.titre,
            "description": c.description
        } for c in courses
    ])