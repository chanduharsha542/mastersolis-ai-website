"""
Automated Setup and Deployment Script for Mastersolis Infotech Website
This script will:
1. Create .env files with placeholder values
2. Install all dependencies
3. Start both backend and frontend servers
4. Provide deployment instructions
"""

import os
import subprocess
import sys
from pathlib import Path

# Colors for terminal output
class Colors:
    HEADER = '\033[95m'
    OKBLUE = '\033[94m'
    OKCYAN = '\033[96m'
    OKGREEN = '\033[92m'
    WARNING = '\033[93m'
    FAIL = '\033[91m'
    ENDC = '\033[0m'
    BOLD = '\033[1m'

def print_header(text):
    print(f"\n{Colors.HEADER}{Colors.BOLD}{'='*60}{Colors.ENDC}")
    print(f"{Colors.HEADER}{Colors.BOLD}{text.center(60)}{Colors.ENDC}")
    print(f"{Colors.HEADER}{Colors.BOLD}{'='*60}{Colors.ENDC}\n")

def print_success(text):
    print(f"{Colors.OKGREEN}✅ {text}{Colors.ENDC}")

def print_error(text):
    print(f"{Colors.FAIL}❌ {text}{Colors.ENDC}")

def print_info(text):
    print(f"{Colors.OKCYAN}ℹ️  {text}{Colors.ENDC}")

def print_warning(text):
    print(f"{Colors.WARNING}⚠️  {text}{Colors.ENDC}")

def create_backend_env():
    """Create backend .env file"""
    print_header("Creating Backend .env File")
    
    backend_env = """# OpenAI API Key - REQUIRED for AI features
OPENAI_API_KEY=sk-your-openai-api-key-here

# Database URL - Leave empty to use SQLite (recommended for demo)
# For PostgreSQL: postgresql://user:password@localhost:5432/mastersolis
DATABASE_URL=

# Flask Environment
FLASK_ENV=development
PORT=5000
"""
    
    env_path = Path("backend/.env")
    if env_path.exists():
        print_warning("Backend .env already exists. Skipping...")
        return
    
    with open(env_path, 'w') as f:
        f.write(backend_env)
    
    print_success("Backend .env created")
    print_info("Please add your OpenAI API key to backend/.env")
    print_info("Get your key from: https://platform.openai.com/api-keys")

def create_frontend_env():
    """Create frontend .env file"""
    print_header("Creating Frontend .env File")
    
    frontend_env = """# Backend API URL
REACT_APP_API_URL=http://localhost:5000
"""
    
    env_path = Path("frontend/.env")
    if env_path.exists():
        print_warning("Frontend .env already exists. Skipping...")
        return
    
    with open(env_path, 'w') as f:
        f.write(frontend_env)
    
    print_success("Frontend .env created")

def install_backend_dependencies():
    """Install Python dependencies"""
    print_header("Installing Backend Dependencies")
    
    try:
        subprocess.run(
            [sys.executable, "-m", "pip", "install", "-r", "backend/requirements.txt"],
            check=True,
            cwd=os.getcwd()
        )
        print_success("Backend dependencies installed")
        return True
    except subprocess.CalledProcessError as e:
        print_error(f"Failed to install backend dependencies: {e}")
        return False

def install_frontend_dependencies():
    """Install Node dependencies"""
    print_header("Installing Frontend Dependencies")
    
    try:
        subprocess.run(
            ["npm", "install"],
            check=True,
            cwd="frontend",
            shell=True
        )
        print_success("Frontend dependencies installed")
        return True
    except subprocess.CalledProcessError as e:
        print_error(f"Failed to install frontend dependencies: {e}")
        return False

