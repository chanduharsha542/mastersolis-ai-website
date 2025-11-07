# 🚀 Setup Instructions - Mastersolis Infotech Website

## Prerequisites
- Node.js (v16 or higher)
- Python (v3.8 or higher)
- npm or yarn
- pip

## 🔧 Backend Setup

### 1. Navigate to backend directory
```bash
cd backend
```

### 2. Create virtual environment (recommended)
```bash
python -m venv venv

# Activate virtual environment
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
Create a `.env` file in the backend directory:
```env
OPENAI_API_KEY=your_openai_api_key_here
FIREBASE_CREDENTIALS_PATH=firebase-credentials.json
FLASK_ENV=development
PORT=5000
```

**Important:** Get your OpenAI API key from https://platform.openai.com/api-keys

### 5. (Optional) Firebase Setup
If you want to use Firebase for data storage:
1. Go to https://console.firebase.google.com/
2. Create a new project
3. Generate a service account key (Project Settings > Service Accounts)
4. Download the JSON file and save it as `firebase-credentials.json` in the backend directory

**Note:** The app works without Firebase using in-memory storage for demo purposes.

### 6. Start the backend server
```bash
python app.py
```

Backend should now be running at `http://localhost:5000`

---

## 🎨 Frontend Setup

### 1. Navigate to frontend directory
```bash
cd frontend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables
Create a `.env` file in the frontend directory:
```env
REACT_APP_API_URL=http://localhost:5000
```

If using Firebase (optional):
```env
REACT_APP_FIREBASE_API_KEY=your_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
REACT_APP_FIREBASE_APP_ID=your_app_id
```

### 4. Start the development server
```bash
npm start
```

Frontend should now be running at `http://localhost:3000`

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

---

## 🧪 Testing the Features

### 1. Home Page
- Visit `http://localhost:3000`
- Click "Generate New Tagline" to see AI-generated content

### 2. About Page
- Navigate to About
- Click "Generate AI Bio" on team member cards

### 3. Services Page
- Navigate to Services
- Click the chat button (bottom right) to interact with AI assistant

### 4. Careers Page (⭐ Main Feature)
- Navigate to Careers
- Click "Apply Now" on any job
- Fill in your details
- Upload a PDF resume
- Submit to get instant AI job-fit analysis with percentage score

### 5. Contact Page
- Navigate to Contact
- Fill out the contact form
- Submit to receive AI-generated thank you message

### 6. Admin Dashboard
- Navigate to `/admin`
- Password: `admin123`
- View all submissions and applicants with AI analytics

---

## 📦 Deployment

### Frontend (Vercel)
```bash
cd frontend
npm run build
# Deploy the 'build' folder to Vercel
```

Or use Vercel CLI:
```bash
npm install -g vercel
vercel
```

### Backend (Render/Railway)

**Render:**
1. Push code to GitHub
2. Connect repository to Render
3. Set environment variables
4. Deploy

**Railway:**
```bash
npm install -g @railway/cli
railway login
railway init
railway up
```

---

## 🔑 Environment Variables Summary

### Backend (.env)
- `OPENAI_API_KEY` - **Required** for AI features
- `FIREBASE_CREDENTIALS_PATH` - Optional (uses in-memory storage if not set)
- `FLASK_ENV` - development or production
- `PORT` - Server port (default: 5000)

### Frontend (.env)
- `REACT_APP_API_URL` - Backend API URL
- Firebase variables - Optional

---

## 🐛 Troubleshooting

### Backend won't start
- Check if port 5000 is available
- Verify OpenAI API key is valid
- Ensure all dependencies are installed

### Frontend won't start
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again
- Check if port 3000 is available

### AI features not working
- Verify OpenAI API key is set correctly
- Check backend console for errors
- Ensure backend is running and accessible

### CORS errors
- Verify `REACT_APP_API_URL` matches backend URL
- Check Flask-CORS is installed

---

## 💡 Tips for Demo

1. **Prepare sample resume**: Have a PDF resume ready for the careers demo
2. **Pre-generate content**: Generate AI tagline and bios before demo
3. **Test all features**: Run through each page before presenting
4. **Highlight AI moments**: 
   - Resume scoring with percentage
   - AI-generated responses
   - Real-time chatbot
5. **Show admin dashboard**: Display analytics and submissions

---

## 🎤 Demo Script

1. **Start at Home** - Show AI tagline generation
2. **Navigate to About** - Generate team member bio
3. **Visit Services** - Interact with AI chatbot
4. **Careers Page** - Upload resume, show AI scoring (⭐ WOW moment)
5. **Contact Page** - Submit form, show AI response
6. **Admin Dashboard** - Show analytics and data

---

## 📝 Notes

- The app uses TailwindCSS for styling
- Framer Motion for animations
- Dark/Light mode toggle in navbar
- Fully responsive design
- All AI features have fallback responses

---

## 🏆 Key Features for Judges

✅ AI-powered resume scoring with percentage  
✅ Real-time AI content generation  
✅ Interactive AI chatbot  
✅ Beautiful glass-morphism UI  
✅ Smooth animations throughout  
✅ Dark/Light mode support  
✅ Fully responsive design  
✅ Admin dashboard with analytics  

---

## 📞 Support

For issues or questions during setup, check:
- Backend logs in terminal
- Browser console for frontend errors
- Network tab for API calls

Good luck with your hackathon! 🚀
