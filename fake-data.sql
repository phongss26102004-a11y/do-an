-- Seed data cho he thong CV (microservices)
-- Chay file nay bang MySQL client sau khi cac service da tao bang.

SET SQL_SAFE_UPDATES = 0;

-- =============================================
-- 0) KHAI BAO ID CO DINH DE LIEN THONG DU LIEU
-- =============================================
SET @admin_id      = '11111111-1111-1111-1111-111111111111';
SET @emp_a_id      = '22222222-2222-2222-2222-222222222222';
SET @emp_b_id      = '33333333-3333-3333-3333-333333333333';
SET @candidate_a   = '44444444-4444-4444-4444-444444444444';
SET @candidate_b   = '55555555-5555-5555-5555-555555555555';
SET @candidate_c   = '66666666-6666-6666-6666-666666666666';

SET @company_a_id  = 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa';
SET @company_b_id  = 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb';

SET @job_1         = '90000000-0000-0000-0000-000000000001';
SET @job_2         = '90000000-0000-0000-0000-000000000002';
SET @job_3         = '90000000-0000-0000-0000-000000000003';
SET @job_4         = '90000000-0000-0000-0000-000000000004';
SET @job_5         = '90000000-0000-0000-0000-000000000005';
SET @job_6         = '90000000-0000-0000-0000-000000000006';

SET @profile_1     = '70000000-0000-0000-0000-000000000001';
SET @profile_2     = '70000000-0000-0000-0000-000000000002';
SET @profile_3     = '70000000-0000-0000-0000-000000000003';

SET @rd_1          = '80000000-0000-0000-0000-000000000001';
SET @rd_2          = '80000000-0000-0000-0000-000000000002';
SET @rd_3          = '80000000-0000-0000-0000-000000000003';
SET @rd_4          = '80000000-0000-0000-0000-000000000004';

-- =============================================
-- 1) DON DU LIEU CU (CHI DON CAC BAN GHI MA SCRIPT TAO)
-- =============================================

USE cv_rds_service;
DELETE FROM `recruitment-details`
WHERE rd_id IN (
    '80000000-0000-0000-0000-000000000001',
    '80000000-0000-0000-0000-000000000002',
    '80000000-0000-0000-0000-000000000003',
    '80000000-0000-0000-0000-000000000004'
);

USE cv_job_service;
DELETE FROM jobs
WHERE job_id IN (
    '90000000-0000-0000-0000-000000000001',
    '90000000-0000-0000-0000-000000000002',
    '90000000-0000-0000-0000-000000000003',
    '90000000-0000-0000-0000-000000000004',
    '90000000-0000-0000-0000-000000000005',
    '90000000-0000-0000-0000-000000000006'
);

USE cv_company_service;
DELETE FROM company_fields
WHERE company_id IN (
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
    'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb'
);
DELETE FROM companies
WHERE company_id IN (
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
    'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb'
);

USE cv_profile_service;
DELETE FROM `candidate-profiles`
WHERE cp_id IN (
    '70000000-0000-0000-0000-000000000001',
    '70000000-0000-0000-0000-000000000002',
    '70000000-0000-0000-0000-000000000003'
);

USE cv_identity_service;
DELETE FROM user_roles
WHERE user_id IN (
    '11111111-1111-1111-1111-111111111111',
    '22222222-2222-2222-2222-222222222222',
    '33333333-3333-3333-3333-333333333333',
    '44444444-4444-4444-4444-444444444444',
    '55555555-5555-5555-5555-555555555555',
    '66666666-6666-6666-6666-666666666666'
);
DELETE FROM users
WHERE user_id IN (
    '11111111-1111-1111-1111-111111111111',
    '22222222-2222-2222-2222-222222222222',
    '33333333-3333-3333-3333-333333333333',
    '44444444-4444-4444-4444-444444444444',
    '55555555-5555-5555-5555-555555555555',
    '66666666-6666-6666-6666-666666666666'
);

