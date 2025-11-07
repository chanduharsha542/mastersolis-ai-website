# 📁 Project Structure

```
atria-hackathon/
│
├── frontend/                          # React Frontend Application
│   ├── public/
│   │   ├── index.html                # Main HTML file
│   │   └── manifest.json             # PWA manifest
│   │
│   ├── src/
│   │   ├── components/               # Reusable components
│   │   │   ├── Navbar.js            # Navigation bar with theme toggle
│   │   │   └── Footer.js            # Footer with links and info
│   │   │
│   │   ├── pages/                    # Page components
│   │   │   ├── Home.js              # Landing page with AI tagline
│   │   │   ├── About.js             # About page with team & timeline
│   │   │   ├── Services.js          # Services with AI chatbot
│   │   │   ├── Careers.js           # Jobs with AI resume scoring ⭐
│   │   │   ├── Contact.js           # Contact form with AI responses
│   │   │   └── Admin.js             # Admin dashboard
│   │   │
│   │   ├── context/                  # React Context
│   │   │   └── ThemeContext.js      # Dark/Light mode management
│   │   │
│   │   ├── utils/                    # Utility functions
│   │   │   └── api.js               # API client for backend calls
│   │   │
│   │   ├── App.js                    # Main app component with routing
│   │   ├── index.js                  # React entry point
│   │   └── index.css                 # Global styles with Tailwind
│   │
│   ├── package.json                  # Frontend dependencies
│   ├── tailwind.config.js            # Tailwind CSS configuration
│   ├── postcss.config.js             # PostCSS configuration
│   └── .env.example                  # Environment variables template
│
├── backend/                           # Flask Backend Application
│   ├── app.py                        # Main Flask application
│   │   ├── /                         # Health check endpoint
│   │   ├── /api/ai-text             # AI text generation
│   │   ├── /api/contact             # Contact form submission
│   │   ├── /api/resume              # Resume analysis ⭐
│   │   ├── /api/chat                # Chatbot endpoint
│   │   ├── /api/submissions         # Get contact submissions
│   │   └── /api/applicants          # Get job applicants
│   │
│   ├── requirements.txt              # Python dependencies
│   ├── Procfile                      # Deployment configuration
│   ├── runtime.txt                   # Python version
│   └── .env.example                  # Environment variables template
│
├── README.md                          # Project overview
├── SETUP.md                          # Detailed setup instructions
├── QUICKSTART.md                     # Quick start guide
├── DEMO_GUIDE.md                     # Demo presentation guide
├── FEATURES.md                       # Complete features list
├── PROJECT_STRUCTURE.md              # This file
├── .gitignore                        # Git ignore rules
├── start.bat                         # Windows startup script
└── create_sample_resume.py           # Sample resume generator
```

---

## 📄 File Descriptions

### Frontend Files

**Components:**
- `Navbar.js` - Responsive navigation with mobile menu, theme toggle, and active link highlighting
- `Footer.js` - Footer with company info, social links, and contact details

**Pages:**
- `Home.js` - Hero section, AI tagline generator, services grid, testimonials carousel, stats
- `About.js` - Mission/vision, values, team profiles with AI bios, animated timeline
- `Services.js` - Service cards, process flow, floating AI chatbot with real-time chat
- `Careers.js` - Job listings, application modal, resume upload, AI scoring system ⭐
- `Contact.js` - Contact form, info cards, FAQ, AI-generated responses
- `Admin.js` - Dashboard with stats, submissions table, applicants list, analytics

**Context:**
- `ThemeContext.js` - Global theme state management (dark/light mode)

**Utils:**
- `api.js` - Axios-based API client with all backend endpoints

**Styles:**
- `index.css` - TailwindCSS imports, custom components, animations

**Config:**
- `tailwind.config.js` - Custom colors, animations, keyframes
- `package.json` - Dependencies: React, Framer Motion, TailwindCSS, Axios

### Backend Files

**Main Application:**
- `app.py` - Flask server with 7 API endpoints, OpenAI integration, Firebase support

**Dependencies:**
- `requirements.txt` - Flask, OpenAI, PyPDF2, Firebase Admin, etc.

**Deployment:**
- `Procfile` - Gunicorn configuration for production
- `runtime.txt` - Python version specification

