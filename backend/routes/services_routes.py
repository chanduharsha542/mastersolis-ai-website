from flask import Blueprint, request, jsonify
from models import db, Service

services_bp = Blueprint('services', __name__)

@services_bp.route('/api/services', methods=['GET'])
def get_services():
    """Get all services"""
    try:
        services = Service.query.all()
        return jsonify({
            "success": True,
            "services": [service.to_dict() for service in services]
        })
    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500

@services_bp.route('/api/services/<int:id>', methods=['GET'])
def get_service(id):
    """Get a specific service"""
    try:
        service = Service.query.get_or_404(id)
        return jsonify({
            "success": True,
            "service": service.to_dict()
        })
    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e)
        }), 404

@services_bp.route('/api/services', methods=['POST'])
def create_service():
    """Create a new service (admin only)"""
    try:
        data = request.json
        service = Service(
            title=data['title'],
            description=data['description'],
            icon=data.get('icon', 'Code'),
            color=data.get('color', 'from-blue-500 to-cyan-500'),
            features=data.get('features', []),
            technologies=data.get('technologies', [])
        )
        db.session.add(service)
        db.session.commit()
        
        return jsonify({
            "success": True,
            "service": service.to_dict(),
            "message": "Service created successfully"
        }), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500

@services_bp.route('/api/services/<int:id>', methods=['PUT'])
def update_service(id):
    """Update a service (admin only)"""
    try:
        service = Service.query.get_or_404(id)
        data = request.json
        
        service.title = data.get('title', service.title)
        service.description = data.get('description', service.description)
        service.icon = data.get('icon', service.icon)
        service.color = data.get('color', service.color)
        service.features = data.get('features', service.features)
        service.technologies = data.get('technologies', service.technologies)
        
        db.session.commit()
        
        return jsonify({
            "success": True,
            "service": service.to_dict(),
            "message": "Service updated successfully"
        })
    except Exception as e:
        db.session.rollback()
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500

@services_bp.route('/api/services/<int:id>', methods=['DELETE'])
def delete_service(id):
    """Delete a service (admin only)"""
    try:
        service = Service.query.get_or_404(id)
        db.session.delete(service)
        db.session.commit()
        
        return jsonify({
            "success": True,
            "message": "Service deleted successfully"
        })
    except Exception as e:
        db.session.rollback()
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500