-- =============================================
-- 2) IDENTITY SERVICE (USER + ROLE)
-- =============================================

USE cv_identity_service;

INSERT INTO roles (id, name) VALUES
(1, 'CANDIDATE'),
(2, 'EMPLOYER'),
(3, 'ADMIN')
ON DUPLICATE KEY UPDATE
name = VALUES(name);

-- Mat khau dang hash bcrypt (ban co the dang ky user moi neu can)
INSERT INTO users (
    user_id,
    user_password,
    user_name,
    user_full_name,
    user_phone,
    user_enabled,
    user_created_date
) VALUES
(@admin_id,    '$2a$10$CnXWLmmA3geWKbmh7SwOi.AXc5WsJxUVuMWjlTCTv.8.qiXLoaZvW', 'admin_demo',      'Admin Demo',      '0909000001', 1, CURDATE()),
(@emp_a_id,    '$2a$10$R6Y.gfhCrhdCxy.YrfqrSOuSmkBtm6vzLX.LdHwTFN/pOVOZCkpFW', 'employer_alpha', 'Employer Alpha',  '0909000002', 1, CURDATE()),
(@emp_b_id,    '$2a$10$d8t3h/jM/U.zw/qPsuOBWutNrM8iQnfLz.mymQ58ww.3QZIBBK7wq', 'employer_beta',  'Employer Beta',   '0909000003', 1, CURDATE()),
(@candidate_a, '$2a$10$5U.MYGkRBY/1/PBI5YO.ieHvVFjGvth6YvrTuSOqJDF4iq5A8ZwJ6', 'candidate_lan',  'Nguyen Thi Lan',  '0909000004', 1, CURDATE()),
(@candidate_b, '$2a$10$NRs7i0GH0j/7hudGP1VNIeent9oqcIcggTwYH8d3Bx8EeSj.MbgaC', 'candidate_minh', 'Tran Van Minh',   '0909000005', 1, CURDATE()),
(@candidate_c, '$2a$10$swMe3GUFxSuYcHnXpMYoHOjfgELSq646yCp5evL0r/N1iqYaIeLwq', 'candidate_hieu', 'Le Quang Hieu',   '0909000006', 1, CURDATE())
ON DUPLICATE KEY UPDATE
user_password = VALUES(user_password),
user_name = VALUES(user_name),
user_full_name = VALUES(user_full_name),
user_phone = VALUES(user_phone),
user_enabled = VALUES(user_enabled);

INSERT IGNORE INTO user_roles (user_id, role_id) VALUES
(@admin_id, 3),
(@emp_a_id, 2),
(@emp_b_id, 2),
(@candidate_a, 1),
(@candidate_b, 1),
(@candidate_c, 1);

-- =============================================
-- 3) COMPANY SERVICE
-- =============================================

USE cv_company_service;

INSERT INTO companies (
    company_id,
    company_name,
    company_address,
    company_description,
    company_type,
    company_email,
    company_logo_url,
    company_phone,
    company_size,
    company_tax_code,
    company_website,
    company_cover_photo,
    company_author_id,
    company_created_date,
    company_updated_date
) VALUES
(
    @company_a_id,
    'Alpha Software',
    'Toa nha Alpha, Cau Giay, Ha Noi',
    'Cong ty phat trien phan mem outsourcing va san pham SaaS.',
    1,
    'contact@alpha.local',
    'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=300',
    '0901000001',
    '100-300',
    '0101234567',
    'https://alpha.local',
    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200',
    @emp_a_id,
    CURDATE() - INTERVAL 120 DAY,
    CURDATE() - INTERVAL 1 DAY
),
(
    @company_b_id,
    'Beta Commerce',
    'Quan 1, TP Ho Chi Minh',
    'Nen tang thuong mai dien tu va logistic cho SME.',
    2,
    'hello@beta.local',
    'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=300',
    '0901000002',
    '300-1000',
    '0317654321',
    'https://beta.local',
    'https://images.unsplash.com/photo-1460472178825-e5240623afd5?w=1200',
    @emp_b_id,
    CURDATE() - INTERVAL 90 DAY,
    CURDATE() - INTERVAL 2 DAY
)
ON DUPLICATE KEY UPDATE
company_name = VALUES(company_name),
company_address = VALUES(company_address),
company_description = VALUES(company_description),
company_type = VALUES(company_type),
company_email = VALUES(company_email),
company_logo_url = VALUES(company_logo_url),
company_phone = VALUES(company_phone),
company_size = VALUES(company_size),
company_tax_code = VALUES(company_tax_code),
company_website = VALUES(company_website),
company_cover_photo = VALUES(company_cover_photo),
company_author_id = VALUES(company_author_id),
company_updated_date = VALUES(company_updated_date);

