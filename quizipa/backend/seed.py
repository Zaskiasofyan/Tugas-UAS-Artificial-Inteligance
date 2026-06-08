"""
Seed script untuk QUIZIPA - MySQL/XAMPP
Jalankan dengan: python seed.py
"""
import uuid
import logging
import sys
import os

# Tambahkan direktori backend ke sys.path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from app.db.session import SessionLocal, engine
from app.db.base import Base
from app.models import models  # noqa
from app.models.models import (
    User, Category, Question, Quiz, QuizResult, Feedback, Leaderboard
)
from app.core.security import get_password_hash

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


def seed():
    # Buat semua tabel jika belum ada
    Base.metadata.create_all(bind=engine)
    logger.info("✓ Database tables ready")

    db = SessionLocal()
    try:
        # ──────────────────────────────────────────────
        # 1. USERS
        # ──────────────────────────────────────────────
        teacher_email = "teacher@quizipa.com"
        student_email = "student@quizipa.com"

        teacher = db.query(User).filter(User.email == teacher_email).first()
        if not teacher:
            teacher = User(
                id=str(uuid.uuid4()),
                name="Bu Kimia",
                email=teacher_email,
                hashed_password=get_password_hash("teacher123"),
                role="teacher",
                is_active=True,
                is_email_verified=True,
            )
            db.add(teacher)
            logger.info(f"✓ Teacher created: {teacher_email}")
        else:
            logger.info(f"  Teacher already exists: {teacher_email}")

        student = db.query(User).filter(User.email == student_email).first()
        if not student:
            student = User(
                id=str(uuid.uuid4()),
                name="Budi Santoso",
                email=student_email,
                hashed_password=get_password_hash("student123"),
                role="student",
                is_active=True,
                is_email_verified=True,
            )
            db.add(student)
            logger.info(f"✓ Student created: {student_email}")

        # Extra students
        extra_students_data = [
            ("Siti Rahayu", "siti@quizipa.com"),
            ("Ahmad Fauzi", "ahmad@quizipa.com"),
            ("Dewi Lestari", "dewi@quizipa.com"),
        ]
        extra_students = []
        for name, email in extra_students_data:
            u = db.query(User).filter(User.email == email).first()
            if not u:
                u = User(
                    id=str(uuid.uuid4()),
                    name=name,
                    email=email,
                    hashed_password=get_password_hash("student123"),
                    role="student",
                    is_active=True,
                    is_email_verified=True,
                )
                db.add(u)
            extra_students.append(u)

        db.flush()

        # ──────────────────────────────────────────────
        # 2. CATEGORIES
        # ──────────────────────────────────────────────
        categories_data = [
            ("Alkali Metals", "Logam sangat reaktif di Golongan 1", "⚗️", 6),
            ("Alkaline Earth Metals", "Logam reaktif di Golongan 2", "🧪", 6),
            ("Transition Metals", "Logam blok-d", "⚙️", 38),
            ("Noble Gases", "Gas inert di Golongan 18", "💨", 6),
            ("Reactive Non-Metals", "Non-logam blok-p", "🔥", 9),
            ("Metalloids", "Semilogam", "🔬", 7),
            ("Lanthanides", "Unsur tanah jarang", "✨", 15),
            ("Actinides", "Unsur radioaktif", "☢️", 15),
            ("Post-Transition Metals", "Logam lunak blok-p", "🏗️", 6),
            ("Unknown Properties", "Unsur dengan sifat diprediksi", "❓", 5),
        ]

        db_categories = []
        for i, (name, desc, icon, elem_count) in enumerate(categories_data):
            cat = db.query(Category).filter(Category.name == name).first()
            if not cat:
                cat = Category(
                    id=str(uuid.uuid4()),
                    name=name,
                    description=desc,
                    icon=icon,
                    element_count=elem_count,
                )
                db.add(cat)
                logger.info(f"  + Category: {name}")
            db_categories.append(cat)

        db.flush()

        alkali_cat = db_categories[0]
        noble_cat = db_categories[3]
        nonmetal_cat = db_categories[4]

        # ──────────────────────────────────────────────
        # 3. QUIZZES
        # ──────────────────────────────────────────────
        quiz_alkali = db.query(Quiz).filter(Quiz.name == "Alkali Metals Quiz").first()
        if not quiz_alkali:
            quiz_alkali = Quiz(
                id=str(uuid.uuid4()),
                category_id=alkali_cat.id,
                name="Alkali Metals Quiz",
                description="Uji pengetahuanmu tentang Logam Alkali dan sifat-sifatnya",
                total_questions=5,
                time_limit=300,
                passing_score=70,
            )
            db.add(quiz_alkali)
            logger.info("  + Quiz: Alkali Metals Quiz")

        quiz_noble = db.query(Quiz).filter(Quiz.name == "Noble Gases Quiz").first()
        if not quiz_noble:
            quiz_noble = Quiz(
                id=str(uuid.uuid4()),
                category_id=noble_cat.id,
                name="Noble Gases Quiz",
                description="Gas mulia dan konfigurasi elektronnya",
                total_questions=5,
                time_limit=300,
                passing_score=70,
            )
            db.add(quiz_noble)

        db.flush()

        # ──────────────────────────────────────────────
        # 4. QUESTIONS
        # ──────────────────────────────────────────────
        alkali_questions = [
            {
                "text": "Manakah yang termasuk Logam Alkali?",
                "options": ["Lithium (Li)", "Kalsium (Ca)", "Besi (Fe)", "Helium (He)"],
                "correct": "Lithium (Li)",
                "difficulty": "easy",
                "explanation": "Lithium (Li) adalah logam alkali di Golongan 1. Ca adalah logam alkali tanah, Fe adalah logam transisi, He adalah gas mulia.",
            },
            {
                "text": "Apa simbol unsur untuk Natrium?",
                "options": ["Na", "Nt", "N", "Nm"],
                "correct": "Na",
                "difficulty": "easy",
                "explanation": "Simbol Na berasal dari nama Latin 'Natrium'. Natrium adalah logam alkali dengan nomor atom 11.",
            },
            {
                "text": "Berapa jumlah elektron valensi Logam Alkali?",
                "options": ["1", "2", "7", "8"],
                "correct": "1",
                "difficulty": "medium",
                "explanation": "Semua Logam Alkali memiliki 1 elektron valensi di kulit terluar, membuat mereka sangat reaktif.",
            },
            {
                "text": "Logam Alkali mana yang paling reaktif?",
                "options": ["Fransium (Fr)", "Lithium (Li)", "Natrium (Na)", "Kalium (K)"],
                "correct": "Fransium (Fr)",
                "difficulty": "hard",
                "explanation": "Fransium (Fr) adalah logam alkali paling reaktif karena elektron valensinya paling jauh dari inti atom, sehingga paling mudah dilepas.",
            },
            {
                "text": "Apa yang terjadi jika Logam Alkali bereaksi dengan air?",
                "options": [
                    "Menghasilkan hidrogen dan basa",
                    "Menghasilkan oksigen dan asam",
                    "Tidak bereaksi",
                    "Menghasilkan garam saja",
                ],
                "correct": "Menghasilkan hidrogen dan basa",
                "difficulty": "medium",
                "explanation": "Logam alkali + air → basa (hidroksida) + gas hidrogen. Contoh: 2Na + 2H₂O → 2NaOH + H₂",
            },
        ]

        for i, q_data in enumerate(alkali_questions):
            exists = db.query(Question).filter(
                Question.category_id == alkali_cat.id,
                Question.text == q_data["text"]
            ).first()
            if not exists:
                q = Question(
                    id=str(uuid.uuid4()),
                    category_id=alkali_cat.id,
                    text=q_data["text"],
                    options=q_data["options"],
                    correct_answer=q_data["correct"],
                    difficulty=q_data["difficulty"],
                    explanation=q_data["explanation"],
                )
                db.add(q)

        noble_questions = [
            {
                "text": "Gas mulia mana yang pertama kali ditemukan?",
                "options": ["Helium (He)", "Neon (Ne)", "Argon (Ar)", "Xenon (Xe)"],
                "correct": "Helium (He)",
                "difficulty": "medium",
                "explanation": "Helium pertama kali ditemukan di matahari melalui spektroskopi pada 1868, sebelum ditemukan di Bumi.",
            },
            {
                "text": "Mengapa Gas Mulia sangat stabil?",
                "options": [
                    "Kulit valensi penuh (8 elektron)",
                    "Memiliki 1 elektron valensi",
                    "Bersifat logam",
                    "Mudah bereaksi dengan air",
                ],
                "correct": "Kulit valensi penuh (8 elektron)",
                "difficulty": "easy",
                "explanation": "Gas mulia memiliki konfigurasi elektron oktet yang stabil (8 elektron di kulit terluar), kecuali He yang memiliki 2 elektron.",
            },
            {
                "text": "Gas mulia yang digunakan dalam lampu neon adalah?",
                "options": ["Neon (Ne)", "Argon (Ar)", "Xenon (Xe)", "Krypton (Kr)"],
                "correct": "Neon (Ne)",
                "difficulty": "easy",
                "explanation": "Neon digunakan dalam lampu neon karena menghasilkan cahaya merah-oranye yang khas saat dialiri listrik.",
            },
            {
                "text": "Gas mulia mana yang digunakan dalam balon udara karena ringan dan tidak mudah terbakar?",
                "options": ["Helium (He)", "Neon (Ne)", "Argon (Ar)", "Radon (Rn)"],
                "correct": "Helium (He)",
                "difficulty": "easy",
                "explanation": "Helium digunakan dalam balon karena sangat ringan (nomor atom 2) dan tidak mudah terbakar, tidak seperti hidrogen.",
            },
            {
                "text": "Berapa nomor golongan Gas Mulia dalam tabel periodik?",
                "options": ["18", "1", "17", "8"],
                "correct": "18",
                "difficulty": "easy",
                "explanation": "Gas mulia berada di Golongan 18 (VIIIA), yaitu kolom paling kanan dalam tabel periodik.",
            },
        ]

        for i, q_data in enumerate(noble_questions):
            exists = db.query(Question).filter(
                Question.category_id == noble_cat.id,
                Question.text == q_data["text"]
            ).first()
            if not exists:
                q = Question(
                    id=str(uuid.uuid4()),
                    category_id=noble_cat.id,
                    text=q_data["text"],
                    options=q_data["options"],
                    correct_answer=q_data["correct"],
                    difficulty=q_data["difficulty"],
                    explanation=q_data["explanation"],
                )
                db.add(q)

        db.flush()

        # ──────────────────────────────────────────────
        # 5. SAMPLE QUIZ RESULTS
        # ──────────────────────────────────────────────
        if quiz_alkali and student:
            existing_result = db.query(QuizResult).filter(
                QuizResult.user_id == student.id,
                QuizResult.quiz_id == quiz_alkali.id
            ).first()
            if not existing_result:
                result = QuizResult(
                    id=str(uuid.uuid4()),
                    user_id=student.id,
                    quiz_id=quiz_alkali.id,
                    score=80,
                    correct_answers=4,
                    total_questions=5,
                    time_spent=240,
                    answers={},
                )
                db.add(result)
                logger.info("  + Sample quiz result added")

        # ──────────────────────────────────────────────
        # 6. SAMPLE FEEDBACK WITH AI ANALYSIS
        # ──────────────────────────────────────────────
        if quiz_alkali and student:
            existing_fb = db.query(Feedback).filter(
                Feedback.user_id == student.id,
                Feedback.quiz_id == quiz_alkali.id
            ).first()
            if not existing_fb:
                fb = Feedback(
                    id=str(uuid.uuid4()),
                    user_id=student.id,
                    quiz_id=quiz_alkali.id,
                    comment="Quiz ini sangat bagus dan menyenangkan! Saya paham tentang logam alkali. Soalnya menarik dan penjelasannya jelas.",
                    rating=5,
                    emotion_emoji="😊",
                    sentiment="positive",
                    sentiment_score=0.85,
                    emotion_breakdown={"happy": 0.7, "neutral": 0.2, "sad": 0.0, "confused": 0.0, "frustrated": 0.1},
                    keywords=["bagus", "menyenangkan", "paham", "menarik", "jelas"],
                    recommendation="Luar biasa! Terus semangat belajar kimia!",
                )
                db.add(fb)
                logger.info("  + Sample feedback added")

        db.commit()
        logger.info("")
        logger.info("=" * 50)
        logger.info("✅ DATABASE SEED BERHASIL!")
        logger.info("=" * 50)
        logger.info("")
        logger.info("🔑 Akun Test:")
        logger.info(f"  Teacher : teacher@quizipa.com / teacher123")
        logger.info(f"  Student : student@quizipa.com / student123")
        logger.info("")
        logger.info("📚 Data yang dibuat:")
        logger.info(f"  - {len(categories_data)} kategori")
        logger.info(f"  - 2 quiz (Alkali + Noble Gases)")
        logger.info(f"  - {len(alkali_questions) + len(noble_questions)} pertanyaan")
        logger.info(f"  - Sample quiz result dan feedback")
        logger.info("")

    except Exception as e:
        db.rollback()
        logger.error(f"❌ Seed failed: {e}")
        raise
    finally:
        db.close()


if __name__ == "__main__":
    seed()
