from models import db, Service, Job, Admin
import os

def init_database(app):
    """Initialize database and create tables"""
    with app.app_context():
        db.create_all()
        print("✅ Database tables created successfully")
        
        # Create default admin if not exists
        admin = Admin.query.filter_by(username='admin').first()
        if not admin:
            admin = Admin(username='admin', email='admin@mastersolis.com')
            admin.set_password('admin123')
            db.session.add(admin)
            db.session.commit()
            print("✅ Default admin created (username: admin, password: admin123)")
        
        # Add sample services if table is empty
        if Service.query.count() == 0:
            sample_services = [
                Service(
                    title='Web Development',
                    description='Custom websites and web applications built with modern technologies.',
                    icon='Code',
                    color='from-blue-500 to-cyan-500',
                    features=['Responsive Design', 'Progressive Web Apps', 'E-commerce Solutions', 'CMS Integration'],
                    technologies=['React', 'Vue', 'Angular', 'Node.js']
                ),
                Service(
                    title='Mobile App Development',
                    description='Native and cross-platform mobile applications for iOS and Android.',
                    icon='Smartphone',
                    color='from-purple-500 to-pink-500',
                    features=['iOS & Android Apps', 'Cross-platform Solutions', 'App Store Optimization', 'Push Notifications'],
                    technologies=['React Native', 'Flutter', 'Swift', 'Kotlin']
                ),
                Service(
                    title='AI/ML Solutions',
                    description='Intelligent systems powered by machine learning and artificial intelligence.',
                    icon='Brain',
                    color='from-green-500 to-emerald-500',
                    features=['Predictive Analytics', 'Natural Language Processing', 'Computer Vision', 'Recommendation Systems'],
                    technologies=['TensorFlow', 'PyTorch', 'OpenAI', 'Scikit-learn']
                ),
            ]
            db.session.add_all(sample_services)
            db.session.commit()
            print("✅ Sample services added")
        
        # Add sample jobs if table is empty
        if Job.query.count() == 0:
            sample_jobs = [
                Job(
                    title='Senior Full Stack Developer',
                    department='Engineering',
                    location='Remote / San Francisco, CA',
                    type='Full-time',
                    salary='$120k - $180k',
                    description='We\'re looking for an experienced full stack developer to join our engineering team.',
                    requirements=['5+ years of experience with React and Node.js', 'Strong understanding of system design', 'Experience with cloud platforms (AWS/Azure)', 'Excellent problem-solving skills'],
                    benefits=['Health Insurance', 'Remote Work', '401(k)', 'Unlimited PTO'],
                    color='from-blue-500 to-cyan-500',
                    is_active=True
                ),
                Job(
                    title='AI/ML Engineer',
                    department='AI Research',
                    location='Hybrid / New York, NY',
                    type='Full-time',
                    salary='$140k - $200k',
                    description='Join our AI team to build cutting-edge machine learning solutions.',
                    requirements=['MS/PhD in Computer Science or related field', 'Experience with TensorFlow or PyTorch', 'Strong Python programming skills', 'Published research is a plus'],
                    benefits=['Health Insurance', 'Stock Options', 'Learning Budget', 'Gym Membership'],
                    color='from-purple-500 to-pink-500',
                    is_active=True
                ),
            ]
            db.session.add_all(sample_jobs)
            db.session.commit()
            print("✅ Sample jobs added")

def get_database_url():
    """Get database URL from environment or use SQLite as fallback"""
    database_url = os.getenv('DATABASE_URL')
    
    if database_url:
        # Fix for Heroku postgres URL
        if database_url.startswith('postgres://'):
            database_url = database_url.replace('postgres://', 'postgresql://', 1)
        return database_url
    else:
        # Use SQLite for local development
        return 'sqlite:///mastersolis.db'