INSERT INTO company_fields (company_id, field_id) VALUES
(@company_a_id, 1), (@company_a_id, 5), (@company_a_id, 9),
(@company_b_id, 2), (@company_b_id, 6), (@company_b_id, 11);

-- =============================================
-- 4) JOB SERVICE
-- =============================================

USE cv_job_service;

INSERT INTO jobs (
    job_id,
    job_title,
    job_description,
    job_benefit,
    job_requirement,
    job_location,
    job_location_details,
    job_salary_details,
    job_category,
    job_salary,
    job_deadline,
    job_exp,
    job_form_of_work,
    job_gender,
    job_field,
    job_number_of_recruits,
    job_rank,
    job_created_date,
    job_updated_date,
    job_author_id,
    job_deleted,
    job_enabled
) VALUES
(@job_1, 'Frontend React Developer', 'Phat trien giao dien React + TypeScript cho he thong tuyen dung.', 'Thuong KPI, BHXH day du, review 2 lan/nam.', 'Co 1 nam kinh nghiem React, hieu REST API.', 'Ha Noi,Da Nang', 'Hybrid 3 ngay office', '15-25 trieu', 1, 4, CURDATE() + INTERVAL 30 DAY, 2, 2, 0, 5, 3, 2, CURDATE() - INTERVAL 20 DAY, CURDATE() - INTERVAL 1 DAY, @emp_a_id, 0, 1),
(@job_2, 'Backend Java Developer', 'Phat trien microservice voi Spring Boot.', 'Phu cap an trua, laptop, bh suc khoe.', 'Java, SQL, Docker co ban.', 'Ha Noi', 'Cau Giay', '18-30 trieu', 1, 5, CURDATE() + INTERVAL 25 DAY, 3, 1, 0, 5, 2, 2, CURDATE() - INTERVAL 19 DAY, CURDATE() - INTERVAL 1 DAY, @emp_a_id, 0, 1),
(@job_3, 'QA Engineer', 'Test web va API, viet test case.', 'OT tinh theo luat, team outing.', '6 thang kinh nghiem manual test.', 'TP Ho Chi Minh', 'Quan 1', '10-16 trieu', 1, 3, CURDATE() + INTERVAL 20 DAY, 1, 1, 0, 12, 2, 1, CURDATE() - INTERVAL 15 DAY, CURDATE() - INTERVAL 2 DAY, @emp_b_id, 0, 1),
(@job_4, 'Digital Marketing Executive', 'Trien khai campaign social va performance.', 'Thuong doanh so, linh hoat gio lam.', 'Kinh nghiem Facebook Ads, Google Ads.', 'TP Ho Chi Minh,Ha Noi', 'Uu tien HCM', '12-20 trieu', 2, 4, CURDATE() + INTERVAL 18 DAY, 2, 1, 0, 7, 4, 2, CURDATE() - INTERVAL 10 DAY, CURDATE() - INTERVAL 1 DAY, @emp_b_id, 0, 1),
(@job_5, 'Data Analyst', 'Phan tich du lieu kinh doanh, dashboard BI.', 'Phu cap hoc tap, thuong quy.', 'SQL tot, biet Power BI/Tableau.', 'Ha Noi', 'Nam Tu Liem', '14-22 trieu', 3, 4, CURDATE() + INTERVAL 28 DAY, 2, 1, 0, 10, 1, 2, CURDATE() - INTERVAL 7 DAY, CURDATE() - INTERVAL 1 DAY, @emp_a_id, 0, 1),
(@job_6, 'Customer Success', 'Cham soc khach hang doanh nghiep.', 'Phu cap dien thoai, KPI hang thang.', 'Ky nang giao tiep, xu ly tinh huong.', 'Da Nang', 'Hai Chau', '8-13 trieu', 4, 2, CURDATE() + INTERVAL 22 DAY, 1, 1, 0, 4, 5, 1, CURDATE() - INTERVAL 5 DAY, CURDATE() - INTERVAL 1 DAY, @emp_b_id, 0, 1)
ON DUPLICATE KEY UPDATE
job_title = VALUES(job_title),
job_description = VALUES(job_description),
job_benefit = VALUES(job_benefit),
job_requirement = VALUES(job_requirement),
job_location = VALUES(job_location),
job_location_details = VALUES(job_location_details),
job_salary_details = VALUES(job_salary_details),
job_category = VALUES(job_category),
job_salary = VALUES(job_salary),
job_deadline = VALUES(job_deadline),
job_exp = VALUES(job_exp),
job_form_of_work = VALUES(job_form_of_work),
job_gender = VALUES(job_gender),
job_field = VALUES(job_field),
job_number_of_recruits = VALUES(job_number_of_recruits),
job_rank = VALUES(job_rank),
job_updated_date = VALUES(job_updated_date),
job_author_id = VALUES(job_author_id),
job_deleted = VALUES(job_deleted),
job_enabled = VALUES(job_enabled);

