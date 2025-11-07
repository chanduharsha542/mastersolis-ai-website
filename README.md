# AI-Powered Company Website - Mastersolis Infotech

## 🎯 Project Overview
A complete, production-ready company website with AI integration, database connectivity, and full admin features. Built for hackathon with focus on AI-powered resume screening, content management, and dynamic user experiences.

## ⚙️ Tech Stack
- **Frontend**: React 18 + TailwindCSS + Framer-Motion
- **Backend**: Flask + SQLAlchemy ORM
- **Database**: PostgreSQL / SQLite (dual support)
- **AI**: OpenAI GPT-3.5/4 API
- **PDF Processing**: pdfplumber + PyPDF2

## 🚀 Quick Start

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

### Backend Setup
```bash
cd backend
pip install -r requirements.txt
python app.py
```

## 📁 Project Structure
```
├── frontend/          # React application
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── utils/
│   │   └── App.js
│   └── package.json
├── backend/           # Flask API
│   ├── app.py
│   ├── requirements.txt
│   └── utils/
└── README.md
```

## 🔑 Environment Variables

### Backend (.env)
```
OPENAI_API_KEY=your_openai_api_key
FIREBASE_CONFIG=your_firebase_config_json
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000
REACT_APP_FIREBASE_CONFIG=your_firebase_config
```

## 🎨 Key Features

### 8 Complete Pages
1. **Home Page** - AI-generated tagline with animated hero section
2. **About Page** - Team bios and company timeline with AI generation
3. **Services Page** - Interactive AI chatbot for service selection
4. **Projects Page** ⭐ NEW - Portfolio with AI summaries and tag filtering
5. **Careers Page** ⭐ MAIN - Resume upload with AI job-fit scoring
6. **Blog Page** ⭐ NEW - Blog posts with AI summaries
7. **Contact Page** - Form with AI-generated responses
8. **Admin Dashboard** - Full CRUD for all content + analytics

### Database Integration
- **PostgreSQL/SQLite** - Dual database support
- **8 Tables** - Services, Jobs, Applicants, Contacts, Projects, Blogs, Admins, Analytics
- **Auto-initialization** - Tables create automatically with sample data
- **Full CRUD** - Complete content management through admin panel

### AI Features (5+)
1. **Resume Analysis** - Job-fit percentage scoring
2. **Content Generation** - Taglines and team bios
3. **Chatbot** - Service recommendations
4. **Project Summaries** - AI-powered project descriptions
5. **Blog Summaries** - Quick content digests
6. **Smart Responses** - Personalized contact replies

## 🎤 Demo Strategy
1. Show AI tagline generation on Home page
2. Upload resume on Careers page → instant AI scoring
3. Highlight design polish and AI interactivity

## 📦 Deployment
- **Frontend**: Vercel
- **Backend**: Render/Railway

## 🏆 Winning Features
- **Real AI Integration** - OpenAI GPT-3.5 API (not mock data)
- **Database-Driven** - PostgreSQL/SQLite with full CRUD
- **Resume Scoring** - AI job-fit analysis with percentage
- **Admin Dashboard** - Complete content management
- **Multiple AI Features** - 5+ different AI implementations
- **Beautiful UI** - Glass-morphism with smooth animations
- **Dark/Light Mode** - Complete theme support
- **Fully Responsive** - Mobile-first design
- **Production Ready** - Deployment configurations included

## 📚 Documentation
- **SETUP_POSTGRESQL.md** - Complete database setup guide
- **DEMO_GUIDE.md** - 5-minute presentation script
- **FEATURES.md** - Detailed feature documentation
- **COMPLETE_PROJECT_SUMMARY.md** - Full project overview
- **QUICKSTART.md** - Fast setup guide

## 🎯 Admin Credentials
- **Username**: admin
- **Password**: admin123

## 📊 Project Stats
- **8 Pages** - All fully functional
- **10+ API Endpoints** - Complete REST API
- **8 Database Tables** - Full schema
- **5+ AI Features** - Real OpenAI integration
- **4,700+ Lines of Code** - Production quality
- **34+ Files Created** - Complete solution
