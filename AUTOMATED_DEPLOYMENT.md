# 🚀 Automated Deployment Guide

## Complete Step-by-Step Deployment Process

---

## 📋 Prerequisites Checklist

Before deploying, ensure you have:

- [ ] **GitHub Account** - https://github.com
- [ ] **Render Account** - https://render.com (for backend)
- [ ] **Vercel Account** - https://vercel.com (for frontend)
- [ ] **OpenAI API Key** - https://platform.openai.com/api-keys
- [ ] **Git Installed** - Check with `git --version`
- [ ] **Code Pushed to GitHub** - Your repository URL

---

## 🔧 Step 1: Prepare Your Code

### 1.1 Initialize Git Repository (if not done)
```bash
cd "c:\Users\chand\Downloads\dt projects\atria hackathon"
git init
git add .
git commit -m "Initial commit - Mastersolis AI Website"
```

### 1.2 Create GitHub Repository
1. Go to https://github.com/new
2. Repository name: `mastersolis-ai-website`
3. Make it **Public** or **Private**
4. **Don't** initialize with README (we have one)
5. Click "Create repository"

### 1.3 Push to GitHub
```bash
git remote add origin https://github.com/YOUR_USERNAME/mastersolis-ai-website.git
git branch -M main
git push -u origin main
```

---

## 🗄️ Step 2: Setup Database (Optional but Recommended)

### Option A: Neon (Recommended - Free PostgreSQL)

1. **Sign Up**: Go to https://neon.tech
2. **Create Project**:
   - Click "Create Project"
   - Name: `mastersolis-db`
   - Region: Choose closest to you
   - Click "Create"

3. **Get Connection String**:
   - Copy the connection string shown
   - Format: `postgresql://user:password@host/database`
   - Save this for later

### Option B: Supabase (Alternative - Free PostgreSQL)

1. **Sign Up**: Go to https://supabase.com
2. **Create Project**:
   - Organization: Create new or use existing
   - Name: `mastersolis`
   - Database Password: Create strong password
   - Region: Choose closest
   - Click "Create new project"

3. **Get Connection String**:
   - Go to Settings → Database
   - Find "Connection string" → "URI"
   - Copy the connection string
   - Replace `[YOUR-PASSWORD]` with your password

### Option C: SQLite (Easiest - For Demo)

- **No setup needed!**
- Database file creates automatically
- Good for testing and demos
- Not recommended for production

---

## 🔴 Step 3: Deploy Backend to Render

### 3.1 Create Web Service

1. **Login to Render**: https://dashboard.render.com
2. **New Web Service**:
   - Click "New +" button
   - Select "Web Service"

3. **Connect Repository**:
   - Click "Connect account" (if first time)
   - Authorize GitHub
   - Find your repository: `mastersolis-ai-website`
   - Click "Connect"

### 3.2 Configure Service

Fill in these settings:

**Basic Settings:**
- **Name**: `mastersolis-backend`
- **Region**: Choose closest to you
- **Branch**: `main`
- **Root Directory**: `backend`

**Build & Deploy:**
- **Runtime**: `Python 3`
- **Build Command**: `pip install -r requirements.txt`
- **Start Command**: `gunicorn app:app`

**Instance Type:**
- Select **Free** (for demo/testing)

### 3.3 Add Environment Variables

Click "Advanced" → "Add Environment Variable"

Add these variables:

| Key | Value | Notes |
|-----|-------|-------|
| `OPENAI_API_KEY` | `sk-...` | Your OpenAI API key |
| `DATABASE_URL` | `postgresql://...` | From Neon/Supabase (optional) |
| `FLASK_ENV` | `production` | Production mode |
| `PYTHON_VERSION` | `3.11.0` | Python version |

**Important**: If using SQLite, leave `DATABASE_URL` empty!

### 3.4 Deploy

1. Click "Create Web Service"
2. Wait for deployment (3-5 minutes)
3. Watch the logs for any errors
4. Once complete, you'll see: **"Your service is live 🎉"**

### 3.5 Get Backend URL

Your backend will be at:
```
https://mastersolis-backend.onrender.com
```

**Test it**: Visit the URL - you should see:
```json
{
  "message": "Mastersolis Infotech API",
  "status": "running",
  "database": "Connected"
}
```

---

## 🔵 Step 4: Deploy Frontend to Vercel

### 4.1 Install Vercel CLI (Optional)

```bash
npm install -g vercel
```

### 4.2 Deploy via Vercel Dashboard (Recommended)

1. **Login to Vercel**: https://vercel.com/dashboard
2. **Import Project**:
   - Click "Add New..." → "Project"
   - Click "Import Git Repository"
   - Find your GitHub repo: `mastersolis-ai-website`
   - Click "Import"

### 4.3 Configure Project

**Framework Preset**: 
- Select `Create React App`

**Root Directory**:
- Click "Edit"
- Set to: `frontend`
- Click "Continue"

**Build Settings**:
- **Build Command**: `npm run build`
- **Output Directory**: `build`
- **Install Command**: `npm install`

### 4.4 Add Environment Variables

Click "Environment Variables" and add:

| Name | Value |
|------|-------|
| `REACT_APP_API_URL` | `https://mastersolis-backend.onrender.com` |

**Important**: Use your actual Render backend URL!

### 4.5 Deploy

1. Click "Deploy"
2. Wait for build (2-3 minutes)
3. Watch the build logs
4. Once complete: **"Deployment Ready"**

### 4.6 Get Frontend URL

Your frontend will be at:
```
https://mastersolis-ai-website.vercel.app
```

Or a custom domain like:
```
https://mastersolis.vercel.app
```

