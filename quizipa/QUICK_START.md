# QUIZIPA - Setup Quick Reference Card

## ✅ Migration Complete!

Your QUIZIPA project has been **successfully migrated** from PostgreSQL to **MySQL (XAMPP)**.

---

## 📥 Download These First

1. **XAMPP** (MySQL + Apache + phpMyAdmin)
   - https://www.apachefriends.org/download.html
   - Choose: Windows 64-bit version

2. **Python 3.10+** 
   - https://www.python.org/
   - ✅ Check "Add Python to PATH"

3. **Node.js 18 LTS**
   - https://nodejs.org/
   - Choose LTS version

---

## 🚀 First Time Setup (One Time Only)

```powershell
# 1. Start XAMPP
#    → Open XAMPP Control Panel
#    → Click [Start] Apache
#    → Click [Start] MySQL

# 2. Create Database
#    → Open http://localhost/phpmyadmin
#    → Click Import
#    → Choose: database/quizipa_mysql.sql
#    → Click Import

# 3. Backend Setup (PowerShell in backend/ folder)
python -m venv venv
venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
python -m app.db.init_db
python seed.py

# 4. Frontend Setup (PowerShell in frontend/ folder)
npm install
# Create frontend/.env.local with:
# NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

---

## ▶️ Run Every Time (2 Terminals)

### Terminal 1 - Backend
```powershell
cd backend
venv\Scripts\Activate.ps1
uvicorn app.main:app --reload
# Should show: INFO: Uvicorn running on http://0.0.0.0:8000
```

### Terminal 2 - Frontend
```powershell
cd frontend
npm run dev
# Should show: Local: http://localhost:3000
```

### Open in Browser
- **App:** http://localhost:3000
- **API Docs:** http://localhost:8000/docs
- **phpMyAdmin:** http://localhost/phpmyadmin

---

## 🔑 Test Login

| Role | Email | Password |
|------|-------|----------|
| Teacher | teacher@quizipa.com | teacher123 |
| Student | student@quizipa.com | student123 |

---

## 📄 Documentation Files

1. **CARA_JALANKAN.md** ⭐ - Indonesian quick start (START HERE)
2. **XAMPP_SETUP_GUIDE.md** - Detailed Windows setup (400+ lines)
3. **MIGRATION_SUMMARY.md** - Technical migration details
4. **This file** - Quick reference

---

## ✨ Key Changes

| Before | After |
|--------|-------|
| PostgreSQL | MySQL (XAMPP) |
| Async code | Synchronous code |
| Complex setup | Simple XAMPP installer |
| asyncpg driver | pymysql driver |
| Port 5432 | Port 3306 |

---

## 🔗 Database Connection

```
URL: mysql+pymysql://root:@localhost:3306/quizipa_db
Host: localhost
Port: 3306
User: root
Password: (empty)
Database: quizipa_db
```

---

## 🆘 If Something Goes Wrong

1. **Backend won't connect:** 
   - Check MySQL running in XAMPP (green status)
   - Verify phpMyAdmin works: http://localhost/phpmyadmin

2. **Port already in use:**
   - Change port: `uvicorn app.main:app --reload --port 8001`

3. **Module errors:**
   - Check venv activated: Should see `(venv)` prefix
   - Reinstall: `pip install -r requirements.txt`

4. **Database not found:**
   - Verify in phpMyAdmin that `quizipa_db` exists
   - If not, import `database/quizipa_mysql.sql`

See **XAMPP_SETUP_GUIDE.md** → Troubleshooting section for more help.

---

## 📋 Setup Checklist

- [ ] XAMPP installed and running
- [ ] MySQL running (green in XAMPP Control Panel)
- [ ] phpMyAdmin accessible
- [ ] Database `quizipa_db` created
- [ ] Python venv created and activated
- [ ] Dependencies installed
- [ ] `.env` file created in backend/
- [ ] `.env.local` file created in frontend/
- [ ] Seed data loaded successfully
- [ ] Backend running on port 8000
- [ ] Frontend running on port 3000
- [ ] Can login with test account
- [ ] Can view quizzes

---

## 🎯 Quick Verification

After everything is running:

1. Visit http://localhost:3000 → Should see login page
2. Login with student@quizipa.com / student123
3. Should see dashboard with 10 quiz categories
4. Try starting a quiz
5. Check http://localhost:8000/docs → Should see API documentation

---

## 📚 File Structure

```
quizipa/
├── backend/           ← Run: venv + uvicorn
├── frontend/          ← Run: npm run dev
├── database/
│   └── quizipa_mysql.sql  ← Import to phpMyAdmin
├── CARA_JALANKAN.md       ← START HERE (Indonesian)
├── XAMPP_SETUP_GUIDE.md   ← Detailed setup
└── MIGRATION_SUMMARY.md   ← Technical details
```

---

## 💡 Pro Tips

1. **Keep both terminals open** - One for backend, one for frontend
2. **Hot reload works** - Change code → auto-reload in browser
3. **Always check XAMPP first** - MySQL must be running
4. **Use .env file** - Never commit actual config
5. **Check http://localhost:8000/docs** - Interactive API testing

---

## 🆗 Everything Ready!

1. Start XAMPP (MySQL + Apache)
2. Open 2 PowerShell windows
3. Terminal 1: Run backend
4. Terminal 2: Run frontend
5. Open http://localhost:3000
6. Login and enjoy! 🎓

---

## Questions?

Check:
- **CARA_JALANKAN.md** - Quick start (Indonesian)
- **XAMPP_SETUP_GUIDE.md** - Detailed guide (English)
- **MIGRATION_SUMMARY.md** - Technical info

**Made with ❤️ for QUIZIPA Project**
