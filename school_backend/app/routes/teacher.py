from flask import Blueprint, request, jsonify
from app import db
from app.models import User, Course, Enrollment

teacher_bp = Blueprint("teacher", __name__)

@teacher_bp.route("/students")
def students():
    users = User.query.filter_by(role="student").all()
    return jsonify([{"id": u.id, "email": u.email} for u in users])


@teacher_bp.route("/courses")
def courses():
    c = Course.query.all()
    return jsonify([{"id": x.id, "name": x.name} for x in c])


@teacher_bp.route("/enrollments")
def enrollments():
    e = Enrollment.query.all()
    return jsonify([
        {
            "id": x.id,
            "student_email": x.student.email,
            "course_name": x.course.name,
            "grade": x.grade
        }
        for x in e
    ])


@teacher_bp.route("/assign", methods=["POST"])
def assign():
    data = request.json

    e = Enrollment(
        student_id=data["student_id"],
        teacher_id=data["teacher_id"],
        course_id=data["course_id"]
    )

    db.session.add(e)
    db.session.commit()

    return jsonify({"message": "assigned"})


@teacher_bp.route("/grade", methods=["POST"])
def grade():
    data = request.json

    e = Enrollment.query.filter_by(
        student_id=data["student_id"],
        course_id=data["course_id"]
    ).first()

    if not e:
        e = Enrollment(
            student_id=data["student_id"],
            teacher_id=2,
            course_id=data["course_id"]
        )
        db.session.add(e)

    e.grade = float(data["grade"])
    e.description = data.get("description")

    db.session.commit()

    return jsonify({"message": "graded"})