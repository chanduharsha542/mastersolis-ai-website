# ⚡ Quick Start Guide

## 🚀 Get Running in 5 Minutes

### Step 1: Install Dependencies

**Backend:**
```bash
cd backend
pip install -r requirements.txt
```

**Frontend:**
```bash
cd frontend
npm install
```

### Step 2: Configure OpenAI API Key

Create `backend/.env` file:
```env
OPENAI_API_KEY=your_api_key_here
PORT=5000
```

Get your API key from: https://platform.openai.com/api-keys

### Step 3: Start Servers

**Option A - Windows (Easy):**
Double-click `start.bat` in the root folder

**Option B - Manual:**

Terminal 1 (Backend):
```bash
cd backend
python app.py
```

Terminal 2 (Frontend):
```bash
cd frontend
npm start
```

### Step 4: Open Browser

Navigate to: http://localhost:3000

---

## 🎯 Test the Features

### 1. Home Page
- Click "Generate New Tagline" button
- See AI create a new company tagline

### 2. About Page
- Click "Generate AI Bio" on any team member
- Watch AI create personalized bios

### 3. Services Page
- Click the chat button (bottom right)
- Ask: "I need a mobile app"
- See AI recommend services

### 4. Careers Page ⭐ (Main Feature)
- Click "Apply Now" on any job
- Fill in your details
- Upload a PDF resume (or create one with `python create_sample_resume.py`)
- Get instant AI job-fit score!

### 5. Contact Page
- Fill out the contact form
- Submit and receive AI-generated thank you message

### 6. Admin Dashboard
- Go to: http://localhost:3000/admin
- Password: `admin123`
- View all submissions and analytics

---

## 🐛 Troubleshooting

**"Module not found" errors:**
```bash
# Backend
cd backend
pip install -r requirements.txt

# Frontend
cd frontend
rm -rf node_modules package-lock.json
npm install
```

**"Port already in use":**
- Close other applications using ports 3000 or 5000
- Or change ports in .env files

**AI features not working:**
- Check if OpenAI API key is set correctly
- Verify you have API credits
- Check backend console for errors

---

## 📝 Important Notes

- **OpenAI API Key Required** - AI features won't work without it
- **PDF Resume** - Use `create_sample_resume.py` to generate a test resume
- **Firebase Optional** - App works without it (uses in-memory storage)
- **Admin Password** - Default is `admin123` (change in Admin.js)

---

## 🎤 For Demo

1. Have both servers running before demo
2. Prepare a sample PDF resume
3. Test each AI feature once
4. Keep browser in full-screen mode
5. Have SETUP.md and DEMO_GUIDE.md open for reference

---

## 📞 Need Help?

Check these files:
- `SETUP.md` - Detailed setup instructions
- `DEMO_GUIDE.md` - Complete demo walkthrough
- `FEATURES.md` - All features explained
- `README.md` - Project overview

---

**You're all set! Good luck with your hackathon! 🚀✨**
