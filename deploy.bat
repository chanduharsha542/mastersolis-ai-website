@echo off
echo ========================================
echo Mastersolis AI Website - Quick Deploy
echo ========================================
echo.

echo This script will help you deploy your website.
echo.
echo Prerequisites:
echo - GitHub account
echo - Render account (backend)
echo - Vercel account (frontend)
echo - OpenAI API key
echo.

pause

echo.
echo Step 1: Creating .env files...
echo.

REM Create backend .env
if not exist "backend\.env" (
    echo Creating backend\.env...
    (
        echo # OpenAI API Key - REQUIRED
        echo OPENAI_API_KEY=sk-your-openai-api-key-here
        echo.
        echo # Database URL - Leave empty for SQLite
        echo DATABASE_URL=
        echo.
        echo # Flask Environment
        echo FLASK_ENV=development
        echo PORT=5000
    ) > backend\.env
    echo ✅ backend\.env created
) else (
    echo ⚠️  backend\.env already exists
)

REM Create frontend .env
if not exist "frontend\.env" (
    echo Creating frontend\.env...
    (
        echo # Backend API URL
        echo REACT_APP_API_URL=http://localhost:5000
    ) > frontend\.env
    echo ✅ frontend\.env created
) else (
    echo ⚠️  frontend\.env already exists
)

echo.
echo ========================================
echo Step 2: Install Dependencies
echo ========================================
echo.

set /p install_deps="Install dependencies now? (y/n): "
if /i "%install_deps%"=="y" (
    echo.
    echo Installing backend dependencies...
    cd backend
    pip install -r requirements.txt
    cd ..
    
    echo.
    echo Installing frontend dependencies...
    cd frontend
    call npm install
    cd ..
    
    echo.
    echo ✅ Dependencies installed!
) else (
    echo Skipping dependency installation
)

echo.
echo ========================================
echo Step 3: Deployment Instructions
echo ========================================
echo.
echo 📖 Read AUTOMATED_DEPLOYMENT.md for complete instructions
echo.
echo Quick Steps:
echo.
echo 1. Add your OpenAI API key to backend\.env
echo.
echo 2. Push to GitHub:
echo    git init
echo    git add .
echo    git commit -m "Initial commit"
echo    git remote add origin YOUR_GITHUB_URL
echo    git push -u origin main
echo.
echo 3. Deploy Backend to Render:
echo    - Go to https://render.com/dashboard
echo    - New Web Service
echo    - Connect GitHub repo
echo    - Root Directory: backend
echo    - Add environment variables
echo.
echo 4. Deploy Frontend to Vercel:
echo    - Go to https://vercel.com/dashboard
echo    - Import GitHub repo
echo    - Root Directory: frontend
echo    - Add REACT_APP_API_URL
echo.
echo 5. Test your live website!
echo.
echo ========================================
echo.
echo ✅ Setup complete!
echo.
echo Next: Edit backend\.env and add your OpenAI API key
echo Then: Follow AUTOMATED_DEPLOYMENT.md for deployment
echo.
pause
