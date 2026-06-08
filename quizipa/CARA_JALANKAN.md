# 🚀 PANDUAN MENJALANKAN QUIZIPA - XAMPP MySQL (Windows)

**Status:** ✅ SIAP DIJALANKAN

---

## 📝 Ringkasan Migrasi

Proyek telah dimigrasikan dari **PostgreSQL** ke **MySQL (XAMPP)** dengan perubahan:

✅ Database driver: `asyncpg` → `pymysql`
✅ Kode: Async → Synchronous (lebih mudah dipahami)
✅ Setup: Kompleks → Sederhana (cukup install XAMPP)
✅ Cost: Berbayar → Gratis
✅ DATABASE_URL: `mysql+pymysql://root:@localhost:3306/quizipa_db`

---

## 📋 File yang Diubah

| File | Perubahan |
|------|-----------|
| `requirements.txt` | Hapus asyncmy, gunakan **pymysql** |
| `app/core/config.py` | DATABASE_URL → mysql+pymysql format |
| `app/db/session.py` | Async → **Synchronous** |
| `app/db/init_db.py` | Async → Synchronous |
| `app/api/dependencies.py` | Async → Synchronous |
| `app/api/routes/*.py` | Semua endpoint async → sync |
| `app/ai/analyzer.py` | Sentiment sync (tanpa async) |
| `database/quizipa_mysql.sql` | Schema & sample data SQL |
| `.env.example` | Update DATABASE_URL |

Lihat `MIGRATION_SUMMARY.md` untuk detail lengkap.

---

## ⚙️ PRASYARAT (Download Dulu)

### 1. XAMPP (MySQL + Apache + phpMyAdmin)
- Download: https://www.apachefriends.org/download.html
- Pilih versi **Windows 64-bit**
- Install ke: `C:\xampp`

### 2. Python 3.10+
- Download: https://www.python.org/downloads/
- ✅ Centang "Add Python to PATH" saat install
- ✅ Centang "Install pip"

### 3. Node.js 18+ LTS
- Download: https://nodejs.org/
- Pilih LTS (Long Term Support)

### 4. Git (Optional)
- Download: https://git-scm.com/

---

## 🛠️ LANGKAH-LANGKAH SETUP (First Time Only)

### STEP 1️⃣: Verifikasi Instalasi

Buka **PowerShell** dan cek:

```powershell
python --version    # Harus >= 3.10
node --version      # Harus >= 18
npm --version       # Harus ada
```

---

### STEP 2️⃣: Mulai XAMPP

1. Cari di Windows → buka **XAMPP Control Panel**
2. Klik **[Start]** pada **Apache** (status jadi hijau)
3. Klik **[Start]** pada **MySQL** (status jadi hijau)
4. Tunggu 2-3 detik sampai fully started

---

### STEP 3️⃣: Setup Database di phpMyAdmin

1. Buka browser → http://localhost/phpmyadmin
2. Login dengan:
   - Username: `root`
   - Password: (kosongkan, tekan Login)
3. Pilih salah satu cara:

#### Cara A: Import SQL File (Recommended ⭐)
1. Klik **"Import"** di menu atas
2. Klik **"Choose File"**
3. Pilih: `database/quizipa_mysql.sql`
4. Klik **"Import"** → semua tabel + sample data otomatis dibuat
5. Tunggu pesan sukses: "Import has been successfully finished"

#### Cara B: Manual Create Database
1. Klik **"Databases"** tab
2. Ketik nama: `quizipa_db`
3. Collation: `utf8mb4_unicode_ci`
4. Klik **"Create"**
5. Tapi database masih kosong (tanpa tabel/data)

**Verifikasi**: Di sidebar kiri, harus ada `quizipa_db` dengan tabel-tabel:
- users
- categories
- questions
- quizzes
- quiz_results
- feedbacks
- leaderboards
- achievements

---

### STEP 4️⃣: Setup Backend (Python)

Buka **PowerShell** di folder `backend/`:

```powershell
# 1️⃣ Buat virtual environment
python -m venv venv

# 2️⃣ Aktifkan virtual environment
venv\Scripts\Activate.ps1

# Jika error permission denied, jalankan ini dulu:
# Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser -Force

# 3️⃣ Upgrade pip
python -m pip install --upgrade pip

# 4️⃣ Install dependencies
pip install -r requirements.txt

# Tunggu sampai "Successfully installed..." muncul
```

Jika berhasil, prompt akan tampil:
```
(venv) PS D:\...backend>
```

---

### STEP 5️⃣: Buat File .env

Di folder `backend/`, buat file `.env` (copy dari `.env.example`):