def create_deployment_guide():
    """Create deployment instructions"""
    print_header("Creating Deployment Guide")
    
    deployment_guide = """# 🚀 Deployment Instructions

## Prerequisites
- GitHub account
- Render account (https://render.com)
- Vercel account (https://vercel.com)
- OpenAI API key

---

## 📦 Backend Deployment (Render)

### Step 1: Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-github-repo-url>
git push -u origin main
```

### Step 2: Deploy on Render
1. Go to https://render.com/dashboard
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Configure:
   - **Name**: mastersolis-backend
   - **Environment**: Python 3
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `gunicorn app:app`
   - **Root Directory**: `backend`

### Step 3: Add Environment Variables
In Render dashboard, add:
- `OPENAI_API_KEY`: Your OpenAI API key
- `DATABASE_URL`: (Optional) Your PostgreSQL URL from Neon/Supabase
- `FLASK_ENV`: production

### Step 4: Deploy
Click "Create Web Service" and wait for deployment.
Your backend URL will be: `https://mastersolis-backend.onrender.com`

---

## 🎨 Frontend Deployment (Vercel)

### Step 1: Install Vercel CLI (Optional)
```bash
npm install -g vercel
```

### Step 2: Deploy via Vercel Dashboard
1. Go to https://vercel.com/dashboard
2. Click "Add New" → "Project"
3. Import your GitHub repository
4. Configure:
   - **Framework Preset**: Create React App
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `build`

### Step 3: Add Environment Variable
- `REACT_APP_API_URL`: Your Render backend URL

### Step 4: Deploy
Click "Deploy" and wait for build to complete.
Your frontend URL will be: `https://mastersolis.vercel.app`

---

## 🗄️ Database Setup (Optional - For Production)

### Option 1: Neon (Free PostgreSQL)
1. Go to https://neon.tech
2. Create new project
3. Copy connection string
4. Add to Render as `DATABASE_URL`

### Option 2: Supabase (Free PostgreSQL)
1. Go to https://supabase.com
2. Create new project
3. Get connection string from Settings → Database
4. Add to Render as `DATABASE_URL`

### Option 3: SQLite (Default)
- No setup needed
- Works automatically if DATABASE_URL is not set
- Good for demo/testing

---

## ✅ Post-Deployment Checklist

- [ ] Backend is live and accessible
- [ ] Frontend is live and accessible
- [ ] Frontend can connect to backend API
- [ ] OpenAI API key is working
- [ ] Database is connected (if using PostgreSQL)
- [ ] Test all AI features
- [ ] Test resume upload
- [ ] Test admin dashboard

---

## 🔧 Troubleshooting

**Backend not starting:**
- Check Render logs
- Verify all environment variables are set
- Ensure requirements.txt is correct

**Frontend can't connect to backend:**
- Update REACT_APP_API_URL in Vercel
- Check CORS settings in Flask
- Verify backend is running

**Database errors:**
- Check DATABASE_URL format
- Verify PostgreSQL is accessible
- Try using SQLite instead

---

## 📞 Support

Check these files for more help:
- SETUP_POSTGRESQL.md
- DEMO_GUIDE.md
- COMPLETE_PROJECT_SUMMARY.md

---

**Deployment Complete! 🎉**
"""
    
    with open("DEPLOYMENT_GUIDE.md", 'w') as f:
        f.write(deployment_guide)
    
    print_success("Deployment guide created: DEPLOYMENT_GUIDE.md")

def main():
    """Main setup function"""
    print_header("🚀 Mastersolis Infotech - Automated Setup")
    
    print_info("This script will set up your development environment")
    print_info("For deployment, follow the instructions in DEPLOYMENT_GUIDE.md")
    print()
    
    # Create .env files
    create_backend_env()
    create_frontend_env()
    
    # Ask user if they want to install dependencies
    print()
    response = input(f"{Colors.OKCYAN}Install dependencies now? (y/n): {Colors.ENDC}").lower()
    
    if response == 'y':
        # Install dependencies
        backend_success = install_backend_dependencies()
        frontend_success = install_frontend_dependencies()
        
        if backend_success and frontend_success:
            print_success("\n✅ All dependencies installed successfully!")
        else:
            print_warning("\n⚠️  Some dependencies failed to install. Check errors above.")
    else:
        print_info("Skipping dependency installation")
        print_info("Run manually:")
        print_info("  Backend: cd backend && pip install -r requirements.txt")
        print_info("  Frontend: cd frontend && npm install")
    
    # Create deployment guide
    create_deployment_guide()
    
    # Final instructions
    print_header("🎯 Next Steps")
    print()
    print(f"{Colors.BOLD}1. Configure OpenAI API Key:{Colors.ENDC}")
    print("   - Edit backend/.env")
    print("   - Add your OpenAI API key")
    print("   - Get key from: https://platform.openai.com/api-keys")
    print()
    print(f"{Colors.BOLD}2. Start Development Servers:{Colors.ENDC}")
    print("   Terminal 1: cd backend && python app.py")
    print("   Terminal 2: cd frontend && npm start")
    print()
    print(f"{Colors.BOLD}3. Access Application:{Colors.ENDC}")
    print("   Frontend: http://localhost:3000")
    print("   Backend:  http://localhost:5000")
    print()
    print(f"{Colors.BOLD}4. For Deployment:{Colors.ENDC}")
    print("   Read: DEPLOYMENT_GUIDE.md")
    print()
    print_success("Setup complete! 🎉")
    print()

if __name__ == "__main__":
    main()
