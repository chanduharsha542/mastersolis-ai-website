from flask import Blueprint, request, jsonify
from models import db, Job

jobs_bp = Blueprint('jobs', __name__)

@jobs_bp.route('/api/jobs', methods=['GET'])
def get_jobs():
    """Get all active jobs"""
    try:
        active_only = request.args.get('active', 'true').lower() == 'true'
        
        if active_only:
            jobs = Job.query.filter_by(is_active=True).all()
        else:
            jobs = Job.query.all()
            
        return jsonify({
            "success": True,
            "jobs": [job.to_dict() for job in jobs]
        })
    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500

@jobs_bp.route('/api/jobs/<int:id>', methods=['GET'])
def get_job(id):
    """Get a specific job"""
    try:
        job = Job.query.get_or_404(id)
        return jsonify({
            "success": True,
            "job": job.to_dict()
        })
    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e)
        }), 404

@jobs_bp.route('/api/jobs', methods=['POST'])
def create_job():
    """Create a new job (admin only)"""
    try:
        data = request.json
        job = Job(
            title=data['title'],
            department=data['department'],
            location=data['location'],
            type=data.get('type', 'Full-time'),
            salary=data.get('salary'),
            description=data['description'],
            requirements=data.get('requirements', []),
            benefits=data.get('benefits', []),
            color=data.get('color', 'from-blue-500 to-cyan-500'),
            is_active=data.get('is_active', True)
        )
        db.session.add(job)
        db.session.commit()
        
        return jsonify({
            "success": True,
            "job": job.to_dict(),
            "message": "Job created successfully"
        }), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500

@jobs_bp.route('/api/jobs/<int:id>', methods=['PUT'])
def update_job(id):
    """Update a job (admin only)"""
    try:
        job = Job.query.get_or_404(id)
        data = request.json
        
        job.title = data.get('title', job.title)
        job.department = data.get('department', job.department)
        job.location = data.get('location', job.location)
        job.type = data.get('type', job.type)
        job.salary = data.get('salary', job.salary)
        job.description = data.get('description', job.description)
        job.requirements = data.get('requirements', job.requirements)
        job.benefits = data.get('benefits', job.benefits)
        job.color = data.get('color', job.color)
        job.is_active = data.get('is_active', job.is_active)
        
        db.session.commit()
        
        return jsonify({
            "success": True,
            "job": job.to_dict(),
            "message": "Job updated successfully"
        })
    except Exception as e:
        db.session.rollback()
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500

@jobs_bp.route('/api/jobs/<int:id>', methods=['DELETE'])
def delete_job(id):
    """Delete a job (admin only)"""
    try:
        job = Job.query.get_or_404(id)
        db.session.delete(job)
        db.session.commit()
        
        return jsonify({
            "success": True,
            "message": "Job deleted successfully"
        })
    except Exception as e:
        db.session.rollback()
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500
