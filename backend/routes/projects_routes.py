from flask import Blueprint, request, jsonify
from models import db, Project
import openai

projects_bp = Blueprint('projects', __name__)

@projects_bp.route('/api/projects', methods=['GET'])
def get_projects():
    """Get all projects with optional tag filtering"""
    try:
        tag = request.args.get('tag')
        featured = request.args.get('featured', '').lower() == 'true'
        
        query = Project.query
        
        if featured:
            query = query.filter_by(is_featured=True)
        
        if tag:
            # Filter by tag (JSON contains)
            projects = [p for p in query.all() if tag in p.tags]
        else:
            projects = query.all()
            
        return jsonify({
            "success": True,
            "projects": [project.to_dict() for project in projects]
        })
    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500

@projects_bp.route('/api/projects/<int:id>', methods=['GET'])
def get_project(id):
    """Get a specific project"""
    try:
        project = Project.query.get_or_404(id)
        return jsonify({
            "success": True,
            "project": project.to_dict()
        })
    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e)
        }), 404

@projects_bp.route('/api/projects/<int:id>/summarize', methods=['POST'])
def summarize_project(id):
    """AI summarize a project"""
    try:
        project = Project.query.get_or_404(id)
        
        response = openai.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "system", "content": "You are a technical writer. Summarize project descriptions concisely."},
                {"role": "user", "content": f"Summarize this project in 2-3 sentences: {project.description}"}
            ],
            max_tokens=100,
            temperature=0.7
        )
        
        summary = response.choices[0].message.content.strip()
        
        return jsonify({
            "success": True,
            "summary": summary
        })
    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e),
            "summary": project.description[:200] + "..."
        }), 200

@projects_bp.route('/api/projects', methods=['POST'])
def create_project():
    """Create a new project (admin only)"""
    try:
        data = request.json
        project = Project(
            title=data['title'],
            description=data['description'],
            image_url=data.get('image_url'),
            tags=data.get('tags', []),
            technologies=data.get('technologies', []),
            client=data.get('client'),
            year=data.get('year'),
            link=data.get('link'),
            is_featured=data.get('is_featured', False)
        )
        db.session.add(project)
        db.session.commit()
        
        return jsonify({
            "success": True,
            "project": project.to_dict(),
            "message": "Project created successfully"
        }), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500

@projects_bp.route('/api/projects/<int:id>', methods=['PUT'])
def update_project(id):
    """Update a project (admin only)"""
    try:
        project = Project.query.get_or_404(id)
        data = request.json
        
        project.title = data.get('title', project.title)
        project.description = data.get('description', project.description)
        project.image_url = data.get('image_url', project.image_url)
        project.tags = data.get('tags', project.tags)
        project.technologies = data.get('technologies', project.technologies)
        project.client = data.get('client', project.client)
        project.year = data.get('year', project.year)
        project.link = data.get('link', project.link)
        project.is_featured = data.get('is_featured', project.is_featured)
        
        db.session.commit()
        
        return jsonify({
            "success": True,
            "project": project.to_dict(),
            "message": "Project updated successfully"
        })
    except Exception as e:
        db.session.rollback()
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500

@projects_bp.route('/api/projects/<int:id>', methods=['DELETE'])
def delete_project(id):
    """Delete a project (admin only)"""
    try:
        project = Project.query.get_or_404(id)
        db.session.delete(project)
        db.session.commit()
        
        return jsonify({
            "success": True,
            "message": "Project deleted successfully"
        })
    except Exception as e:
        db.session.rollback()
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500
