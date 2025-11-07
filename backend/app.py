from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from dotenv import load_dotenv
import os
import json
from datetime import datetime
import openai
from PyPDF2 import PdfReader
import pdfplumber
import io
from werkzeug.utils import secure_filename
from models import db, Service, Job, Applicant, Contact, Project, Blog, Admin, SiteAnalytics
from database import init_database, get_database_url

# Load environment variables
load_dotenv()

app = Flask(__name__)
CORS(app)

# Configure database
app.config['SQLALCHEMY_DATABASE_URI'] = get_database_url()
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['UPLOAD_FOLDER'] = 'uploads/resumes'
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB max file size

# Initialize database
db.init_app(app)

# Create upload folder if it doesn't exist
os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)

# Initialize OpenAI
openai.api_key = os.getenv('OPENAI_API_KEY')

# Initialize database tables
with app.app_context():
    init_database(app)

# Register blueprints
from routes.services_routes import services_bp
from routes.jobs_routes import jobs_bp
from routes.projects_routes import projects_bp
from routes.blogs_routes import blogs_bp

app.register_blueprint(services_bp)
app.register_blueprint(jobs_bp)
app.register_blueprint(projects_bp)
app.register_blueprint(blogs_bp)

@app.route('/')
def home():
    return jsonify({
        "message": "Mastersolis Infotech API",
        "status": "running",
        "database": "Connected",
        "endpoints": [
            "/api/ai-text",
            "/api/contact",
            "/api/resume",
            "/api/chat",
            "/api/submissions",
            "/api/applicants",
            "/api/services",
            "/api/jobs",
            "/api/projects",
            "/api/blogs"
        ]
    })

@app.route('/api/ai-text', methods=['POST'])
def generate_ai_text():
    """Generate AI text for taglines, bios, or replies"""
    try:
        data = request.json
        prompt_type = data.get('type', 'tagline')
        context = data.get('context', '')
        
        prompts = {
            'tagline': "Generate a powerful, inspiring company tagline for Mastersolis Infotech, a tech company that builds intelligent software solutions. Make it memorable and futuristic. Return only the tagline, nothing else.",
            'bio': f"Generate a short, fun professional bio (2-3 sentences) for a team member at Mastersolis Infotech. Context: {context}. Make it engaging and highlight their expertise.",
            'reply': f"Generate a warm, professional thank you message in response to this contact form message: '{context}'. Keep it brief and personalized.",
            'service_help': f"As an AI assistant for Mastersolis Infotech, help the user choose the right service based on their need: '{context}'. Be helpful and concise."
        }
        
        prompt = prompts.get(prompt_type, prompts['tagline'])
        
        response = openai.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "system", "content": "You are a helpful AI assistant for Mastersolis Infotech, a cutting-edge technology company."},
                {"role": "user", "content": prompt}
            ],
            max_tokens=150,
            temperature=0.7
        )
        
        generated_text = response.choices[0].message.content.strip()
        
        return jsonify({
            "success": True,
            "text": generated_text
        })
        
    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e),
            "text": "Empowering ideas with intelligent code." if prompt_type == 'tagline' else "Thank you for your message!"
        }), 200  # Return 200 with fallback text

@app.route('/api/contact', methods=['POST'])
def handle_contact():
    """Handle contact form submission"""
    try:
        data = request.json
        name = data.get('name')
        email = data.get('email')
        subject = data.get('subject', '')
        message = data.get('message')
        
        # Generate AI reply
        try:
            response = openai.chat.completions.create(
                model="gpt-3.5-turbo",
                messages=[
                    {"role": "system", "content": "You are a customer service representative for Mastersolis Infotech. Generate a warm, professional thank you message."},
                    {"role": "user", "content": f"Generate a personalized thank you message for {name} who sent this message: '{message}'. Keep it brief (2-3 sentences)."}
                ],
                max_tokens=100,
                temperature=0.7
            )
            ai_reply = response.choices[0].message.content.strip()
        except:
            ai_reply = f"Thank you for reaching out, {name}! We've received your message and our team will get back to you within 24 hours."
        
        # Store in database
        contact = Contact(
            name=name,
            email=email,
            subject=subject,
            message=message,
            ai_reply=ai_reply
        )
        db.session.add(contact)
        db.session.commit()
        
        return jsonify({
            "success": True,
            "message": "Contact form submitted successfully",
            "ai_reply": ai_reply
        })
        
    except Exception as e:
        db.session.rollback()
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500

