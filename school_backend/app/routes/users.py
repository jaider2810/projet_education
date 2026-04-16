from flask import Blueprint
from flask_jwt_extended import jwt_required
from ..models import Utilisateur

users_bp = Blueprint('users', __name__)


@users_bp.get('/')
@jwt_required()
def get_users():
    users = Utilisateur.query.all()
    return {'items': [u.to_dict() for u in users]}, 200
