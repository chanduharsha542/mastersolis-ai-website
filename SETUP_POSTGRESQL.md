# 🚀 Complete Setup Guide - PostgreSQL Version

## 📋 Prerequisites

- **Node.js** (v16 or higher)
- **Python** (v3.8 or higher)
- **PostgreSQL** (v12 or higher) OR use SQLite for quick start
- **npm** or **yarn**
- **pip**

---

## 🗄️ Database Setup

### Option 1: PostgreSQL (Production)

**Install PostgreSQL:**
- Windows: Download from https://www.postgresql.org/download/windows/
- Mac: `brew install postgresql`
- Linux: `sudo apt-get install postgresql`

**Create Database:**
```bash
# Start PostgreSQL service
# Windows: Services app
# Mac: brew services start postgresql
# Linux: sudo service postgresql start

# Create database
psql -U postgres
CREATE DATABASE mastersolis;
\q
```

**Get Connection URL:**
```
postgresql://postgres:your_password@localhost:5432/mastersolis
```

### Option 2: SQLite (Quick Start - Recommended for Demo)

No setup needed! Just leave `DATABASE_URL` empty in `.env` and the app will use SQLite automatically.

### Option 3: Cloud PostgreSQL (Deployment)

**Neon (Free):**
1. Go to https://neon.tech
2. Create account and new project
3. Copy connection string

**Supabase (Free):**
1. Go to https://supabase.com
2. Create project
3. Get connection string from Settings > Database

---

## 🔧 Backend Setup

### 1. Navigate to backend
```bash
cd backend
```

### 2. Create virtual environment
```bash
python -m venv venv

# Activate
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate
```

### 3. Install dependencies
```bash
pip install -r requirements.txt
```

### 4. Configure environment variables

Create `.env` file in backend directory:

**For PostgreSQL:**
```env
OPENAI_API_KEY=your_openai_api_key_here
DATABASE_URL=postgresql://postgres:password@localhost:5432/mastersolis
FLASK_ENV=development
PORT=5000
```

**For SQLite (Quick Start):**
```env
OPENAI_API_KEY=your_openai_api_key_here
# DATABASE_URL is optional - will use SQLite if not set
FLASK_ENV=development
PORT=5000
```

**Get OpenAI API Key:**
- Go to https://platform.openai.com/api-keys
- Create new secret key
- Copy and paste into `.env`

### 5. Start backend server
```bash
python app.py
```

**Expected Output:**
```
✅ Database tables created successfully
✅ Default admin created (username: admin, password: admin123)
✅ Sample services added
✅ Sample jobs added
 * Running on http://127.0.0.1:5000
```

Backend is now running at `http://localhost:5000`

---

## 🎨 Frontend Setup

### 1. Navigate to frontend
```bash
cd frontend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables

Create `.env` file in frontend directory:
```env
REACT_APP_API_URL=http://localhost:5000
```

### 4. Start development server
```bash
npm start
```

Frontend will open at `http://localhost:3000`

---

## 🎯 Quick Start (Both Servers)

### Terminal 1 - Backend
```bash
cd backend
python app.py
```

### Terminal 2 - Frontend
```bash
cd frontend
npm start
```

### Or use the startup script (Windows)
```bash
# Double-click start.bat
# Or run from command line:
start.bat
```

---

## 🧪 Testing the Application

### 1. Home Page
- Visit `http://localhost:3000`
- Click "Generate New Tagline" → AI generates content

### 2. About Page
- Click "Generate AI Bio" on team members

### 3. Services Page
- Click chat button (bottom right)
- Ask: "I need a mobile app"

### 4. Projects Page ⭐ NEW
- View portfolio projects
- Click "AI Summarize" on any project
- Filter by tags (Web Dev, AI, Mobile, etc.)

### 5. Careers Page ⭐ MAIN FEATURE
- View job listings from database
- Click "Apply Now"
- Upload PDF resume
- Get instant AI job-fit score!

### 6. Blog Page ⭐ NEW
- Read blog posts
- Click "AI Summarize" for quick summaries

### 7. Contact Page
- Submit contact form
- Receive AI-generated thank you message

### 8. Admin Dashboard
- Go to `/admin`
- Login: `admin` / `admin123`
- View submissions and applicants
- See AI analytics

---

## 📊 Database Tables

The app automatically creates these tables:

- **services** - Company services
- **jobs** - Job openings
- **applicants** - Resume submissions with AI analysis
- **contacts** - Contact form submissions
- **projects** - Portfolio projects
- **blogs** - Blog posts
- **admins** - Admin users
- **site_analytics** - Page visit tracking