### Documentation Files

**Setup & Usage:**
- `README.md` - Project overview, tech stack, features summary
- `SETUP.md` - Step-by-step setup instructions for both frontend and backend
- `QUICKSTART.md` - 5-minute quick start guide
- `DEMO_GUIDE.md` - Complete demo presentation script with timing

**Technical:**
- `FEATURES.md` - Detailed feature list with implementation details
- `PROJECT_STRUCTURE.md` - This file - project organization

### Utility Files

**Scripts:**
- `start.bat` - Windows batch script to start both servers
- `create_sample_resume.py` - Generate test PDF resume

**Configuration:**
- `.gitignore` - Ignore node_modules, venv, .env, etc.
- `.env.example` - Template for environment variables

---

## 🔗 Data Flow

```
User Browser
    ↓
React Frontend (localhost:3000)
    ↓
API Calls (axios)
    ↓
Flask Backend (localhost:5000)
    ↓
OpenAI API (AI Processing)
    ↓
Firebase (Optional Storage)
    ↓
Response to Frontend
    ↓
Display to User
```

---

## 🎨 Component Hierarchy

```
App.js
├── ThemeProvider
│   ├── Navbar
│   ├── Routes
│   │   ├── Home
│   │   ├── About
│   │   ├── Services
│   │   │   └── ChatBot (floating)
│   │   ├── Careers
│   │   │   └── ApplicationModal
│   │   ├── Contact
│   │   └── Admin
│   └── Footer
```

---

## 🔌 API Endpoints

| Method | Endpoint | Purpose | AI Used |
|--------|----------|---------|---------|
| GET | `/` | Health check | ❌ |
| POST | `/api/ai-text` | Generate text | ✅ GPT-3.5 |
| POST | `/api/contact` | Submit contact | ✅ GPT-3.5 |
| POST | `/api/resume` | Analyze resume | ✅ GPT-3.5 |
| POST | `/api/chat` | Chatbot | ✅ GPT-3.5 |
| GET | `/api/submissions` | Get contacts | ❌ |
| GET | `/api/applicants` | Get applicants | ❌ |

---

## 📦 Dependencies

### Frontend (package.json)
```json
{
  "react": "^18.2.0",
  "react-router-dom": "^6.20.0",
  "framer-motion": "^10.16.5",
  "axios": "^1.6.2",
  "lucide-react": "^0.294.0",
  "tailwindcss": "^3.3.6"
}
```

### Backend (requirements.txt)
```
Flask==3.0.0
Flask-CORS==4.0.0
openai==1.3.0
PyPDF2==3.0.1
firebase-admin==6.3.0
gunicorn==21.2.0
```

---

## 🎯 Key Features by File

**Home.js:**
- AI tagline generation
- Animated hero section
- Testimonials carousel

**About.js:**
- AI team bio generation
- Animated timeline
- Company values

**Services.js:**
- AI chatbot integration
- Service recommendations
- Real-time chat

**Careers.js:** ⭐
- Resume upload
- AI job-fit scoring
- Percentage calculation
- Detailed analysis

**Contact.js:**
- Form submission
- AI thank you messages
- FAQ section

**Admin.js:**
- Authentication
- Data visualization
- Analytics dashboard

---

## 🚀 Build & Deploy

**Frontend Build:**
```bash
cd frontend
npm run build
# Output: frontend/build/
```

**Backend Deploy:**
```bash
# Uses Procfile and runtime.txt
# Deploy to Render/Railway/Heroku
```

---

## 📊 File Sizes (Approximate)

- Total Frontend: ~2 MB (with node_modules: ~200 MB)
- Total Backend: ~500 KB (with venv: ~50 MB)
- Documentation: ~100 KB
- Total Project: ~2.5 MB (without dependencies)

---

## 🔐 Environment Variables

**Frontend (.env):**
```
REACT_APP_API_URL=http://localhost:5000
```

**Backend (.env):**
```
OPENAI_API_KEY=sk-...
FIREBASE_CREDENTIALS_PATH=firebase-credentials.json
PORT=5000
```

---

This structure ensures clean separation of concerns, easy maintenance, and scalability! 🎯
