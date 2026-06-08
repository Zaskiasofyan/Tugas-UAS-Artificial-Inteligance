import asyncio
import logging
import uuid
import json

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.security import get_password_hash
from app.db.session import engine, AsyncSessionLocal
from app.models.models import User, UserRole, Category, Question, DifficultyLevel, Quiz

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

async def seed_data():
    logger.info("Seeding database...")
    async with AsyncSessionLocal() as db:
        
        # 1. Check if users exist, create if not
        result = await db.execute(select(User).where(User.email == "student@example.com"))
        if not result.scalars().first():
            student = User(
                id=str(uuid.uuid4()),
                name="Student Demo",
                email="student@example.com",
                hashed_password=get_password_hash("password123"),
                role=UserRole.STUDENT,
                is_active=True,
                is_email_verified=True
            )
            db.add(student)
            
        result = await db.execute(select(User).where(User.email == "teacher@example.com"))
        if not result.scalars().first():
            teacher = User(
                id=str(uuid.uuid4()),
                name="Teacher Demo",
                email="teacher@example.com",
                hashed_password=get_password_hash("password123"),
                role=UserRole.TEACHER,
                is_active=True,
                is_email_verified=True
            )
            db.add(teacher)

        # 2. Categories
        categories_data = [
            {"name": "Alkali Metals", "desc": "Highly reactive metals in Group 1"},
            {"name": "Alkaline Earth Metals", "desc": "Reactive metals in Group 2"},
            {"name": "Transition Metals", "desc": "Metals in the d-block"},
            {"name": "Post-Transition Metals", "desc": "Soft metals in the p-block"},
            {"name": "Metalloids", "desc": "Elements with properties of both metals and non-metals"},
            {"name": "Reactive Non-Metals", "desc": "Non-metals in the p-block"},
            {"name": "Noble Gases", "desc": "Inert gases in Group 18"},
            {"name": "Lanthanides", "desc": "Rare earth elements"},
            {"name": "Actinides", "desc": "Radioactive elements"},
            {"name": "Unknown Properties", "desc": "Elements with predicted or unknown properties"}
        ]
        
        db_categories = []
        for i, cat_data in enumerate(categories_data):
            result = await db.execute(select(Category).where(Category.name == cat_data["name"]))
            existing_cat = result.scalars().first()
            if not existing_cat:
                cat = Category(
                    id=str(uuid.uuid4()),
                    name=cat_data["name"],
                    description=cat_data["desc"],
                    order=i
                )
                db.add(cat)
                db_categories.append(cat)
            else:
                db_categories.append(existing_cat)
                
        await db.flush()

        # 3. Quizzes and Questions
        # We will add a sample quiz to the first category (Alkali Metals)
        if len(db_categories) > 0:
            alkali_cat = db_categories[0]
            
            result = await db.execute(select(Quiz).where(Quiz.name == "Basic Alkali Metals Quiz"))
            if not result.scalars().first():
                quiz = Quiz(
                    id=str(uuid.uuid4()),
                    category_id=alkali_cat.id,
                    name="Basic Alkali Metals Quiz",
                    description="Test your knowledge on Alkali Metals",
                    total_questions=3,
                    time_limit=300,
                    passing_score=70
                )
                db.add(quiz)
                await db.flush()
                
                # Add Questions
                q1 = Question(
                    id=str(uuid.uuid4()),
                    category_id=alkali_cat.id,
                    text="Which of the following is an Alkali Metal?",
                    options=["Lithium", "Calcium", "Iron", "Helium"],
                    correct_answer="Lithium",
                    difficulty=DifficultyLevel.EASY,
                    order=1
                )
                q2 = Question(
                    id=str(uuid.uuid4()),
                    category_id=alkali_cat.id,
                    text="What is the symbol for Sodium?",
                    options=["So", "Na", "S", "Nd"],
                    correct_answer="Na",
                    difficulty=DifficultyLevel.EASY,
                    order=2
                )
                q3 = Question(
                    id=str(uuid.uuid4()),
                    category_id=alkali_cat.id,
                    text="How many valence electrons do Alkali Metals have?",
                    options=["1", "2", "7", "8"],
                    correct_answer="1",
                    difficulty=DifficultyLevel.MEDIUM,
                    order=3
                )
                db.add_all([q1, q2, q3])
                
        await db.commit()
        logger.info("Database seeded successfully!")

if __name__ == "__main__":
    asyncio.run(seed_data())