@app.route('/api/resume', methods=['POST'])
def analyze_resume():
    """Analyze uploaded resume and calculate job fit"""
    try:
        if 'resume' not in request.files:
            return jsonify({
                "success": False,
                "error": "No resume file provided"
            }), 400
        
        file = request.files['resume']
        job_id = request.form.get('job_id')
        name = request.form.get('name', 'Candidate')
        email = request.form.get('email', '')
        phone = request.form.get('phone', '')
        
        # Get job details
        job = Job.query.get(job_id) if job_id else None
        job_title = job.title if job else 'Software Developer'
        
        # Save file
        filename = secure_filename(f"{name}_{datetime.now().timestamp()}_{file.filename}")
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        file.save(filepath)
        
        # Extract text from PDF using pdfplumber
        try:
            with pdfplumber.open(filepath) as pdf:
                resume_text = ""
                for page in pdf.pages:
                    resume_text += page.extract_text() or ""
        except:
            # Fallback to PyPDF2
            try:
                with open(filepath, 'rb') as f:
                    pdf_reader = PdfReader(f)
                    resume_text = ""
                    for page in pdf_reader.pages:
                        resume_text += page.extract_text() or ""
            except:
                return jsonify({
                    "success": False,
                    "error": "Failed to read PDF file"
                }), 400
        
        # Analyze with AI
        try:
            response = openai.chat.completions.create(
                model="gpt-3.5-turbo",
                messages=[
                    {"role": "system", "content": "You are an expert HR AI assistant analyzing resumes for job fit."},
                    {"role": "user", "content": f"""Analyze this resume for the position of {job_title}:

{resume_text[:2000]}

Provide:
1. A brief 2-sentence candidate summary
2. A job fit percentage (0-100)
3. Top 3 strengths (comma-separated)
4. One area for improvement

Format your response as JSON:
{{"summary": "...", "fit_percentage": 85, "strengths": "skill1, skill2, skill3", "improvement": "..."}}"""}
                ],
                max_tokens=300,
                temperature=0.7
            )
            
            ai_response = response.choices[0].message.content.strip()
            # Try to parse JSON from response
            try:
                # Extract JSON from response
                json_start = ai_response.find('{')
                json_end = ai_response.rfind('}') + 1
                if json_start != -1 and json_end > json_start:
                    analysis = json.loads(ai_response[json_start:json_end])
                else:
                    raise ValueError("No JSON found")
            except:
                # Fallback analysis
                analysis = {
                    "summary": "Experienced professional with relevant skills for the position.",
                    "fit_percentage": 75,
                    "strengths": "Technical skills, Communication, Problem-solving",
                    "improvement": "Consider gaining more experience in specific domain areas"
                }
        except:
            analysis = {
                "summary": "Qualified candidate with good potential for the role.",
                "fit_percentage": 70,
                "strengths": "Relevant experience, Good qualifications, Strong background",
                "improvement": "Continue developing specialized skills"
            }
        
        # Store applicant data in database
        applicant = Applicant(
            job_id=job_id if job_id else None,
            name=name,
            email=email,
            phone=phone,
            resume_path=filepath,
            resume_text=resume_text[:5000],  # Store first 5000 chars
            analysis=analysis
        )
        db.session.add(applicant)
        db.session.commit()
        
        return jsonify({
            "success": True,
            "analysis": analysis,
            "message": "Resume analyzed successfully"
        })
        
    except Exception as e:
        db.session.rollback()
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500

@app.route('/api/chat', methods=['POST'])
def chat():
    """Handle chatbot conversations for service selection"""
    try:
        data = request.json
        user_message = data.get('message', '')
        
        response = openai.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "system", "content": """You are a helpful AI assistant for Mastersolis Infotech. 
                Our services include:
                1. Web Development - Custom websites and web applications
                2. Mobile App Development - iOS and Android apps
                3. AI/ML Solutions - Machine learning and AI integration
                4. Cloud Services - Cloud migration and management
                5. UI/UX Design - User interface and experience design
                
                Help users choose the right service based on their needs. Be concise and friendly."""},
                {"role": "user", "content": user_message}
            ],
            max_tokens=150,
            temperature=0.7
        )
        
        bot_reply = response.choices[0].message.content.strip()
        
        return jsonify({
            "success": True,
            "reply": bot_reply
        })
        
    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e),
            "reply": "I'm here to help you find the right service. Could you tell me more about your project needs?"
        }), 200

@app.route('/api/submissions', methods=['GET'])
def get_submissions():
    """Get all contact form submissions (for admin)"""
    try:
        contacts = Contact.query.order_by(Contact.created_at.desc()).limit(50).all()
        data = [contact.to_dict() for contact in contacts]
        
        return jsonify({
            "success": True,
            "submissions": data
        })
    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500

@app.route('/api/applicants', methods=['GET'])
def get_applicants():
    """Get all job applicants (for admin)"""
    try:
        applicants = Applicant.query.order_by(Applicant.created_at.desc()).limit(50).all()
        data = [applicant.to_dict() for applicant in applicants]
        
        return jsonify({
            "success": True,
            "applicants": data
        })
    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500

if __name__ == '__main__':
    port = int(os.getenv('PORT', 5000))
    app.run(debug=True, host='0.0.0.0', port=port)
