-- Khởi tạo các database cho tất cả microservices
-- File này được chạy tự động khi container MySQL khởi động lần đầu

CREATE DATABASE IF NOT EXISTS cv_identity_service CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS cv_company_service CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS cv_job_service CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS cv_profile_service CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS cv_rds_service CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Grant permissions
GRANT ALL PRIVILEGES ON cv_identity_service.* TO 'root'@'%';
GRANT ALL PRIVILEGES ON cv_company_service.* TO 'root'@'%';
GRANT ALL PRIVILEGES ON cv_job_service.* TO 'root'@'%';
GRANT ALL PRIVILEGES ON cv_profile_service.* TO 'root'@'%';
GRANT ALL PRIVILEGES ON cv_rds_service.* TO 'root'@'%';

FLUSH PRIVILEGES;