---

## 🔌 API Endpoints

### AI Endpoints
- `POST /api/ai-text` - Generate AI content
- `POST /api/chat` - Chatbot conversations

### Content Management
- `GET/POST/PUT/DELETE /api/services` - Services CRUD
- `GET/POST/PUT/DELETE /api/jobs` - Jobs CRUD
- `GET/POST/PUT/DELETE /api/projects` - Projects CRUD
- `GET/POST/PUT/DELETE /api/blogs` - Blogs CRUD

### User Interactions
- `POST /api/contact` - Contact form
- `POST /api/resume` - Resume upload & analysis
- `POST /api/projects/:id/summarize` - AI project summary
- `POST /api/blogs/:id/summarize` - AI blog summary

### Admin
- `GET /api/submissions` - Get contact submissions
- `GET /api/applicants` - Get job applicants

---

## 🐛 Troubleshooting

### Backend Issues

**"Module not found"**
```bash
pip install -r requirements.txt
```

**"Database connection error"**
- Check PostgreSQL is running
- Verify DATABASE_URL in `.env`
- Or use SQLite (remove DATABASE_URL)

**"OpenAI API error"**
- Check API key is correct
- Verify you have credits
- Check internet connection

### Frontend Issues

**"Module not found"**
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```

**"CORS error"**
- Verify backend is running
- Check REACT_APP_API_URL in `.env`

### Database Issues

**"Table doesn't exist"**
- Delete `mastersolis.db` (if using SQLite)
- Restart backend - tables auto-create

**"Can't connect to PostgreSQL"**
- Check PostgreSQL service is running
- Verify connection string
- Try SQLite instead (easier for demo)

---

## 📦 Deployment

### Frontend (Vercel)
```bash
cd frontend
npm run build

# Deploy
vercel
```

### Backend (Render)
1. Push code to GitHub
2. Connect to Render
3. Set environment variables:
   - `OPENAI_API_KEY`
   - `DATABASE_URL` (use Neon/Supabase)
4. Deploy

### Database (Neon/Supabase)
1. Create cloud PostgreSQL instance
2. Get connection string
3. Update `DATABASE_URL` in backend

---

## 🎤 Demo Checklist

- [ ] Backend running (check `http://localhost:5000`)
- [ ] Frontend running (check `http://localhost:3000`)
- [ ] OpenAI API key configured
- [ ] Sample resume PDF ready
- [ ] Test all AI features once
- [ ] Database has sample data

---

## 🔑 Default Credentials

**Admin Dashboard:**
- Username: `admin`
- Password: `admin123`

**Database:**
- SQLite: `mastersolis.db` (auto-created)
- PostgreSQL: Configure in `.env`

---

## 💡 Key Features

✅ **PostgreSQL/SQLite Database** - Full CRUD operations  
✅ **8 Pages** - Home, About, Services, Projects, Careers, Blog, Contact, Admin  
✅ **5+ AI Features** - Resume scoring, content generation, chatbot, summaries  
✅ **Admin Dashboard** - Manage all content  
✅ **Beautiful UI** - Glass-morphism, animations, dark mode  
✅ **Fully Responsive** - Mobile to desktop  

---

## 📝 Sample Data

The app automatically creates:
- 3 sample services
- 2 sample jobs
- 1 admin user

You can add more through the Admin Dashboard or API.

---

## 🚀 Production Deployment

### Environment Variables

**Backend (.env):**
```
OPENAI_API_KEY=sk-...
DATABASE_URL=postgresql://...
FLASK_ENV=production
PORT=5000
```

**Frontend (.env):**
```
REACT_APP_API_URL=https://your-backend.render.com
```

### Build Commands

**Frontend:**
```bash
npm run build
```

**Backend:**
```bash
gunicorn app:app
```

---

## 🎯 Next Steps

1. **Customize Content** - Add your own services, jobs, projects
2. **Configure Email** - Add SMTP for email notifications
3. **Add Analytics** - Integrate Google Analytics
4. **Enhance Admin** - Add more management features
5. **Deploy** - Push to production

---

## 📞 Support

**Check these files:**
- `README.md` - Project overview
- `DEMO_GUIDE.md` - Presentation guide
- `FEATURES.md` - Complete feature list
- `HACKATHON_SUMMARY.md` - Project summary

**Common Commands:**
```bash
# Backend
cd backend
python app.py

# Frontend
cd frontend
npm start

# Install dependencies
pip install -r requirements.txt
npm install
```

---

**You're all set! 🎉 The app is now fully functional with database integration!**
