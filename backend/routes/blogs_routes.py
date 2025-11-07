from flask import Blueprint, request, jsonify
from models import db, Blog
import openai
from datetime import datetime

blogs_bp = Blueprint('blogs', __name__)

def generate_slug(title):
    """Generate URL-friendly slug from title"""
    return title.lower().replace(' ', '-').replace('/', '-')[:200]

@blogs_bp.route('/api/blogs', methods=['GET'])
def get_blogs():
    """Get all published blogs"""
    try:
        published_only = request.args.get('published', 'true').lower() == 'true'
        
        if published_only:
            blogs = Blog.query.filter_by(is_published=True).order_by(Blog.created_at.desc()).all()
        else:
            blogs = Blog.query.order_by(Blog.created_at.desc()).all()
            
        return jsonify({
            "success": True,
            "blogs": [blog.to_dict() for blog in blogs]
        })
    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500

@blogs_bp.route('/api/blogs/<slug>', methods=['GET'])
def get_blog(slug):
    """Get a specific blog by slug"""
    try:
        blog = Blog.query.filter_by(slug=slug).first_or_404()
        
        # Increment views
        blog.views += 1
        db.session.commit()
        
        return jsonify({
            "success": True,
            "blog": blog.to_dict()
        })
    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e)
        }), 404

@blogs_bp.route('/api/blogs/<int:id>/summarize', methods=['POST'])
def summarize_blog(id):
    """AI summarize a blog post"""
    try:
        blog = Blog.query.get_or_404(id)
        
        response = openai.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "system", "content": "You are a content summarizer. Create concise summaries of blog posts."},
                {"role": "user", "content": f"Summarize this blog post in 2-3 sentences: {blog.content[:1000]}"}
            ],
            max_tokens=150,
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
            "summary": blog.excerpt or blog.content[:200] + "..."
        }), 200

@blogs_bp.route('/api/blogs', methods=['POST'])
def create_blog():
    """Create a new blog post (admin only)"""
    try:
        data = request.json
        
        slug = data.get('slug') or generate_slug(data['title'])
        
        # Check if slug already exists
        existing = Blog.query.filter_by(slug=slug).first()
        if existing:
            slug = f"{slug}-{int(datetime.now().timestamp())}"
        
        blog = Blog(
            title=data['title'],
            slug=slug,
            content=data['content'],
            excerpt=data.get('excerpt'),
            author=data.get('author', 'Mastersolis Team'),
            image_url=data.get('image_url'),
            tags=data.get('tags', []),
            is_published=data.get('is_published', True)
        )
        db.session.add(blog)
        db.session.commit()
        
        return jsonify({
            "success": True,
            "blog": blog.to_dict(),
            "message": "Blog created successfully"
        }), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500

@blogs_bp.route('/api/blogs/<int:id>', methods=['PUT'])
def update_blog(id):
    """Update a blog post (admin only)"""
    try:
        blog = Blog.query.get_or_404(id)
        data = request.json
        
        blog.title = data.get('title', blog.title)
        blog.content = data.get('content', blog.content)
        blog.excerpt = data.get('excerpt', blog.excerpt)
        blog.author = data.get('author', blog.author)
        blog.image_url = data.get('image_url', blog.image_url)
        blog.tags = data.get('tags', blog.tags)
        blog.is_published = data.get('is_published', blog.is_published)
        blog.updated_at = datetime.utcnow()
        
        if 'slug' in data and data['slug'] != blog.slug:
            # Check if new slug is available
            existing = Blog.query.filter_by(slug=data['slug']).first()
            if not existing or existing.id == blog.id:
                blog.slug = data['slug']
        
        db.session.commit()
        
        return jsonify({
            "success": True,
            "blog": blog.to_dict(),
            "message": "Blog updated successfully"
        })
    except Exception as e:
        db.session.rollback()
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500

@blogs_bp.route('/api/blogs/<int:id>', methods=['DELETE'])
def delete_blog(id):
    """Delete a blog post (admin only)"""
    try:
        blog = Blog.query.get_or_404(id)
        db.session.delete(blog)
        db.session.commit()
        
        return jsonify({
            "success": True,
            "message": "Blog deleted successfully"
        })
    except Exception as e:
        db.session.rollback()
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500