-- =============================================
-- 5) PROFILE SERVICE
-- =============================================

USE cv_profile_service;

INSERT INTO `candidate-profiles` (
    cp_id,
    cp_name,
    cp_fullname,
    cp_email,
    cp_phone,
    cp_address,
    cp_date_of_birth,
    cp_position,
    cp_career,
    cp_introduction,
    cp_skills,
    cp_exp,
    cp_education,
    cp_achievement,
    cp_language,
    cp_hobbies,
    cp_other,
    cp_tags,
    cp_created_date,
    cp_updated_date,
    cp_author_id,
    cp_deleted,
    cp_enabled
) VALUES
(@profile_1, 'lan-frontend', 'Nguyen Thi Lan', 'lan.cv@local', '0903111001', 'Ha Noi', '1998-02-12', 'Frontend Developer', 'Phat trien thanh Senior Frontend', 'Yeu thich lam viec san pham.', 'React,TypeScript,HTML,CSS', '2 nam React tai startup', 'Dai hoc Bach Khoa', 'Nhan vien xuat sac Q4', 'English B2', 'Doc sach, chay bo', '', 'react,frontend', CURDATE() - INTERVAL 80 DAY, CURDATE() - INTERVAL 2 DAY, @candidate_a, 0, 1),
(@profile_2, 'minh-backend', 'Tran Van Minh', 'minh.cv@local', '0903111002', 'TP Ho Chi Minh', '1997-09-20', 'Backend Developer', 'Thanh kien truc su he thong', 'Tap trung clean code va hieu nang.', 'Java,Spring,MySQL,Docker', '3 nam xay dung REST API', 'Dai hoc KHTN', 'Giai nhi hackathon noi bo', 'English B1', 'Bong da, guitar', '', 'java,backend', CURDATE() - INTERVAL 60 DAY, CURDATE() - INTERVAL 3 DAY, @candidate_b, 0, 1),
(@profile_3, 'hieu-qa', 'Le Quang Hieu', 'hieu.cv@local', '0903111003', 'Da Nang', '1999-05-05', 'QA Engineer', 'Tro thanh QA Lead', 'Thich toi uu quy trinh test.', 'Manual Test,Postman,Jira', '1.5 nam test web app', 'Dai hoc Da Nang', 'Dong gop bo test regression', 'English B1', 'Da bong, du lich', '', 'qa,tester', CURDATE() - INTERVAL 40 DAY, CURDATE() - INTERVAL 2 DAY, @candidate_c, 0, 1)
ON DUPLICATE KEY UPDATE
cp_name = VALUES(cp_name),
cp_fullname = VALUES(cp_fullname),
cp_email = VALUES(cp_email),
cp_phone = VALUES(cp_phone),
cp_address = VALUES(cp_address),
cp_date_of_birth = VALUES(cp_date_of_birth),
cp_position = VALUES(cp_position),
cp_career = VALUES(cp_career),
cp_introduction = VALUES(cp_introduction),
cp_skills = VALUES(cp_skills),
cp_exp = VALUES(cp_exp),
cp_education = VALUES(cp_education),
cp_achievement = VALUES(cp_achievement),
cp_language = VALUES(cp_language),
cp_hobbies = VALUES(cp_hobbies),
cp_other = VALUES(cp_other),
cp_tags = VALUES(cp_tags),
cp_updated_date = VALUES(cp_updated_date),
cp_author_id = VALUES(cp_author_id),
cp_deleted = VALUES(cp_deleted),
cp_enabled = VALUES(cp_enabled);