**Option 1 - PowerShell:**
```powershell
Copy-Item .env.example .env
notepad .env
```

**Option 2 - Buka dengan Text Editor (Notepad/VSCode):**
1. Buka `backend/.env.example`
2. Save As → `.env`

**Isi dengan:**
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

**Simpan file** (Ctrl+S)

---

### STEP 6️⃣: Inisialisasi Database Tabel

Masih di PowerShell folder `backend/` dengan venv aktif:

```powershell
# Buat tabel-tabel jika belum ada
python -m app.db.init_db
```

Output:
```
INFO:__main__:Creating database tables...
INFO:__main__:Database tables created successfully!
```

---

### STEP 7️⃣: Jalankan Seed Script (Isi Data Sample)

```powershell
# Dari folder backend/ (venv masih aktif)
python seed.py
```

Output yang benar:
```
✓ Database tables ready
✓ Teacher created: teacher@quizipa.com  
✓ Student created: student@quizipa.com
+ 10 categories created
+ 10 questions created
+ Sample quiz result added
+ Sample feedback added

✅ SEED COMPLETE! Test credentials:
   Teacher: teacher@quizipa.com / teacher123
   Student: student@quizipa.com / student123
```

---

### STEP 8️⃣: Setup Frontend (Node.js)

Buka **PowerShell BARU** (jangan tutup yang backend!) di folder `frontend/`:

```powershell
# 1️⃣ Install npm dependencies
npm install

# Tunggu sampe "added XXX packages" muncul
```

---

### STEP 9️⃣: Buat File .env.local

Di folder `frontend/`, buat file `.env.local`:

**Isi dengan:**
```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

---

## ▶️ MENJALANKAN APLIKASI (Every Time)

Setelah setup pertama kali, untuk menjalankan aplikasi lagi:

### Terminal 1 - Backend (FastAPI)

```powershell
# Pergi ke folder backend
cd "D:\Project UAS AI\Tugas-UAS-Artificial-Inteligance\quizipa\backend"

# Aktifkan venv
venv\Scripts\Activate.ps1

# Jalankan server
uvicorn app.main:app --reload
```

✅ Sukses jika muncul:
```
INFO:     Uvicorn running on http://0.0.0.0:8000
```

**Jangan tutup terminal ini!**

---

### Terminal 2 - Frontend (Next.js)

Buka **PowerShell BARU** di folder `frontend/`:

```powershell
# Pergi ke folder frontend
cd "D:\Project UAS AI\Tugas-UAS-Artificial-Inteligance\quizipa\frontend"

# Jalankan dev server
npm run dev
```

✅ Sukses jika muncul:
```
▲ Next.js 14.0.0
  - Local: http://localhost:3000
```

---

### Buka Aplikasi di Browser

1. **Aplikasi Frontend:** http://localhost:3000 ⭐
2. **API Documentation:** http://localhost:8000/docs
3. **phpMyAdmin:** http://localhost/phpmyadmin

---

## 🔑 Akun Test

| Role | Email | Password | Link |
|------|-------|----------|------|
| 👨‍🏫 Teacher | teacher@quizipa.com | teacher123 | `/login?role=teacher` |
| 👨‍🎓 Student | student@quizipa.com | student123 | `/login?role=student` |

**Atau buat akun baru:** http://localhost:3000 → Klik "Register"

---

## 🧪 Testing Quick Checklist

- [ ] Backend berjalan: http://localhost:8000/health
- [ ] Frontend berjalan: http://localhost:3000
- [ ] Login berhasil dengan student@quizipa.com / student123
- [ ] Bisa lihat kategori quiz
- [ ] Bisa mulai dan submit quiz
- [ ] Bisa submit feedback
- [ ] API docs jalan: http://localhost:8000/docs

---

## ⚠️ Troubleshooting Cepat

### ❌ "Connection refused" - Backend tidak terkoneksi
```
Solusi: Cek MySQL running di XAMPP Control Panel
```

### ❌ "Port 8000 sudah dipakai"
```
Solusi: Jalankan backend di port lain:
uvicorn app.main:app --reload --port 8001
```

### ❌ "ModuleNotFoundError"
```
Solusi: Pastikan venv aktif (lihat (venv) prefix)
       Dan sudah run: pip install -r requirements.txt
```

### ❌ "Cannot connect to MySQL"
```
Solusi: 1. Klik [Start] MySQL di XAMPP Control Panel
       2. Tunggu 3 detik
       3. Restart backend