---

## ✅ Step 5: Verify Deployment

### 5.1 Test Backend

Visit: `https://mastersolis-backend.onrender.com`

Expected response:
```json
{
  "message": "Mastersolis Infotech API",
  "status": "running",
  "database": "Connected",
  "endpoints": [...]
}
```

### 5.2 Test Frontend

Visit: `https://mastersolis-ai-website.vercel.app`

You should see:
- ✅ Beautiful homepage loads
- ✅ Navigation works
- ✅ Dark/Light mode toggle works

### 5.3 Test AI Features

1. **Home Page**: Click "Generate New Tagline"
   - Should generate AI content
   - If fails: Check OpenAI API key in Render

2. **Services Page**: Click chat button
   - Should open chatbot
   - Type a message
   - Should get AI response

3. **Careers Page**: Upload a resume
   - Should analyze and show job-fit %
   - If fails: Check backend logs in Render

4. **Contact Page**: Submit form
   - Should get AI-generated thank you
   - Check database for submission

### 5.4 Test Admin Dashboard

1. Go to: `/admin`
2. Login:
   - Username: `admin`
   - Password: `admin123`
3. Check:
   - ✅ Can view submissions
   - ✅ Can view applicants
   - ✅ Stats display correctly

---

## 🔧 Step 6: Post-Deployment Configuration

### 6.1 Update Frontend Environment (if needed)

If you need to change the backend URL:

1. Go to Vercel Dashboard
2. Select your project
3. Go to Settings → Environment Variables
4. Edit `REACT_APP_API_URL`
5. Redeploy: Deployments → Click "..." → "Redeploy"

### 6.2 Update Backend Environment (if needed)

If you need to change environment variables:

1. Go to Render Dashboard
2. Select your service
3. Go to Environment
4. Edit variables
5. Service will auto-redeploy

### 6.3 Setup Custom Domain (Optional)

**For Frontend (Vercel):**
1. Go to Settings → Domains
2. Add your domain
3. Follow DNS configuration instructions

**For Backend (Render):**
1. Go to Settings → Custom Domains
2. Add your domain
3. Update DNS records

---

## 🐛 Troubleshooting

### Backend Issues

**"Application failed to start"**
- Check Render logs
- Verify all dependencies in requirements.txt
- Check Python version matches

**"Database connection error"**
- Verify DATABASE_URL is correct
- Check PostgreSQL is accessible
- Try removing DATABASE_URL to use SQLite

**"OpenAI API error"**
- Verify API key is correct
- Check you have credits
- Test key at https://platform.openai.com

### Frontend Issues

**"Failed to fetch"**
- Check REACT_APP_API_URL is correct
- Verify backend is running
- Check CORS settings in Flask

**Build fails**
- Check all dependencies in package.json
- Verify Node version compatibility
- Check for syntax errors in code

**Blank page**
- Check browser console for errors
- Verify build completed successfully
- Check environment variables

### Database Issues

**"Table doesn't exist"**
- Backend auto-creates tables on first run
- Check backend logs for errors
- Verify DATABASE_URL format

**"Connection timeout"**
- Check database is running
- Verify connection string
- Check firewall/network settings

---

## 📊 Monitoring & Logs

### Render (Backend)

**View Logs:**
1. Go to your service
2. Click "Logs" tab
3. See real-time logs

**Metrics:**
- CPU usage
- Memory usage
- Request count

### Vercel (Frontend)

**View Deployments:**
1. Go to your project
2. Click "Deployments"
3. See build logs and status

**Analytics:**
- Page views
- Performance metrics
- Error tracking

---

## 🔄 Redeployment

### Update Backend

```bash
# Make changes to backend code
git add backend/
git commit -m "Update backend"
git push

# Render auto-deploys on push
```

### Update Frontend

```bash
# Make changes to frontend code
git add frontend/
git commit -m "Update frontend"
git push

# Vercel auto-deploys on push
```

---

## 🎯 Final URLs

After successful deployment, you'll have:

**Frontend (Public Website):**
```
https://mastersolis-ai-website.vercel.app
```

**Backend (API):**
```
https://mastersolis-backend.onrender.com
```

**Admin Dashboard:**
```
https://mastersolis-ai-website.vercel.app/admin
```

---

## 📝 Deployment Checklist

- [ ] Code pushed to GitHub
- [ ] Database created (Neon/Supabase) or using SQLite
- [ ] Backend deployed to Render
- [ ] Environment variables set in Render
- [ ] Backend is live and accessible
- [ ] Frontend deployed to Vercel
- [ ] Environment variables set in Vercel
- [ ] Frontend is live and accessible
- [ ] Frontend can connect to backend
- [ ] All AI features working
- [ ] Resume upload working
- [ ] Admin dashboard accessible
- [ ] Custom domain configured (optional)

---

## 🎉 Success!

Your AI-powered company website is now live!

**Share these URLs:**
- Website: `https://mastersolis-ai-website.vercel.app`
- API: `https://mastersolis-backend.onrender.com`

**For Demo:**
1. Show homepage with AI tagline
2. Demo resume upload on Careers page
3. Show AI chatbot on Services page
4. Display admin dashboard

---

## 📞 Support

**Documentation:**
- SETUP_POSTGRESQL.md - Local setup
- DEMO_GUIDE.md - Presentation guide
- COMPLETE_PROJECT_SUMMARY.md - Full overview

**Common Issues:**
- Check Render logs for backend errors
- Check Vercel build logs for frontend errors
- Verify all environment variables are set
- Test API endpoints directly

---

**Deployment Complete! 🚀**

*Your AI-powered website is now live and ready to impress!*