-- =============================================
-- 6) RECRUITMENT DETAILS SERVICE (UNG TUYEN)
-- =============================================

USE cv_rds_service;

INSERT INTO `recruitment-details` (
    rd_id,
    rd_job_id,
    rd_profile_id,
    rd_feedback,
    rd_status,
    rd_viewed,
    rd_application_date,
    rd_created_date,
    rd_updated_date,
    rd_author_id,
    rd_employer_id
) VALUES
(@rd_1, @job_1, @profile_1, '', 0, 0, CURDATE() - INTERVAL 3 DAY, CURDATE() - INTERVAL 3 DAY, CURDATE() - INTERVAL 3 DAY, @candidate_a, @emp_a_id),
(@rd_2, @job_2, @profile_2, 'Ho so phu hop, moi phong van vong 1.', 1, 1, CURDATE() - INTERVAL 4 DAY, CURDATE() - INTERVAL 4 DAY, CURDATE() - INTERVAL 1 DAY, @candidate_b, @emp_a_id),
(@rd_3, @job_3, @profile_3, 'Can them kinh nghiem tu dong hoa test.', 2, 1, CURDATE() - INTERVAL 2 DAY, CURDATE() - INTERVAL 2 DAY, CURDATE() - INTERVAL 1 DAY, @candidate_c, @emp_b_id),
(@rd_4, @job_4, @profile_1, '', 0, 0, CURDATE() - INTERVAL 1 DAY, CURDATE() - INTERVAL 1 DAY, CURDATE() - INTERVAL 1 DAY, @candidate_a, @emp_b_id)
ON DUPLICATE KEY UPDATE
rd_job_id = VALUES(rd_job_id),
rd_profile_id = VALUES(rd_profile_id),
rd_feedback = VALUES(rd_feedback),
rd_status = VALUES(rd_status),
rd_viewed = VALUES(rd_viewed),
rd_application_date = VALUES(rd_application_date),
rd_updated_date = VALUES(rd_updated_date),
rd_author_id = VALUES(rd_author_id),
rd_employer_id = VALUES(rd_employer_id);

-- =============================================
-- 7) VERIFY NHANH
-- =============================================

SELECT 'identity.users' AS t, COUNT(*) AS total FROM cv_identity_service.users
UNION ALL
SELECT 'company.companies', COUNT(*) FROM cv_company_service.companies
UNION ALL
SELECT 'job.jobs', COUNT(*) FROM cv_job_service.jobs
UNION ALL
SELECT 'profile.candidate_profiles', COUNT(*) FROM cv_profile_service.`candidate-profiles`
UNION ALL
SELECT 'rds.recruitment_details', COUNT(*) FROM cv_rds_service.`recruitment-details`;
