from flask import Blueprint, request, jsonify
from app import db
from app.models import User

auth_bp = Blueprint("auth", __name__)

@auth_bp.route("/register", methods=["POST"])
def register():
    data = request.json

    user = User(
        nom=data.get("nom"),
        email=data.get("email"),
        mot_de_passe=data.get("password"),
        role=data.get("role")
    )

    db.session.add(user)
    db.session.commit()

    return jsonify({"message": "created"})


@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.json

    user = User.query.filter_by(email=data.get("email")).first()

    if not user:
        return jsonify({"error": "no user"}), 404

    if user.mot_de_passe != data.get("password"):
        return jsonify({"error": "wrong password"}), 401

    if user.role != data.get("role"):
        return jsonify({"error": "wrong role"}), 403

    return jsonify({
        "user_id": user.id,
        "role": user.role
    })