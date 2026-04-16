from datetime import date
from flask import Blueprint, request
from flask_jwt_extended import jwt_required, get_jwt
from ..extensions import db
from ..models import Inscription, Cours, Utilisateur
from ..mongo_service import MongoService

enrollments_bp = Blueprint('enrollments', __name__)


@enrollments_bp.post('/')
@jwt_required()
def create_enrollment():
    claims = get_jwt()
    if claims.get('role') != 'etudiant':
        return {'error': 'Solo un etudiant puede inscribirse'}, 403

    data = request.get_json() or {}
    course_id = data.get('idCours')
    if not course_id:
        return {'error': 'idCours es obligatorio'}, 400

    course = Cours.query.get(course_id)
    if not course:
        return {'error': 'Curso no encontrado'}, 404

    user = Utilisateur.query.filter_by(email=claims.get('email')).first()
    if not user or not user.etudiant:
        return {'error': 'Perfil de etudiant no encontrado'}, 404

    existing = Inscription.query.filter_by(id_cours=course_id, id_etudiant=user.etudiant.id).first()
    if existing:
        return {'error': 'El estudiante ya está inscrito en este curso'}, 409

    inscription = Inscription(
        date_inscription=date.today(),
        statut='active',
        id_cours=course_id,
        id_etudiant=user.etudiant.id,
    )
    db.session.add(inscription)
    db.session.commit()

    MongoService.log_event('enrollment_events', {
        'type': 'enrollment_created',
        'course_id': course.id,
        'course_title': course.titre,
        'student_email': user.email,
    })

    return {'message': 'Inscripción creada', 'enrollment': inscription.to_dict()}, 201


@enrollments_bp.get('/')
@jwt_required()
def list_enrollments():
    enrollments = Inscription.query.all()
    return {'items': [e.to_dict() for e in enrollments]}, 200
