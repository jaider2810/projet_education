from flask import Blueprint, request, jsonify
from app import db
from app.models import User, Enrollment, Course

admin_bp = Blueprint("admin", __name__)


# ================= USERS =================

@admin_bp.route("/users", methods=["GET"])
def get_users():
    users = User.query.all()

    return jsonify([
        {
            "id": u.id,
            "nom": u.nom,
            "email": u.email,
            "role": u.role
        }
        for u in users
    ])


# ================= GRADES =================

@admin_bp.route("/grades", methods=["GET"])
def get_grades():
    enrollments = Enrollment.query.all()

    return jsonify([
        {
            "id": e.id,
            "student_id": e.student_id,
            "student_email": e.student.email if e.student else "",
            "teacher_id": e.teacher_id,
            "teacher_email": e.teacher.email if e.teacher else "",
            "course_id": e.course_id,
            "course_name": e.course.name if e.course else "",
            "grade": e.grade,
            "description": e.description
        }
        for e in enrollments
    ])


# ================= COURSES =================

@admin_bp.route("/courses", methods=["GET"])
def get_courses():
    courses = Course.query.all()

    return jsonify([
        {
            "id": c.id,
            "name": c.name
        }
        for c in courses
    ])


@admin_bp.route("/courses", methods=["POST"])
def create_course():
    data = request.json

    name = data.get("name")

    if not name:
        return jsonify({"error": "Nom de matière manquant"}), 400

    existing = Course.query.filter_by(name=name).first()
    if existing:
        return jsonify({"error": "Cette matière existe déjà"}), 400

    course = Course(name=name)

    db.session.add(course)
    db.session.commit()

    return jsonify({"message": "Matière créée"}), 201


@admin_bp.route("/courses/<int:course_id>", methods=["PUT"])
def update_course(course_id):
    course = Course.query.get(course_id)

    if not course:
        return jsonify({"error": "Matière introuvable"}), 404

    data = request.json
    name = data.get("name")

    if not name:
        return jsonify({"error": "Nom de matière manquant"}), 400

    existing = Course.query.filter(Course.name == name, Course.id != course_id).first()
    if existing:
        return jsonify({"error": "Cette matière existe déjà"}), 400

    course.name = name
    db.session.commit()

    return jsonify({"message": "Matière modifiée"}), 200


@admin_bp.route("/courses/<int:course_id>", methods=["DELETE"])
def delete_course(course_id):
    course = Course.query.get(course_id)

    if not course:
        return jsonify({"error": "Matière introuvable"}), 404

    db.session.delete(course)
    db.session.commit()

    return jsonify({"message": "Matière supprimée"}), 200