-- ============================================================
-- QUIZIPA MySQL Database - Import via phpMyAdmin
-- ============================================================
-- Cara import: buka phpMyAdmin → Import → pilih file ini
-- ============================================================

CREATE DATABASE IF NOT EXISTS quizipa_db
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE quizipa_db;

-- ── TABLES ───────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS users (
    id VARCHAR(36) NOT NULL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    hashed_password VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'student',
    avatar_url VARCHAR(500),
    is_active TINYINT(1) NOT NULL DEFAULT 1,
    is_email_verified TINYINT(1) NOT NULL DEFAULT 0,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_user_email (email),
    INDEX idx_user_email_role (email, role)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


CREATE TABLE IF NOT EXISTS categories (
    id VARCHAR(36) NOT NULL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    icon VARCHAR(255),
    element_count INT NOT NULL DEFAULT 0,
    `order` INT NOT NULL DEFAULT 0,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_category_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


CREATE TABLE IF NOT EXISTS quizzes (
    id VARCHAR(36) NOT NULL PRIMARY KEY,
    category_id VARCHAR(36) NOT NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    total_questions INT NOT NULL DEFAULT 10,
    time_limit INT NOT NULL DEFAULT 600,
    passing_score INT NOT NULL DEFAULT 70,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE,
    INDEX idx_quiz_category (category_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


CREATE TABLE IF NOT EXISTS questions (
    id VARCHAR(36) NOT NULL PRIMARY KEY,
    category_id VARCHAR(36) NOT NULL,
    text TEXT NOT NULL,
    options JSON NOT NULL,
    correct_answer VARCHAR(255) NOT NULL,
    difficulty VARCHAR(10) NOT NULL DEFAULT 'medium',
    explanation TEXT,
    `order` INT NOT NULL DEFAULT 0,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE,
    INDEX idx_question_category (category_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


CREATE TABLE IF NOT EXISTS quiz_results (
    id VARCHAR(36) NOT NULL PRIMARY KEY,
    user_id VARCHAR(36) NOT NULL,
    quiz_id VARCHAR(36) NOT NULL,
    score INT NOT NULL,
    correct_answers INT NOT NULL,
    total_questions INT NOT NULL,
    time_spent INT NOT NULL DEFAULT 0,
    answers JSON,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (quiz_id) REFERENCES quizzes(id) ON DELETE CASCADE,
    INDEX idx_result_user (user_id),
    INDEX idx_result_quiz (quiz_id),
    INDEX idx_quiz_result_user_quiz (user_id, quiz_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


CREATE TABLE IF NOT EXISTS feedbacks (
    id VARCHAR(36) NOT NULL PRIMARY KEY,
    user_id VARCHAR(36) NOT NULL,
    quiz_id VARCHAR(36) NOT NULL,
    quiz_result_id VARCHAR(36),
    comment TEXT NOT NULL,
    rating INT,
    emotion_emoji VARCHAR(10),
    sentiment VARCHAR(20),
    sentiment_score DECIMAL(4,3),
    emotion_breakdown JSON,
    keywords JSON,
    recommendation TEXT,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (quiz_id) REFERENCES quizzes(id) ON DELETE CASCADE,
    FOREIGN KEY (quiz_result_id) REFERENCES quiz_results(id) ON DELETE SET NULL,
    INDEX idx_feedback_user (user_id),
    INDEX idx_feedback_quiz (quiz_id),
    INDEX idx_feedback_user_quiz (user_id, quiz_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


CREATE TABLE IF NOT EXISTS leaderboards (
    id VARCHAR(36) NOT NULL PRIMARY KEY,
    user_id VARCHAR(36) NOT NULL UNIQUE,
    total_points INT NOT NULL DEFAULT 0,
    quiz_completed INT NOT NULL DEFAULT 0,
    categories_mastered INT NOT NULL DEFAULT 0,
    rank INT,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_leaderboard_user (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


CREATE TABLE IF NOT EXISTS achievements (
    id VARCHAR(36) NOT NULL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    icon VARCHAR(255),
    `condition` JSON,
    points_reward INT NOT NULL DEFAULT 50,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


CREATE TABLE IF NOT EXISTS analytics_logs (
    id VARCHAR(36) NOT NULL PRIMARY KEY,
    user_id VARCHAR(36),
    event_type VARCHAR(100) NOT NULL,
    event_data JSON,
    timestamp VARCHAR(50) NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_analytics_user (user_id),
    INDEX idx_analytics_event (event_type),
    INDEX idx_analytics_timestamp (timestamp)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ── SAMPLE DATA ───────────────────────────────────────────────
-- Password: teacher123 (bcrypt hash)
INSERT IGNORE INTO users (id, name, email, hashed_password, role, is_active, is_email_verified)
VALUES (
    'teacher-001-quizipa-2024',
    'Bu Kimia',
    'teacher@quizipa.com',
    '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPs.5.5VG0TIi',
    'teacher', 1, 1
);

-- Password: student123 (bcrypt hash)
INSERT IGNORE INTO users (id, name, email, hashed_password, role, is_active, is_email_verified)
VALUES (
    'student-001-quizipa-2024',
    'Budi Santoso',
    'student@quizipa.com',
    '$2b$12$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uFutgOJBe',
    'student', 1, 1
);

-- Categories
INSERT IGNORE INTO categories (id, name, description, icon, element_count, `order`) VALUES
('cat-001', 'Alkali Metals', 'Logam sangat reaktif di Golongan 1', '⚗️', 6, 0),
('cat-002', 'Alkaline Earth Metals', 'Logam reaktif di Golongan 2', '🧪', 6, 1),
('cat-003', 'Transition Metals', 'Logam blok-d', '⚙️', 38, 2),
('cat-004', 'Noble Gases', 'Gas inert di Golongan 18', '💨', 6, 3),
('cat-005', 'Reactive Non-Metals', 'Non-logam blok-p', '🔥', 9, 4),
('cat-006', 'Metalloids', 'Semilogam', '🔬', 7, 5),
('cat-007', 'Lanthanides', 'Unsur tanah jarang', '✨', 15, 6),
('cat-008', 'Actinides', 'Unsur radioaktif', '☢️', 15, 7),
('cat-009', 'Post-Transition Metals', 'Logam lunak blok-p', '🏗️', 6, 8),
('cat-010', 'Unknown Properties', 'Unsur dengan sifat diprediksi', '❓', 5, 9);

-- Quiz
INSERT IGNORE INTO quizzes (id, category_id, name, description, total_questions, time_limit, passing_score) VALUES
('quiz-001', 'cat-001', 'Alkali Metals Quiz', 'Uji pengetahuanmu tentang Logam Alkali', 5, 300, 70),
('quiz-002', 'cat-004', 'Noble Gases Quiz', 'Gas mulia dan konfigurasi elektronnya', 5, 300, 70);

-- Questions for Alkali Metals
INSERT IGNORE INTO questions (id, category_id, text, options, correct_answer, difficulty, explanation, `order`) VALUES
('q-001', 'cat-001',
 'Manakah yang termasuk Logam Alkali?',
 '["Lithium (Li)", "Kalsium (Ca)", "Besi (Fe)", "Helium (He)"]',
 'Lithium (Li)', 'easy',
 'Lithium (Li) adalah logam alkali di Golongan 1. Ca adalah logam alkali tanah, Fe adalah logam transisi, He adalah gas mulia.',
 1),

('q-002', 'cat-001',
 'Apa simbol unsur untuk Natrium?',
 '["Na", "Nt", "N", "Nm"]',
 'Na', 'easy',
 'Simbol Na berasal dari nama Latin Natrium. Natrium adalah logam alkali dengan nomor atom 11.',
 2),

('q-003', 'cat-001',
 'Berapa jumlah elektron valensi Logam Alkali?',
 '["1", "2", "7", "8"]',
 '1', 'medium',
 'Semua Logam Alkali memiliki 1 elektron valensi di kulit terluar, membuat mereka sangat reaktif.',
 3),

('q-004', 'cat-001',
 'Logam Alkali mana yang paling reaktif?',
 '["Fransium (Fr)", "Lithium (Li)", "Natrium (Na)", "Kalium (K)"]',
 'Fransium (Fr)', 'hard',
 'Fransium adalah logam alkali paling reaktif karena elektron valensinya paling jauh dari inti atom.',
 4),

('q-005', 'cat-001',
 'Apa yang terjadi jika Logam Alkali bereaksi dengan air?',
 '["Menghasilkan hidrogen dan basa", "Menghasilkan oksigen dan asam", "Tidak bereaksi", "Menghasilkan garam saja"]',
 'Menghasilkan hidrogen dan basa', 'medium',
 'Logam alkali + air menghasilkan basa (hidroksida) dan gas hidrogen. Contoh: 2Na + 2H2O → 2NaOH + H2',
 5);

-- Questions for Noble Gases
INSERT IGNORE INTO questions (id, category_id, text, options, correct_answer, difficulty, explanation, `order`) VALUES
('q-006', 'cat-004',
 'Gas mulia mana yang pertama kali ditemukan?',
 '["Helium (He)", "Neon (Ne)", "Argon (Ar)", "Xenon (Xe)"]',
 'Helium (He)', 'medium',
 'Helium pertama kali ditemukan di matahari melalui spektroskopi pada 1868.',
 1),

('q-007', 'cat-004',
 'Mengapa Gas Mulia sangat stabil?',
 '["Kulit valensi penuh (8 elektron)", "Memiliki 1 elektron valensi", "Bersifat logam", "Mudah bereaksi dengan air"]',
 'Kulit valensi penuh (8 elektron)', 'easy',
 'Gas mulia memiliki konfigurasi elektron oktet yang stabil (8 elektron di kulit terluar).',
 2),

('q-008', 'cat-004',
 'Gas mulia yang digunakan dalam lampu neon adalah?',
 '["Neon (Ne)", "Argon (Ar)", "Xenon (Xe)", "Krypton (Kr)"]',
 'Neon (Ne)', 'easy',
 'Neon menghasilkan cahaya merah-oranye yang khas saat dialiri listrik.',
 3),

('q-009', 'cat-004',
 'Gas mulia yang digunakan dalam balon karena ringan dan tidak mudah terbakar?',
 '["Helium (He)", "Neon (Ne)", "Argon (Ar)", "Radon (Rn)"]',
 'Helium (He)', 'easy',
 'Helium sangat ringan dan tidak mudah terbakar, berbeda dengan hidrogen.',
 4),

('q-010', 'cat-004',
 'Berapa nomor golongan Gas Mulia dalam tabel periodik?',
 '["18", "1", "17", "8"]',
 '18', 'easy',
 'Gas mulia berada di Golongan 18 (VIIIA), kolom paling kanan dalam tabel periodik.',
 5);

-- ============================================================
-- SELESAI - Database quizipa_db siap digunakan!
-- ============================================================
