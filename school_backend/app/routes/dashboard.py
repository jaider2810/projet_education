from flask import Blueprint, jsonify
from app.models import User, Course

dashboard_bp = Blueprint("dashboard", __name__)

@dashboard_bp.route("/stats", methods=["GET"])
def stats():
    return jsonify({
        "users": User.query.count(),
        "courses": Course.query.count(),
        "enrollments": 10
    })