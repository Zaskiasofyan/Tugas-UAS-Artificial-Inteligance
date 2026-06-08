# QUIZIPA - Complete Setup Guide for XAMPP + MySQL on Windows

## Overview
This guide walks you through setting up the QUIZIPA full-stack AI Chemistry Quiz platform using **XAMPP**, **MySQL**, and **Node.js** on Windows 10/11.

**Key Technology Stack:**
- **Backend:** FastAPI + Python 3.10+ (Synchronous MySQL)
- **Frontend:** Next.js 14 + TypeScript 5 + React 18
- **Database:** MySQL 8.0+ (via XAMPP)
- **AI:** Simple Lexicon-based Sentiment Analysis

**Final DATABASE_URL:** `mysql+pymysql://root:@localhost:3306/quizipa_db`

---

## Table of Contents

1. [System Requirements](#system-requirements)
2. [Install XAMPP and MySQL](#install-xampp-and-mysql)
3. [Create Database in phpMyAdmin](#create-database-in-phpmyadmin)
4. [Backend Setup (FastAPI + Python)](#backend-setup-fastapi--python)
5. [Frontend Setup (Next.js)](#frontend-setup-nextjs)
6. [Running the Application](#running-the-application)
7. [Testing the Application](#testing-the-application)
8. [Troubleshooting](#troubleshooting)

---

## System Requirements

### Before You Start:
Ensure you have Windows 10 or 11 (64-bit)

### Download and Install:

#### 1. **XAMPP with MySQL** (All-in-one package)
- **Download:** https://www.apachefriends.org/download.html
- **Choose version:** Windows (64-bit) - Choose the latest version with Apache and MySQL
- **Installation location:** `C:\xampp` (recommended)
- **Installation size:** ~800 MB

#### 2. **Python 3.10 or Higher**
- **Download:** https://www.python.org/downloads/
- **Version:** Python 3.10.x or 3.11.x recommended
- **During installation:**
  - ✅ Check **"Add Python to PATH"**
  - ✅ Check **"Install pip"**
- **Installation size:** ~100 MB

#### 3. **Node.js 18 or Higher**
- **Download:** https://nodejs.org/
- **Choose:** LTS (Long Term Support) version
- **Installation size:** ~150 MB

#### 4. **Git** (Optional but recommended)
- **Download:** https://git-scm.com/
- **For Windows:** Use Git Bash or use PowerShell directly

### Verify Installations:

Open **PowerShell** and run:

```powershell
# Check Python
python --version
# Expected output: Python 3.10.x or higher

# Check Node.js
node --version
# Expected output: v18.x or higher

# Check npm (comes with Node.js)
npm --version
# Expected output: 9.x or higher
```

---

## Install XAMPP and MySQL

### Step 1: Download and Run XAMPP Installer

1. Download XAMPP from https://www.apachefriends.org/download.html
2. Run the installer: `xampp-windows-x64-X.X.X-installer.exe`
3. Choose installation folder: `C:\xampp`
4. Select components to install:
   - ✅ Apache
   - ✅ MySQL
   - ✅ FileZilla (optional)
   - ✅ Mercury (optional)
   - ✅ Tomcat (optional)
5. Finish installation

### Step 2: Start XAMPP Control Panel

1. Look for **XAMPP Control Panel** in Start Menu
2. Open it
3. You should see this interface:
   ```
   Apache        [Start]  [Stop]  [Admin]
   MySQL         [Start]  [Stop]  [Admin]
   FileZilla     [Start]  [Stop]
   Mercury       [Start]  [Stop]
   Tomcat        [Start]  [Stop]
   ```

### Step 3: Start Apache and MySQL

1. **Start MySQL:**
   - Click **[Start]** button next to **MySQL**
   - Status should show **"Running"** in green
   - Wait 2-3 seconds for it to fully start

2. **Start Apache:**
   - Click **[Start]** button next to **Apache**
   - Status should show **"Running"** in green
   - (Not required for our backend, but good to have)

### Step 4: Verify MySQL is Running

Open PowerShell and test connection:

```powershell
# Check MySQL connection
mysql -u root -h 127.0.0.1 -p

# When prompted for password, just press Enter (default XAMPP has no password)
# You should see the MySQL prompt:
mysql>
```

If you see the MySQL prompt, your MySQL is working! Exit with:
```powershell
exit
```

---

## Create Database in phpMyAdmin

### Step 1: Open phpMyAdmin

1. With Apache and MySQL running, open your web browser
2. Go to: **http://localhost/phpmyadmin**
3. You should see the phpMyAdmin interface
4. Login with:
   - **Username:** `root`
   - **Password:** (leave empty, just click Login)

### Step 2: Create New Database

1. Click on **"New"** button in the left sidebar
2. Or click **"Databases"** tab at the top, then scroll down to **"Create database"**
3. Fill in:
   - **Database name:** `quizipa_db`
   - **Collation:** `utf8mb4_unicode_ci`
4. Click **"Create"**
5. You should see **"quizipa_db"** now listed in the left sidebar

### Step 3: Import Sample Data (Optional but Recommended)

1. Click on **"quizipa_db"** in the left sidebar to select it
2. Click on **"Import"** tab at the top
3. Click **"Choose File"** button
4. Navigate to: `D:\Project UAS AI\Tugas-UAS-Artificial-Inteligance\quizipa\database\quizipa_mysql.sql`
5. Click **"Open"**
6. Scroll down and click **"Import"** button
7. Wait for success message: **"Import has been successfully finished"**

Now your database has all sample data!

### Verify Database Creation

1. Click on **"quizipa_db"** in the left sidebar
2. Click **"Structure"** tab
3. You should see these tables:
   - users
   - categories
   - questions
   - quizzes
   - quiz_results
   - feedbacks
   - leaderboards
   - achievements

---

## Backend Setup (FastAPI + Python)

### Step 1: Open PowerShell

Open **PowerShell** and navigate to the backend directory:

```powershell
cd "D:\Project UAS AI\Tugas-UAS-Artificial-Inteligance\quizipa\backend"
```

### Step 2: Create Virtual Environment

```powershell
# Create Python virtual environment
python -m venv venv

# Activate the virtual environment
venv\Scripts\Activate.ps1
```

**Important:** If you get an error about execution policy, run:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser -Force
venv\Scripts\Activate.ps1
```

You should now see `(venv)` prefix in your PowerShell prompt:
```powershell
(venv) PS D:\Project UAS AI\Tugas-UAS-Artificial-Inteligance\quizipa\backend>
```

### Step 3: Install Python Dependencies

```powershell
# Upgrade pip
python -m pip install --upgrade pip

# Install all required packages
pip install -r requirements.txt
```

Wait for all packages to install. You should see:
```
Successfully installed ...
```

**Key packages installed:**
- fastapi (web framework)
- uvicorn (development server)
- sqlalchemy (ORM)
- PyMySQL (MySQL driver)
- pydantic (data validation)
- python-jose (JWT tokens)
- passlib + bcrypt (password hashing)

### Step 4: Create .env File

```powershell
# Copy the example env file
Copy-Item .env.example .env
```

Now edit the `.env` file with Notepad:

```powershell
notepad .env
```

Update the file content to:

```env
# Database Configuration (MySQL via XAMPP with pymysql)
DATABASE_URL=mysql+pymysql://root:@localhost:3306/quizipa_db

# Security
SECRET_KEY=quizipa-super-secret-key-change-in-production-2024

# Server Configuration
DEBUG=True
HOST=0.0.0.0
PORT=8000
RELOAD=True

# JWT Configuration
ACCESS_TOKEN_EXPIRE_MINUTES=60
REFRESH_TOKEN_EXPIRE_DAYS=7

# AI/ML Configuration
MODEL_NAME=indolem/indobert-lite-uncased
SENTIMENT_MODEL=nlptown/bert-base-multilingual-uncased-sentiment
CACHE_DIR=./models

# File Upload
UPLOAD_DIR=./uploads
```

**Save the file** (Ctrl+S)

### Step 5: Initialize Database Tables

```powershell
# Create all tables in MySQL
python -m app.db.init_db
```

You should see:
```
INFO:__main__:Creating database tables...
INFO:__main__:Database tables created successfully!
```

### Step 6: Seed Sample Data

```powershell
# Insert test users, categories, questions, etc.
python seed.py
```

You should see output like:
```
✓ Database tables ready
✓ Teacher created: teacher@quizipa.com
✓ Student created: student@quizipa.com
✓ Categories created: 10
✓ Questions created: 20
✓ Seed data inserted successfully!
```

### Step 7: Start FastAPI Backend Server

```powershell
# Start the development server
uvicorn app.main:app --reload
```

You should see:
```
INFO:     Uvicorn running on http://0.0.0.0:8000
INFO:     Application startup complete
```

**Keep this terminal open!** Don't close it.

### Step 8: Test Backend

Open your web browser and test:

1. **Health check:** http://localhost:8000/health
   - Should return: `{"status": "healthy", "app": "QUIZIPA", "version": "1.0.0"}`

2. **API Documentation:** http://localhost:8000/docs
   - Opens interactive Swagger UI with all API endpoints
   - You can test API calls here directly!

---

## Frontend Setup (Next.js)

### Step 1: Open New PowerShell Window

**Important:** Keep the first PowerShell window (backend) running!

Open a **NEW PowerShell window** and navigate to frontend:

```powershell
cd "D:\Project UAS AI\Tugas-UAS-Artificial-Inteligance\quizipa\frontend"
```

### Step 2: Install Dependencies

```powershell
# Install all npm packages
npm install
```

This installs:
- Next.js 14
- React 18
- TypeScript 5
- Tailwind CSS 3
- Zustand (state management)
- Axios (HTTP client)
- Recharts (charts)
- Framer Motion (animations)
- And many more...

Wait for installation to complete. You should see:
```
added XXX packages
```

### Step 3: Create .env.local File

```powershell
# Copy the example env file
Copy-Item .env.local.example .env.local
```

The file should contain:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

This tells the frontend where to find the backend API.

### Step 4: Start Frontend Development Server

```powershell
# Start the development server
npm run dev
```

You should see output like:
```
▲ Next.js 14.0.0
  - Local:        http://localhost:3000
  - Environments: .env.local
```

**Keep this terminal open too!**

---

## Running the Application

You now have **TWO TERMINALS** running:

### Terminal 1 (Backend - FastAPI):
```powershell
(venv) PS D:\...> uvicorn app.main:app --reload
INFO:     Uvicorn running on http://0.0.0.0:8000
```

### Terminal 2 (Frontend - Next.js):
```powershell
PS D:\...> npm run dev
▲ Next.js 14.0.0 - Local: http://localhost:3000
```

### Open Application in Browser:

1. **Main Application:** http://localhost:3000
2. **API Documentation:** http://localhost:8000/docs
3. **phpMyAdmin:** http://localhost/phpmyadmin

---

## Testing the Application

### Test 1: Register New Account

1. Open http://localhost:3000
2. Click **"Register"** button
3. Fill in:
   - **Name:** Rina Pratama
   - **Email:** rina@test.com
   - **Password:** password123
   - **Role:** Student
4. Click **"Register"**
5. Should redirect to Student Dashboard

### Test 2: Login with Test Account

1. Open http://localhost:3000/login
2. Fill in:
   - **Email:** student@quizipa.com
   - **Password:** student123
   - **Role:** Student
3. Click **"Login"**
4. Should show Student Dashboard

### Test 3: View Quiz Categories

1. While logged in, click **"Quiz"** in navigation
2. Should see 10 chemistry element categories:
   - Alkali Metals
   - Alkaline Earth Metals
   - Transition Metals
   - Noble Gases
   - Reactive Non-Metals
   - Halogens
   - Lanthanides
   - Actinides
   - Metalloids
   - Other Metals

### Test 4: Start Quiz

1. Click **"Mulai"** button on any category
2. Should load quiz questions
3. Can see:
   - Question text
   - 4 multiple-choice options
   - Can click options to select answers

### Test 5: Submit Quiz

1. Answer all questions
2. Click **"Submit Quiz"** button at bottom
3. Should show results:
   - Score (e.g., 80/100)
   - Number correct
   - Time spent
   - Feedback form

### Test 6: Submit Feedback

1. On results page, fill in feedback form:
   - Select emoji (smile/meh/frown)
   - Rate difficulty (1-5 stars)
   - Write comment
2. Click **"Kirim Feedback"**
3. Should show success message

### Test 7: Check API Endpoints

1. Open http://localhost:8000/docs
2. Expand endpoints:
   - **POST /api/auth/register** - Test registration
   - **POST /api/auth/login** - Test login
   - **GET /api/quiz/categories** - Get all categories
   - **GET /api/quiz/categories/{id}/questions** - Get questions
   - **POST /api/quiz/quizzes/{id}/submit** - Submit quiz
   - **GET /api/dashboard/student** - Student stats
   - **POST /api/feedback** - Submit feedback
   - **GET /api/leaderboard** - Get rankings

### Test 8: Teacher Dashboard

1. Go to http://localhost:3000/login
2. Login as teacher:
   - **Email:** teacher@quizipa.com
   - **Password:** teacher123
   - **Role:** Teacher
3. Click **"Dashboard"**
4. Should show teacher analytics

---

## Test Accounts

### Teacher Account:
```
Email:    teacher@quizipa.com
Password: teacher123
```

### Student Accounts:
```
Email:    student@quizipa.com
Password: student123

Email:    siti@quizipa.com
Password: student123

Email:    ahmad@quizipa.com
Password: student123

Email:    dewi@quizipa.com
Password: student123
```

### Create Your Own Account:
1. Go to http://localhost:3000
2. Click "Register"
3. Fill in your details and choose Student role

---

## Troubleshooting

### Issue: "Connection refused" - Backend not responding

**Symptoms:**
- Frontend shows error message
- Can't access http://localhost:8000/health

**Solution:**
1. Check if backend PowerShell is still running
2. Verify MySQL is running in XAMPP Control Panel
3. Restart backend:
   ```powershell
   # Press Ctrl+C to stop
   # Then run again:
   uvicorn app.main:app --reload
   ```

### Issue: "Cannot connect to MySQL" database error

**Symptoms:**
```
Error: (pymysql.err.OperationalError) (2003, "Can't connect to MySQL server on 'localhost'")
```

**Solution:**
1. Open **XAMPP Control Panel**
2. Click **[Start]** next to MySQL
3. Wait 3 seconds for it to fully start
4. Verify: `mysql -u root` in PowerShell
5. Restart backend if still not working

### Issue: "Port 8000 already in use"

**Symptoms:**
```
Error: [Errno 48] Address already in use
```

**Solution:**
```powershell
# Option 1: Kill the process using port 8000
netstat -ano | findstr :8000
# Copy the PID number and run:
taskkill /PID <PID> /F

# Option 2: Use different port
uvicorn app.main:app --reload --port 8001
```

### Issue: "Port 3000 already in use"

**Symptoms:**
```
Error: Port 3000 is already in use
```

**Solution:**
```powershell
# Option 1: Kill the process
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Option 2: Use different port
npm run dev -- -p 3001
# Then access http://localhost:3001
```

### Issue: "Module not found" Python error

**Symptoms:**
```
ModuleNotFoundError: No module named 'sqlalchemy'
```

**Solution:**
```powershell
# Ensure virtual environment is activated (see (venv) prefix)
venv\Scripts\Activate.ps1

# Reinstall dependencies
pip install -r requirements.txt
```

### Issue: "Database quizipa_db does not exist"

**Symptoms:**
```
Error: Unknown database 'quizipa_db'
```

**Solution:**
1. Open http://localhost/phpmyadmin
2. Create database manually:
   - Click "New"
   - Name: `quizipa_db`
   - Collation: `utf8mb4_unicode_ci`
   - Click "Create"
3. Import sample data (see Create Database section)
4. Restart backend

### Issue: "No such file or directory: requirements.txt"

**Symptoms:**
```
ERROR: Could not open requirements file
```

**Solution:**
```powershell
# Make sure you're in the backend directory
cd "D:\Project UAS AI\Tugas-UAS-Artificial-Inteligance\quizipa\backend"

# Verify requirements.txt exists
dir requirements.txt

# Then install
pip install -r requirements.txt
```

### Issue: npm start shows "npm ERR!"

**Symptoms:**
```
npm ERR! missing script: "start"
```

**Solution:**
```powershell
# Use dev command instead:
npm run dev

# Or use build + start:
npm run build
npm start
```

### Issue: "TypeScript errors" in frontend

**Symptoms:**
```
Type 'X' is not assignable to type 'Y'
```

**Solution:**
```powershell
# Reinstall node_modules
rm -r node_modules -Force
npm install

# Clear Next.js cache
rm -r .next -Force

# Restart frontend
npm run dev
```

---

## File Structure

```
quizipa/
├── backend/                    # FastAPI Python backend
│   ├── app/
│   │   ├── main.py            # FastAPI application
│   │   ├── ai/
│   │   │   └── analyzer.py    # Sentiment analysis
│   │   ├── api/
│   │   │   ├── routes/
│   │   │   │   ├── auth.py    # Login/Register
│   │   │   │   ├── quiz.py    # Quiz endpoints
│   │   │   │   ├── dashboard.py
│   │   │   │   ├── feedback.py
│   │   │   │   └── leaderboard.py
│   │   │   └── dependencies.py
│   │   ├── core/
│   │   │   ├── config.py      # Configuration
│   │   │   └── security.py    # JWT & password
│   │   ├── db/
│   │   │   ├── session.py     # Database connection
│   │   │   ├── init_db.py     # Create tables
│   │   │   └── base.py        # Base models
│   │   ├── models/
│   │   │   └── models.py      # SQLAlchemy models
│   │   └── schemas/
│   │       └── schemas.py     # Pydantic schemas
│   ├── requirements.txt        # Python dependencies
│   ├── .env.example           # Environment template
│   ├── .env                   # Actual config (created after setup)
│   ├── seed.py                # Seed test data
│   └── venv/                  # Virtual environment (created)
│
├── frontend/                   # Next.js React frontend
│   ├── app/
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Landing page
│   │   ├── (auth)/            # Auth routes
│   │   └── (dashboard)/       # Dashboard routes
│   ├── components/            # React components
│   ├── lib/                   # Utilities
│   ├── hooks/                 # Custom hooks
│   ├── styles/                # CSS
│   ├── package.json           # Node dependencies
│   ├── .env.local.example     # Frontend env template
│   ├── .env.local             # Actual config (created)
│   ├── next.config.js
│   ├── tsconfig.json
│   ├── tailwind.config.ts
│   └── node_modules/          # Packages (created)
│
├── database/
│   ├── quizipa_mysql.sql      # Complete SQL schema
│   └── schema.sql             # Alternative schema
│
└── SETUP_GUIDE.md             # This file
```

---

## API Endpoints Reference

### Authentication (`/api/auth`)
```
POST   /api/auth/register          - Register new user
POST   /api/auth/login             - User login
GET    /api/auth/verify/{token}    - Verify email (stub)
POST   /api/auth/refresh           - Refresh token (stub)
```

### Quiz (`/api/quiz`)
```
GET    /api/quiz/categories                    - List all categories
GET    /api/quiz/categories/{id}               - Get single category
GET    /api/quiz/categories/{id}/questions     - Get questions for category
GET    /api/quiz/quizzes/{id}                  - Get quiz by ID
POST   /api/quiz/quizzes/{id}/submit           - Submit quiz answers
```

### Dashboard (`/api/dashboard`)
```
GET    /api/dashboard/student       - Student statistics
GET    /api/dashboard/teacher       - Teacher analytics
```

### Feedback (`/api/feedback`)
```
POST   /api/feedback/               - Submit feedback with AI analysis
```

### Leaderboard (`/api/leaderboard`)
```
GET    /api/leaderboard/            - Get student rankings
```

### Health (`/api`)
```
GET    /health                      - Health check
```

---

## Configuration Files

### Backend (.env)
Located at: `backend/.env`

```env
DATABASE_URL=mysql+pymysql://root:@localhost:3306/quizipa_db
SECRET_KEY=quizipa-super-secret-key-change-in-production-2024
DEBUG=True
HOST=0.0.0.0
PORT=8000
RELOAD=True
ACCESS_TOKEN_EXPIRE_MINUTES=60
REFRESH_TOKEN_EXPIRE_DAYS=7
```

### Frontend (.env.local)
Located at: `frontend/.env.local`

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

### Database
- **Host:** localhost
- **Port:** 3306
- **Username:** root
- **Password:** (empty)
- **Database:** quizipa_db

---

## Performance Notes

1. **First Load:** First page access takes 10-15 seconds (Next.js compilation)
2. **Hot Reload:** Code changes auto-reload in both frontend and backend
3. **Database:** Runs directly on your machine (no cloud)
4. **Memory Usage:** ~500 MB for backend + frontend combined
5. **Network:** All local, no external internet required

---

## Production Deployment

When deploying to production:

1. **Change SECRET_KEY** in .env
2. **Set DEBUG=False**
3. **Change ALLOWED_ORIGINS** to your domain
4. **Use strong database password**
5. **Enable HTTPS**
6. **Use cloud database** (AWS RDS, Azure Database, etc.)
7. **Deploy backend** to service (Heroku, Railway, Render)
8. **Deploy frontend** to service (Vercel, Netlify, AWS S3)

---

## Additional Commands

### Useful Backend Commands:

```powershell
# Activate virtual environment
venv\Scripts\Activate.ps1

# Deactivate virtual environment
deactivate

# Reinstall dependencies
pip install -r requirements.txt --force-reinstall

# Run specific database command
python -m app.db.init_db
python seed.py

# Check installed packages
pip list
```

### Useful Frontend Commands:

```powershell
# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint

# Check npm packages
npm list

# Update packages
npm update
```

---

## Getting Help

### Check Logs:

**Backend:** Look at PowerShell output where `uvicorn` is running
**Frontend:** Look at PowerShell output where `npm run dev` is running
**Database:** Check phpMyAdmin for data

### Common Issues:

1. **Database errors** → Check MySQL is running in XAMPP
2. **Connection errors** → Check both servers are running
3. **Port conflicts** → Use different ports if needed
4. **Permission errors** → Run PowerShell as Administrator

---

## Summary: Quick Start (After First Setup)

```powershell
# Terminal 1 - Backend:
cd "D:\Project UAS AI\Tugas-UAS-Artificial-Inteligance\quizipa\backend"
venv\Scripts\Activate.ps1
uvicorn app.main:app --reload

# Terminal 2 - Frontend:
cd "D:\Project UAS AI\Tugas-UAS-Artificial-Inteligance\quizipa\frontend"
npm run dev

# Open browser:
http://localhost:3000
```

---

## Success Checklist

- [ ] XAMPP installed and running (Apache + MySQL)
- [ ] MySQL running (green status in XAMPP Control Panel)
- [ ] phpMyAdmin accessible at http://localhost/phpmyadmin
- [ ] Database `quizipa_db` created
- [ ] Sample data imported
- [ ] Python dependencies installed
- [ ] Backend `.env` file created
- [ ] Backend server running at http://localhost:8000
- [ ] Frontend `.env.local` file created
- [ ] Frontend server running at http://localhost:3000
- [ ] Can register and login
- [ ] Can view quiz categories
- [ ] Can submit quiz answers
- [ ] Can submit feedback
- [ ] API documentation works at http://localhost:8000/docs

---

**Happy Coding! 🎓🧪⚗️**

For questions or issues, check the **Troubleshooting** section above.
