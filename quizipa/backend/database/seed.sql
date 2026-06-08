-- SQL Seed data for QUIZIPA
-- Ensure schema is created first

-- INSERT Users (password is 'password123' hashed using bcrypt)
INSERT INTO users (id, name, email, hashed_password, role, is_active, is_email_verified) VALUES 
('11111111-1111-1111-1111-111111111111', 'Student Demo', 'student@example.com', '$2b$12$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW', 'student', true, true),
('22222222-2222-2222-2222-222222222222', 'Teacher Demo', 'teacher@example.com', '$2b$12$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW', 'teacher', true, true);

-- INSERT Categories
INSERT INTO categories (id, name, description, "order") VALUES 
('c1000000-0000-0000-0000-000000000000', 'Alkali Metals', 'Highly reactive metals in Group 1', 0),
('c2000000-0000-0000-0000-000000000000', 'Alkaline Earth Metals', 'Reactive metals in Group 2', 1),
('c3000000-0000-0000-0000-000000000000', 'Transition Metals', 'Metals in the d-block', 2),
('c4000000-0000-0000-0000-000000000000', 'Post-Transition Metals', 'Soft metals in the p-block', 3),
('c5000000-0000-0000-0000-000000000000', 'Metalloids', 'Elements with properties of both metals and non-metals', 4),
('c6000000-0000-0000-0000-000000000000', 'Reactive Non-Metals', 'Non-metals in the p-block', 5),
('c7000000-0000-0000-0000-000000000000', 'Noble Gases', 'Inert gases in Group 18', 6),
('c8000000-0000-0000-0000-000000000000', 'Lanthanides', 'Rare earth elements', 7),
('c9000000-0000-0000-0000-000000000000', 'Actinides', 'Radioactive elements', 8),
('c0000000-0000-0000-0000-000000000000', 'Unknown Properties', 'Elements with predicted or unknown properties', 9);

-- INSERT Quiz
INSERT INTO quizzes (id, category_id, name, description, total_questions, time_limit, passing_score) VALUES 
('q1000000-0000-0000-0000-000000000000', 'c1000000-0000-0000-0000-000000000000', 'Basic Alkali Metals Quiz', 'Test your knowledge on Alkali Metals', 3, 300, 70);

-- INSERT Questions
INSERT INTO questions (id, category_id, text, options, correct_answer, difficulty, "order") VALUES 
('qs100000-0000-0000-0000-000000000000', 'c1000000-0000-0000-0000-000000000000', 'Which of the following is an Alkali Metal?', '["Lithium", "Calcium", "Iron", "Helium"]', 'Lithium', 'easy', 1),
('qs200000-0000-0000-0000-000000000000', 'c1000000-0000-0000-0000-000000000000', 'What is the symbol for Sodium?', '["So", "Na", "S", "Nd"]', 'Na', 'easy', 2),
('qs300000-0000-0000-0000-000000000000', 'c1000000-0000-0000-0000-000000000000', 'How many valence electrons do Alkali Metals have?', '["1", "2", "7", "8"]', '1', 'medium', 3);
