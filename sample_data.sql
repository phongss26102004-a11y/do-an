-- Khởi tạo dữ liệu mẫu cho hệ thống Tuyển dụng

-- 1. Dữ liệu cho cv_identity_service (Người dùng & Quyền)
USE cv_identity_service;

-- Đảm bảo có các quyền cơ bản
INSERT IGNORE INTO roles (id, name) VALUES (1, 'CANDIDATE'), (2, 'EMPLOYER'), (3, 'ADMIN');

-- Tạo 10 Nhà tuyển dụng (Employer)
INSERT INTO users (user_id, user_name, user_password, user_full_name, user_gender, user_enabled, user_created_date)
SELECT 
    UUID(), 
    CONCAT('employer', n), 
    '$2a$12$R9h/lIPzHZ7vGTEyNmCeGeB8Jv.O9fO2K4b.7H2M9H/H9H/H9H/H9', -- pass: 123456
    CONCAT('HR Manager ', n),
    IF(n % 2 = 0, 'MALE', 'FEMALE'),
    1,
    NOW()
FROM (SELECT @row := @row + 1 as n FROM (SELECT 0 UNION SELECT 1 UNION SELECT 2 UNION SELECT 3 UNION SELECT 4 UNION SELECT 5 UNION SELECT 6 UNION SELECT 7 UNION SELECT 8 UNION SELECT 9) t1, (SELECT @row := 0) t2) nums;

-- Gán quyền EMPLOYER (id=2) cho 10 user vừa tạo
INSERT INTO user_roles (user_id, role_id)
SELECT user_id, 2 FROM users WHERE user_name LIKE 'employer%';

-- Tạo 190 Ứng viên (Candidate)
INSERT INTO users (user_id, user_name, user_password, user_full_name, user_gender, user_enabled, user_created_date)
SELECT 
    UUID(), 
    CONCAT('candidate', n), 
    '$2a$12$R9h/lIPzHZ7vGTEyNmCeGeB8Jv.O9fO2K4b.7H2M9H/H9H/H9H/H9',
    CONCAT('Developer ', n),
    IF(n % 2 = 0, 'MALE', 'FEMALE'),
    1,
    NOW()
FROM (
    SELECT a.N + b.N * 10 + c.N * 100 AS n
    FROM (SELECT 0 AS N UNION SELECT 1 UNION SELECT 2 UNION SELECT 3 UNION SELECT 4 UNION SELECT 5 UNION SELECT 6 UNION SELECT 7 UNION SELECT 8 UNION SELECT 9) a
    CROSS JOIN (SELECT 0 AS N UNION SELECT 1 UNION SELECT 2 UNION SELECT 3 UNION SELECT 4 UNION SELECT 5 UNION SELECT 6 UNION SELECT 7 UNION SELECT 8 UNION SELECT 9) b
    CROSS JOIN (SELECT 0 AS N UNION SELECT 1) c
    ORDER BY n
) nums 
WHERE n > 0 AND n <= 190;

-- Gán quyền CANDIDATE (id=1) cho các ứng viên
INSERT INTO user_roles (user_id, role_id)
SELECT user_id, 1 FROM users WHERE user_name LIKE 'candidate%';

-- 2. Dữ liệu cho cv_company_service (Công ty)
USE cv_company_service;

INSERT INTO companies (company_id, company_name, company_address, company_description, company_email, company_size, company_website, company_author_id, company_created_date)
SELECT 
    UUID(),
    ELT(n, 'FPT Software', 'VNG Corporation', 'Viettel Group', 'NashTech', 'KMS Technology', 'Tiki', 'Shopee Vietnam', 'Grab Vietnam', 'Samsung R&D', 'Line Vietnam', 'Momo', 'ZaloPay', 'Propzy', 'Base.vn', 'Amanotes', 'Axon Active', 'DEK Technologies', 'Enclave', 'Orient Software', 'Paradox'),
    'Khu Công nghệ cao, Quận 9, TP. HCM',
    'Công ty công nghệ hàng đầu với môi trường làm việc năng động và chuyên nghiệp.',
    CONCAT('contact@', REPLACE(LOWER(ELT(n, 'FPT', 'VNG', 'Viettel', 'NashTech', 'KMS', 'Tiki', 'Shopee', 'Grab', 'Samsung', 'Line', 'Momo', 'ZaloPay', 'Propzy', 'Base', 'Amanotes', 'Axon', 'DEK', 'Enclave', 'Orient', 'Paradox')), ' ', ''), '.com'),
    '500-1000',
    CONCAT('https://', REPLACE(LOWER(ELT(n, 'FPT', 'VNG', 'Viettel', 'NashTech', 'KMS', 'Tiki', 'Shopee', 'Grab', 'Samsung', 'Line', 'Momo', 'ZaloPay', 'Propzy', 'Base', 'Amanotes', 'Axon', 'DEK', 'Enclave', 'Orient', 'Paradox')), ' ', ''), '.vn'),
    (SELECT user_id FROM cv_identity_service.users WHERE user_name = CONCAT('employer', IF(n > 10, n-10, n)) LIMIT 1),
    NOW()
FROM (SELECT @row2 := @row2 + 1 as n FROM (SELECT 0 UNION SELECT 1 UNION SELECT 2 UNION SELECT 3 UNION SELECT 4) t1, (SELECT 0 UNION SELECT 1 UNION SELECT 2 UNION SELECT 3) t2, (SELECT @row2 := 0) t3) nums;

-- 3. Dữ liệu cho cv_job_service (Công việc IT)
USE cv_job_service;

INSERT INTO jobs (job_id, job_title, job_description, job_requirement, job_benefit, job_location, job_salary, job_category, job_exp, job_number_of_recruits, job_author_id, job_created_date, job_enabled, job_deleted)
SELECT 
    UUID(),
    ELT((n % 10) + 1, 'Java Backend Developer', 'ReactJS Frontend Engineer', 'Senior Python Developer', 'Fullstack JS Developer (Node/React)', 'Mobile App Developer (Flutter/React Native)', 'DevOps Engineer', 'Data Scientist', 'Embedded System Engineer', 'Manual/Auto Tester', 'AI/Machine Learning Engineer'),
    'Chúng tôi đang tìm kiếm đồng nghiệp tài năng để cùng phát triển các dự án quy mô lớn, sử dụng công nghệ mới nhất.',
    'Có ít nhất 2 năm kinh nghiệm trong lĩnh vực liên quan. Tư duy logic tốt, khả năng giải quyết vấn đề nhanh.',
    'Lương thưởng cạnh tranh, tháng 13, bảo hiểm sức khỏe cao cấp, du lịch hàng năm.',
    'Hồ Chí Minh',
    (15 + (n % 20)), -- Lương giả định
    1, -- Category IT
    n % 5, -- Kinh nghiệm từ 0 - 4 năm
    5, -- Số lượng tuyển
    (SELECT company_author_id FROM cv_company_service.companies ORDER BY RAND() LIMIT 1),
    NOW(),
    1,
    0
FROM (
    SELECT a.N + b.N * 10 AS n
    FROM (SELECT 0 AS N UNION SELECT 1 UNION SELECT 2 UNION SELECT 3 UNION SELECT 4 UNION SELECT 5 UNION SELECT 6 UNION SELECT 7 UNION SELECT 8 UNION SELECT 9) a
    CROSS JOIN (SELECT 0 AS N UNION SELECT 1 UNION SELECT 2 UNION SELECT 3 UNION SELECT 4 UNION SELECT 5 UNION SELECT 6 UNION SELECT 7 UNION SELECT 8 UNION SELECT 9) b
) nums;
