-- ============================================================================
-- CV Analysis Results Table
-- ============================================================================
CREATE TABLE IF NOT EXISTS cv_analysis_results (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    file_name VARCHAR(255) NOT NULL,
    file_path VARCHAR(500),
    analysis_data LONGTEXT NOT NULL COMMENT 'JSON data from Gemini API',
    match_score INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_created_at (created_at)
);

-- ============================================================================
-- Job Matching Results Table
-- ============================================================================
CREATE TABLE IF NOT EXISTS job_matching_results (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    cv_analysis_id BIGINT NOT NULL,
    job_id BIGINT NOT NULL,
    match_score INT NOT NULL COMMENT 'Match percentage 0-100',
    matching_skills LONGTEXT,
    missing_skills LONGTEXT,
    recommendations LONGTEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (cv_analysis_id) REFERENCES cv_analysis_results(id) ON DELETE CASCADE,
    INDEX idx_job_id (job_id),
    INDEX idx_match_score (match_score)
);

-- ============================================================================
-- Chat Messages Table
-- ============================================================================
CREATE TABLE IF NOT EXISTS chat_messages (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    sender_id BIGINT NOT NULL,
    receiver_id BIGINT NOT NULL,
    message LONGTEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (receiver_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_conversation (sender_id, receiver_id),
    INDEX idx_receiver_id (receiver_id),
    INDEX idx_created_at (created_at)
);

-- ============================================================================
-- Chatbot Conversations Table
-- ============================================================================
CREATE TABLE IF NOT EXISTS chatbot_conversations (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    user_message LONGTEXT NOT NULL,
    bot_response LONGTEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_created_at (created_at)
);

-- ============================================================================
-- User Activity Tracking (Optional)
-- ============================================================================
CREATE TABLE IF NOT EXISTS user_activity_log (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    activity_type VARCHAR(50) COMMENT 'CV_ANALYSIS, JOB_MATCH, CHAT, CHATBOT_QUERY',
    activity_data JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_activity_type (activity_type)
);
