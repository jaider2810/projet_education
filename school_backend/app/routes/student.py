from flask import Blueprint, jsonify
from app.models import Enrollment, User

student_bp = Blueprint("student", __name__)

@student_bp.route("/dashboard/<int:id>")
def dashboard(id):
    user = User.query.get(id)

    enrollments = Enrollment.query.filter_by(student_id=id).all()

    # 🔥 CORRECCIÓN AQUÍ
    grades = [e.grade for e in enrollments if e.grade is not None]

    avg = round(sum(grades)/len(grades), 2) if grades else None

    return jsonify({
        "nom": user.nom,
        "email": user.email,
        "average": avg,
        "courses": [
            {
                "course": e.course.name,
                "teacher": e.teacher.email,
                "grade": e.grade,
                "description": e.description
            }
            for e in enrollments
        ]
    })