```

Lihat **XAMPP_SETUP_GUIDE.md** untuk troubleshooting lengkap.

---

## 📚 Dokumentasi Lengkap

- **XAMPP_SETUP_GUIDE.md** - Setup detil (Windows, XAMPP, phpMyAdmin)
- **MIGRATION_SUMMARY.md** - Detail migrasi PostgreSQL → MySQL
- **README.md** - Tentang QUIZIPA project
- **API docs** - http://localhost:8000/docs (interaktif)

---

## 📊 Stack Technology

| Component | Version | Status |
|-----------|---------|--------|
| Python | 3.10+ | ✅ |
| FastAPI | 0.104+ | ✅ |
| SQLAlchemy | 2.0+ | ✅ |
| MySQL | 8.0+ | ✅ |
| PyMySQL | 1.1+ | ✅ |
| Next.js | 14.0+ | ✅ |
| Node.js | 18+ | ✅ |
| TypeScript | 5.0+ | ✅ |

---

## 📞 Help

Ada error? Cek di:
1. PowerShell output (backend terminal)
2. Browser console (Ctrl+Shift+I → Console)
3. **XAMPP_SETUP_GUIDE.md** - Bagian Troubleshooting

---

## ✨ Next Steps

Setelah sukses:

1. **Develop:** Modifikasi kode sesuai kebutuhan
2. **Test:** Jalankan test suite
3. **Deploy:** Deploy ke server (AWS, Heroku, etc)
4. **Monitor:** Cek logs dan performance

---

**🎓 Siap belajar? Mari mulai!**

Jalankan kedua terminal dan buka http://localhost:3000 di browser!

---

## 🔍 Troubleshooting

### Error: `Can't connect to MySQL server`
- Pastikan MySQL di XAMPP sudah **Start** (hijau)
- Cek port MySQL: harus 3306

### Error: `Unknown database 'quizipa_db'`
- Buat database dulu di phpMyAdmin
- ATAU jalankan seed.py yang akan auto-create tables

### Error: `ModuleNotFoundError: No module named 'pymysql'`
```bash
pip install pymysql
```

### Error: `bcrypt version mismatch`
```bash
pip install --upgrade bcrypt passlib
```

### Frontend tidak bisa connect ke backend
- Pastikan backend berjalan di port 8000
- Pastikan `.env.local` berisi `NEXT_PUBLIC_API_URL=http://localhost:8000`
- Cek CORS di backend (sudah allow `localhost:3000`)

---

## 📁 Struktur File yang Dimodifikasi

```
backend/
├── .env.example          ← UPDATE
├── requirements.txt      ← UPDATE (pymysql, hapus asyncpg)
├── seed.py               ← BARU (synchronous, data lengkap)
├── database/
│   └── quizipa_mysql.sql ← BARU (import phpMyAdmin)
└── app/
    ├── main.py           ← UPDATE (sync, auto-init)
    ├── core/config.py    ← UPDATE (MySQL URL)
    ├── db/
    │   ├── base.py       ← UPDATE (hapus timezone)
    │   ├── session.py    ← UPDATE (sync engine)
    │   └── init_db.py    ← UPDATE (sync)
    ├── models/models.py  ← UPDATE (MySQL types)
    ├── ai/analyzer.py    ← UPDATE (sync method)
    └── api/
        ├── dependencies.py      ← UPDATE (sync)
        └── routes/
            ├── auth.py          ← UPDATE (sync)
            ├── quiz.py          ← UPDATE (sync)
            ├── dashboard.py     ← UPDATE (sync)
            ├── feedback.py      ← UPDATE (sync)
            └── leaderboard.py   ← UPDATE (sync)
```

---

## ⚡ Quick Start (Ringkasan)

```bash
# 1. Start XAMPP (Apache + MySQL)
# 2. Buat database quizipa_db di phpMyAdmin
# 3. Setup backend:
cd backend
copy .env.example .env   # Windows
pip install -r requirements.txt
python seed.py
uvicorn app.main:app --reload

# 4. Setup frontend (terminal baru):
cd frontend
npm install
npm run dev

# 5. Buka http://localhost:3000
# Login: student@quizipa.com / student123
```

---

## ⚠️ Keterbatasan

1. **bcrypt hash di SQL** — hash di file `.sql` mungkin tidak cocok dengan versi bcrypt yang diinstall. Jika login gagal, jalankan `python seed.py` untuk generate hash yang benar secara otomatis.
2. **JSON di MySQL 5.6** — MySQL 5.6 ke bawah tidak support tipe JSON. XAMPP modern (MySQL 5.7+) sudah support.
3. **Async dihilangkan** — Migration ini menyederhanakan ke synchronous untuk kompatibilitas penuh dengan XAMPP.
4. **BERT tidak diinstall** — Analyzer menggunakan Lexicon-based (tanpa GPU/model besar) untuk kemudahan deployment di laptop mahasiswa.
