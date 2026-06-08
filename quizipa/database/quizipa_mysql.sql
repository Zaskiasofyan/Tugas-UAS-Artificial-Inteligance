-- ============================================================
-- QUIZIPA MySQL Database Schema
-- ============================================================
-- For use with XAMPP/phpMyAdmin
-- Host: localhost
-- Port: 3306
-- User: root
-- Password: (empty)
-- ============================================================

-- Create database
CREATE DATABASE IF NOT EXISTS quizipa_db;
USE quizipa_db;

-- ============================================================
-- TABLE: users
-- ============================================================
CREATE TABLE IF NOT EXISTS users (
    id VARCHAR(36) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    hashed_password VARCHAR(255) NOT NULL,
    role ENUM('student', 'teacher', 'admin') NOT NULL DEFAULT 'student',
    avatar_url VARCHAR(500),
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    is_email_verified BOOLEAN NOT NULL DEFAULT FALSE,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_user_email_role (email, role),
    INDEX idx_user_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- TABLE: categories
-- ============================================================
CREATE TABLE IF NOT EXISTS categories (
    id VARCHAR(36) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description LONGTEXT,
    icon VARCHAR(255),
    element_count INT DEFAULT 0,
    display_order INT DEFAULT 0,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_category_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- TABLE: questions
-- ============================================================
CREATE TABLE IF NOT EXISTS questions (
    id VARCHAR(36) PRIMARY KEY,
    category_id VARCHAR(36) NOT NULL,
    text LONGTEXT NOT NULL,
    options JSON NOT NULL,
    correct_answer VARCHAR(255) NOT NULL,
    difficulty ENUM('easy', 'medium', 'hard') NOT NULL DEFAULT 'medium',
    explanation LONGTEXT,
    display_order INT DEFAULT 0,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE,
    INDEX idx_question_category (category_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- TABLE: quizzes
-- ============================================================
CREATE TABLE IF NOT EXISTS quizzes (
    id VARCHAR(36) PRIMARY KEY,
    category_id VARCHAR(36) NOT NULL,
    name VARCHAR(255) NOT NULL,
    description LONGTEXT,
    total_questions INT DEFAULT 10,
    time_limit INT DEFAULT 600,
    passing_score INT DEFAULT 70,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE,
    INDEX idx_quiz_category (category_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- TABLE: quiz_results
-- ============================================================
CREATE TABLE IF NOT EXISTS quiz_results (
    id VARCHAR(36) PRIMARY KEY,
    user_id VARCHAR(36) NOT NULL,
    quiz_id VARCHAR(36) NOT NULL,
    score INT NOT NULL,
    correct_answers INT NOT NULL,
    wrong_answers INT DEFAULT 0,
    total_questions INT NOT NULL,
    time_spent INT DEFAULT 0,
    answers JSON,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (quiz_id) REFERENCES quizzes(id) ON DELETE CASCADE,
    INDEX idx_quiz_result_user_quiz (user_id, quiz_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- TABLE: feedbacks
-- ============================================================
CREATE TABLE IF NOT EXISTS feedbacks (
    id VARCHAR(36) PRIMARY KEY,
    user_id VARCHAR(36) NOT NULL,
    quiz_id VARCHAR(36) NOT NULL,
    quiz_result_id VARCHAR(36),
    comment LONGTEXT NOT NULL,
    rating INT,
    emotion_emoji VARCHAR(255),
    sentiment ENUM('positive', 'negative', 'neutral') DEFAULT 'neutral',
    sentiment_score FLOAT DEFAULT 0.5,
    emotion_breakdown JSON,
    keywords JSON,
    recommendation LONGTEXT,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (quiz_id) REFERENCES quizzes(id) ON DELETE CASCADE,
    FOREIGN KEY (quiz_result_id) REFERENCES quiz_results(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- TABLE: leaderboards (for ranking)
-- ============================================================
CREATE TABLE IF NOT EXISTS leaderboards (
    id VARCHAR(36) PRIMARY KEY,
    user_id VARCHAR(36) UNIQUE NOT NULL,
    total_points INT DEFAULT 0,
    quiz_completed INT DEFAULT 0,
    categories_mastered INT DEFAULT 0,
    rank INT,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- TABLE: achievements
-- ============================================================
CREATE TABLE IF NOT EXISTS achievements (
    id VARCHAR(36) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description LONGTEXT,
    icon VARCHAR(255),
    condition_json JSON,
    points_reward INT DEFAULT 0,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- SAMPLE DATA: Users
-- ============================================================
INSERT INTO users (id, name, email, hashed_password, role, is_active, is_email_verified) 
VALUES 
('teacher-001', 'Bu Kimia', 'teacher@quizipa.com', '$2b$12$6pI8bJlZP8nYIXfQC0jbuO1HXMz0oFl7rRZaE9nE8RJLrLLZLv10q', 'teacher', TRUE, TRUE),
('student-001', 'Budi Santoso', 'student@quizipa.com', '$2b$12$6pI8bJlZP8nYIXfQC0jbuO1HXMz0oFl7rRZaE9nE8RJLrLLZLv10q', 'student', TRUE, TRUE),
('student-002', 'Siti Rahayu', 'siti@quizipa.com', '$2b$12$6pI8bJlZP8nYIXfQC0jbuO1HXMz0oFl7rRZaE9nE8RJLrLLZLv10q', 'student', TRUE, TRUE),
('student-003', 'Ahmad Fauzi', 'ahmad@quizipa.com', '$2b$12$6pI8bJlZP8nYIXfQC0jbuO1HXMz0oFl7rRZaE9nE8RJLrLLZLv10q', 'student', TRUE, TRUE),
('student-004', 'Dewi Lestari', 'dewi@quizipa.com', '$2b$12$6pI8bJlZP8nYIXfQC0jbuO1HXMz0oFl7rRZaE9nE8RJLrLLZLv10q', 'student', TRUE, TRUE);

-- ============================================================
-- SAMPLE DATA: Categories
-- ============================================================
INSERT INTO categories (id, name, description, icon, element_count, display_order) 
VALUES 
('cat-001', 'Alkali Metals', 'Logam sangat reaktif di Golongan 1', '⚗️', 6, 1),
('cat-002', 'Alkaline Earth Metals', 'Logam reaktif di Golongan 2', '🧪', 6, 2),
('cat-003', 'Transition Metals', 'Logam blok-d', '⚙️', 38, 3),
('cat-004', 'Noble Gases', 'Gas inert di Golongan 18', '💨', 6, 4),
('cat-005', 'Reactive Non-Metals', 'Non-logam blok-p', '🔥', 9, 5),
('cat-006', 'Halogens', 'Golongan 17 - sangat reaktif', '☢️', 5, 6),
('cat-007', 'Lanthanides', 'Elemen f-blok (57-71)', '✨', 15, 7),
('cat-008', 'Actinides', 'Elemen radioaktif (90-103)', '⚛️', 14, 8),
('cat-009', 'Metalloids', 'Semi-logam (B, Si, Ge, As, Sb, Te, At)', '🔷', 7, 9),
('cat-010', 'Other Metals', 'Logam lainnya - post-transition', '🪙', 10, 10);

-- ============================================================
-- SAMPLE DATA: Questions (Alkali Metals)
-- ============================================================
INSERT INTO questions (id, category_id, text, options, correct_answer, difficulty, explanation, display_order) 
VALUES 
('q-001', 'cat-001', 'Logam alkali manakah yang paling reaktif?', '["Lithium", "Sodium", "Potassium", "Francium"]', 'Francium', 'medium', 'Francium adalah elemen paling reaktif di kelompok alkali metals karena memiliki ukuran atom terbesar dan electron terliar paling jauh dari inti.', 1),
('q-002', 'cat-001', 'Apa konfigurasi elektron untuk Sodium (Na)?', '["[Ne] 3s1", "[Ne] 3s2 3p1", "[Ne] 3p1", "[Ne] 3s2"]', '[Ne] 3s1', 'medium', 'Sodium memiliki 11 elektron, konfigurasinya adalah [Ne] 3s1, dengan satu elektron di orbital 3s.', 2),
('q-003', 'cat-001', 'Berapa jumlah proton dalam Lithium?', '["2", "3", "4", "5"]', '3', 'easy', 'Lithium (Li) adalah elemen ke-3 dalam tabel periodik, memiliki 3 proton.', 3),
('q-004', 'cat-001', 'Reaksi antara Potassium dengan air menghasilkan apa?', '["KOH dan H2", "K2O dan H2O", "KH dan O2", "K2O2 dan H2"]', 'KOH dan H2', 'medium', 'Potassium bereaksi dengan air menghasilkan Potassium Hydroxide (KOH) dan gas Hydrogen (H2).', 4),
('q-005', 'cat-001', 'Alkali metal mana yang memiliki titik didih terendah?', '["Lithium", "Sodium", "Potassium", "Rubidium"]', 'Lithium', 'hard', 'Lithium memiliki titik didih terendah (1342°C) di antara alkali metals karena memiliki ukuran atom terkecil.', 5);

-- ============================================================
-- SAMPLE DATA: Questions (Noble Gases)
-- ============================================================
INSERT INTO questions (id, category_id, text, options, correct_answer, difficulty, explanation, display_order) 
VALUES 
('q-101', 'cat-004', 'Gas mulia manakah yang paling berat?', '["Helium", "Neon", "Argon", "Radon"]', 'Radon', 'medium', 'Radon (Rn) adalah gas mulia terberat dan radioaktif dengan nomor atom 86.', 1),
('q-102', 'cat-004', 'Mengapa gas mulia tidak reaktif?', '["Memiliki kulit elektron penuh", "Terlalu ringan", "Terlalu berat", "Tidak memiliki proton"]', 'Memiliki kulit elektron penuh', 'medium', 'Gas mulia memiliki kulit elektron terluarnya penuh (oktet atau duet), sehingga tidak perlu berbagi atau menerima elektron.', 2),
('q-103', 'cat-004', 'Berapa banyak elektron yang dimiliki Neon?', '["8", "10", "18", "2"]', '10', 'easy', 'Neon (Ne) adalah elemen ke-10 dengan 10 elektron dan konfigurasi [He] 2s2 2p6.', 3),
('q-104', 'cat-004', 'Gas mulia mana yang digunakan dalam tanda lampu neon?', '["Helium", "Neon", "Argon", "Xenon"]', 'Neon', 'easy', 'Gas Neon digunakan dalam tanda lampu neon karena menghasilkan warna merah yang terang ketika dialiri listrik.', 4),
('q-105', 'cat-004', 'Apa produk utama saat Xenon bereaksi dengan Fluorine?', '["XeF2", "XeF4", "XeF6", "Semua di atas mungkin"]', 'Semua di atas mungkin', 'hard', 'Xenon dapat membentuk berbagai fluorida seperti XeF2, XeF4, dan XeF6, tergantung kondisi reaksi.', 5);

-- ============================================================
-- SAMPLE DATA: Quizzes
-- ============================================================
INSERT INTO quizzes (id, category_id, name, description, total_questions, time_limit, passing_score) 
VALUES 
('quiz-001', 'cat-001', 'Alkali Metals Quiz', 'Test your knowledge about alkali metals (Group 1)', 5, 600, 60),
('quiz-002', 'cat-004', 'Noble Gases Quiz', 'Test your knowledge about noble gases (Group 18)', 5, 600, 60);

-- ============================================================
-- SAMPLE DATA: Quiz Results
-- ============================================================
INSERT INTO quiz_results (id, user_id, quiz_id, score, correct_answers, total_questions, time_spent, answers) 
VALUES 
('result-001', 'student-001', 'quiz-001', 80, 4, 5, 450, '{"q-001": "Francium", "q-002": "[Ne] 3s1", "q-003": "3", "q-004": "KOH dan H2", "q-005": "Lithium"}'),
('result-002', 'student-002', 'quiz-001', 60, 3, 5, 520, '{"q-001": "Francium", "q-002": "[Ne] 3s2 3p1", "q-003": "3", "q-004": "KOH dan H2", "q-005": "Sodium"}'),
('result-003', 'student-001', 'quiz-002', 100, 5, 5, 380, '{"q-101": "Radon", "q-102": "Memiliki kulit elektron penuh", "q-103": "10", "q-104": "Neon", "q-105": "Semua di atas mungkin"}');

-- ============================================================
-- SAMPLE DATA: Feedbacks
-- ============================================================
INSERT INTO feedbacks (id, user_id, quiz_id, quiz_result_id, comment, rating, emotion_emoji, sentiment, sentiment_score, emotion_breakdown, keywords, recommendation) 
VALUES 
('fb-001', 'student-001', 'quiz-001', 'result-001', 'Soal alkali metals sangat mudah dan menyenangkan! Saya suka cara penjelasannya. Terima kasih!', 5, 'smile', 'positive', 0.85, '{"happy": 0.8, "confused": 0.05, "frustrated": 0.05, "neutral": 0.05, "sad": 0.05}', '["mudah", "menyenangkan", "penjelasan", "terima", "kasih"]', 'Great! Keep up the momentum and continue learning.'),
('fb-002', 'student-002', 'quiz-001', 'result-002', 'Soalnya agak membingungkan, terutama nomor 2 dan 5. Perlu penjelasan lebih detail.', 3, 'meh', 'neutral', 0.55, '{"confused": 0.6, "neutral": 0.25, "frustrated": 0.1, "happy": 0.04, "sad": 0.01}', '["membingungkan", "soal", "penjelasan", "detail", "nomor"]', 'Your feedback is valuable. Please share more details to help us improve.');

-- ============================================================
-- SAMPLE DATA: Leaderboards
-- ============================================================
INSERT INTO leaderboards (id, user_id, total_points, quiz_completed, categories_mastered, rank) 
VALUES 
('lb-001', 'student-001', 180, 2, 1, 1),
('lb-002', 'student-002', 60, 1, 0, 2),
('lb-003', 'student-003', 0, 0, 0, 3),
('lb-004', 'student-004', 0, 0, 0, 4);

-- ============================================================
-- END OF QUIZIPA MYSQL DATABASE SCHEMA
-- ============================================================
