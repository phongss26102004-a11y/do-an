package com.kachina.seeder;

import com.kachina.seeder.SeedGenerator.ApplicationRec;
import com.kachina.seeder.SeedGenerator.ChatRec;
import com.kachina.seeder.SeedGenerator.CompanyRec;
import com.kachina.seeder.SeedGenerator.Dataset;
import com.kachina.seeder.SeedGenerator.JobRec;
import com.kachina.seeder.SeedGenerator.Person;
import com.kachina.seeder.SeedGenerator.ProfileRec;
import net.htmlparser.jericho.CharacterReference;
import org.mindrot.jbcrypt.BCrypt;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;

/**
 * One-shot seeder chay trong docker compose:
 * 1. Cho MySQL va cac bang do Hibernate (ddl-auto=update) cua tung service tao ra.
 * 2. Cho identity-service tao xong role + tai khoan admin.
 * 3. Neu chua co du lieu seed -> sinh va insert toan bo trong MOT transaction (loi thi rollback het).
 *
 * Text duoc ma hoa bang CharacterReference.encode giong het cac Mapper cua service,
 * nen hien thi, tim kiem va loc (theo dia diem, tieu de...) hoat dong dung nhu du lieu nhap tu giao dien.
 */
public final class DataSeeder {

    private static final ZoneId ZONE = ZoneId.of("Asia/Ho_Chi_Minh");
    private static final DateTimeFormatter TIME = DateTimeFormatter.ofPattern("HH:mm:ss");

    record Config(String host, int port, String user, String password, boolean enabled, boolean reset,
                  int employers, int candidates, int profiles, int jobs, int applications, int chatConversations,
                  String seedPassword, int waitTimeoutSeconds) {

        static Config fromEnv() {
            return new Config(
                    env("DB_HOST", "mysql"),
                    intEnv("DB_PORT", 3306),
                    env("DB_USER", "root"),
                    env("DB_PASSWORD", "123456"),
                    boolEnv("SEED_ENABLED", true),
                    boolEnv("SEED_RESET", false),
                    Math.max(1, intEnv("SEED_EMPLOYERS", 150)),
                    Math.max(1, intEnv("SEED_CANDIDATES", 150)),
                    Math.max(1, intEnv("SEED_PROFILES", 200)),
                    Math.max(1, intEnv("SEED_JOBS", 200)),
                    Math.max(0, intEnv("SEED_APPLICATIONS", 200)),
                    Math.max(0, intEnv("SEED_CHAT_CONVERSATIONS", 50)),
                    env("SEED_PASSWORD", "123456"),
                    intEnv("SEED_WAIT_TIMEOUT_SECONDS", 900));
        }
    }

    /** Bang ma cac service tao ra (schema, table). Seeder doi den khi tat ca da ton tai. */
    private static final String[][] REQUIRED_TABLES = {
            {"cv_identity_service", "users"},
            {"cv_identity_service", "roles"},
            {"cv_identity_service", "user_roles"},
            {"cv_company_service", "companies"},
            {"cv_company_service", "company_fields"},
            {"cv_job_service", "jobs"},
            {"cv_profile_service", "candidate-profiles"},
            {"cv_profile_service", "chat_messages"},
            {"cv_rds_service", "recruitment-details"},
    };

    public static void main(String[] args) {
        Config cfg = Config.fromEnv();
        if (!cfg.enabled()) {
            log("SEED_ENABLED=false -> bo qua buoc seed du lieu.");
            return;
        }
        try {
            run(cfg);
        } catch (Exception e) {
            log("SEED THAT BAI: " + e.getMessage());
            e.printStackTrace(System.out);
            System.exit(1);
        }
    }

    private static void run(Config cfg) throws Exception {
        long deadline = System.currentTimeMillis() + cfg.waitTimeoutSeconds() * 1000L;
        try (Connection conn = waitForConnection(cfg, deadline)) {
            waitForTables(conn, deadline);
            Map<String, Integer> roles = waitForIdentityInit(conn, deadline);
            ensureCoverPhotoIsText(conn);

            int existing = count(conn, "SELECT COUNT(*) FROM cv_identity_service.users WHERE user_id LIKE '" + SeedGenerator.ID_PREFIX + "%'");
            if (existing > 0 && !cfg.reset()) {
                log("Du lieu mau da ton tai (" + existing + " user seed) -> khong seed lai. Dat SEED_RESET=true de tao lai tu dau.");
                printSummary(conn, cfg);
                return;
            }

            LocalDateTime now = LocalDateTime.now(ZONE);
            log("Dang sinh du lieu mau...");
            Dataset data = new SeedGenerator(cfg, now).generate();

            conn.setAutoCommit(false);
            try {
                if (existing > 0) {
                    log("SEED_RESET=true -> xoa du lieu seed cu");
                    deleteSeeded(conn);
                }
                checkUsernameConflicts(conn, data);
                insertAll(conn, data, roles, cfg);
                conn.commit();
            } catch (Exception e) {
                conn.rollback();
                throw e;
            } finally {
                conn.setAutoCommit(true);
            }
            log("Seed du lieu thanh cong!");
            printSummary(conn, cfg);
        }
    }

    // ------------------------------------------------------------------ waiting

    private static Connection waitForConnection(Config cfg, long deadline) throws Exception {
        String url = "jdbc:mysql://" + cfg.host() + ":" + cfg.port()
                + "/?useSSL=false&allowPublicKeyRetrieval=true&characterEncoding=UTF-8"
                + "&rewriteBatchedStatements=true&connectTimeout=5000";
        SQLException last = null;
        while (System.currentTimeMillis() < deadline) {
            try {
                Connection c = DriverManager.getConnection(url, cfg.user(), cfg.password());
                log("Da ket noi MySQL " + cfg.host() + ":" + cfg.port());
                return c;
            } catch (SQLException e) {
                last = e;
                log("Chua ket noi duoc MySQL (" + e.getMessage() + "), thu lai sau 5s...");
                Thread.sleep(5000);
            }
        }
        throw new IllegalStateException("Het thoi gian cho MySQL", last);
    }

    private static void waitForTables(Connection conn, long deadline) throws Exception {
        long lastLog = 0;
        while (true) {
            List<String> missing = new ArrayList<>();
            try (PreparedStatement ps = conn.prepareStatement(
                    "SELECT COUNT(*) FROM information_schema.tables WHERE table_schema = ? AND table_name = ?")) {
                for (String[] t : REQUIRED_TABLES) {
                    ps.setString(1, t[0]);
                    ps.setString(2, t[1]);
                    try (ResultSet rs = ps.executeQuery()) {
                        rs.next();
                        if (rs.getInt(1) == 0) missing.add(t[0] + "." + t[1]);
                    }
                }
            }
            if (missing.isEmpty()) {
                log("Cac service da tao xong bang.");
                return;
            }
            if (System.currentTimeMillis() > deadline) {
                throw new IllegalStateException("Het thoi gian cho cac service tao bang, con thieu: " + missing);
            }
            if (System.currentTimeMillis() - lastLog > 15000) {
                log("Dang cho cac service khoi dong va tao bang, con thieu: " + missing);
                lastLog = System.currentTimeMillis();
            }
            Thread.sleep(3000);
        }
    }

    /** identity-service tao role + admin trong ApplicationInitial; cho xong de khong tao trung role. */
    private static Map<String, Integer> waitForIdentityInit(Connection conn, long deadline) throws Exception {
        long lastLog = 0;
        while (true) {
            Map<String, Integer> roles = new HashMap<>();
            try (Statement st = conn.createStatement();
                 ResultSet rs = st.executeQuery("SELECT name, MIN(id) FROM cv_identity_service.roles GROUP BY name")) {
                while (rs.next()) roles.put(rs.getString(1), rs.getInt(2));
            }
            int admin = count(conn, "SELECT COUNT(*) FROM cv_identity_service.users WHERE user_name = 'admin@gmail.com'");
            if (admin > 0 && roles.containsKey("CANDIDATE") && roles.containsKey("EMPLOYER")) {
                return roles;
            }
            if (System.currentTimeMillis() > deadline) {
                throw new IllegalStateException("Het thoi gian cho identity-service tao role/admin");
            }
            if (System.currentTimeMillis() - lastLog > 15000) {
                log("Dang cho identity-service tao role va tai khoan admin...");
                lastLog = System.currentTimeMillis();
            }
            Thread.sleep(3000);
        }
    }

    /** company_cover_photo mac dinh la VARCHAR(255); anh bia seed (SVG data URI) can TEXT. */
    private static void ensureCoverPhotoIsText(Connection conn) throws SQLException {
        String type;
        try (Statement st = conn.createStatement();
             ResultSet rs = st.executeQuery("SELECT data_type FROM information_schema.columns WHERE table_schema = 'cv_company_service'"
                     + " AND table_name = 'companies' AND column_name = 'company_cover_photo'")) {
            type = rs.next() ? rs.getString(1).toLowerCase(Locale.ROOT) : "";
        }
        if (!type.endsWith("text")) {
            log("Doi kieu cot companies.company_cover_photo tu " + type + " sang TEXT");
            try (Statement st = conn.createStatement()) {
                st.execute("ALTER TABLE cv_company_service.companies MODIFY company_cover_photo TEXT");
            }
        }
    }

    // ------------------------------------------------------------------ writing

    private static void deleteSeeded(Connection conn) throws SQLException {
        String p = SeedGenerator.ID_PREFIX + "%";
        String[] sqls = {
                "DELETE FROM cv_rds_service.`recruitment-details` WHERE rd_id LIKE ? OR rd_author_id LIKE ?",
                "DELETE FROM cv_profile_service.chat_messages WHERE sender_id LIKE ? OR receiver_id LIKE ?",
                "DELETE FROM cv_profile_service.`candidate-profiles` WHERE cp_id LIKE ? OR cp_id LIKE ?",
                "DELETE FROM cv_job_service.jobs WHERE job_id LIKE ? OR job_id LIKE ?",
                "DELETE FROM cv_company_service.company_fields WHERE company_id LIKE ? OR company_id LIKE ?",
                "DELETE FROM cv_company_service.companies WHERE company_id LIKE ? OR company_id LIKE ?",
                "DELETE FROM cv_identity_service.user_roles WHERE user_id LIKE ? OR user_id LIKE ?",
                "DELETE FROM cv_identity_service.users WHERE user_id LIKE ? OR user_id LIKE ?",
        };
        for (String sql : sqls) {
            try (PreparedStatement ps = conn.prepareStatement(sql)) {
                ps.setString(1, p);
                ps.setString(2, p);
                ps.executeUpdate();
            }
        }
    }

    private static void checkUsernameConflicts(Connection conn, Dataset data) throws SQLException {
        List<String> conflicts = new ArrayList<>();
        try (PreparedStatement ps = conn.prepareStatement("SELECT user_name FROM cv_identity_service.users WHERE user_name LIKE '%@example.com'");
             ResultSet rs = ps.executeQuery()) {
            List<String> ours = new ArrayList<>();
            data.employers().forEach(e -> ours.add(e.email()));
            data.candidates().forEach(c -> ours.add(c.email()));
            while (rs.next()) if (ours.contains(rs.getString(1))) conflicts.add(rs.getString(1));
        }
        if (!conflicts.isEmpty()) {
            throw new IllegalStateException("Email seed da duoc dang ky boi tai khoan khac: " + conflicts
                    + ". Xoa cac tai khoan nay hoac chay lai voi volume MySQL moi (docker compose down -v).");
        }
    }

    private static void insertAll(Connection conn, Dataset d, Map<String, Integer> roles, Config cfg) throws SQLException {
        String hash = BCrypt.hashpw(cfg.seedPassword(), BCrypt.gensalt(10));

        // ---- identity: users + user_roles
        try (PreparedStatement ps = conn.prepareStatement("INSERT INTO cv_identity_service.users (user_id, user_name, user_password,"
                + " user_full_name, user_address, user_phone, company_name, user_description, user_avatar_url, user_gender,"
                + " user_date_of_birth, user_created_date, user_updated_date, user_enabled) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)")) {
            List<Person> all = new ArrayList<>(d.employers());
            all.addAll(d.candidates());
            for (Person u : all) {
                ps.setString(1, u.id());
                ps.setString(2, u.email());
                ps.setString(3, hash);
                ps.setString(4, encFit(u.fullName()));
                ps.setString(5, enc(u.address()));
                ps.setString(6, u.phone());
                ps.setString(7, encFit(u.companyName()));
                ps.setString(8, enc(u.description()));
                ps.setString(9, u.avatar());
                ps.setString(10, u.gender());
                ps.setObject(11, u.dob());
                ps.setObject(12, u.createdAt());
                ps.setObject(13, u.createdAt());
                ps.setBoolean(14, true);
                ps.addBatch();
            }
            ps.executeBatch();
        }
        try (PreparedStatement ps = conn.prepareStatement("INSERT INTO cv_identity_service.user_roles (user_id, role_id) VALUES (?,?)")) {
            for (Person e : d.employers()) {
                ps.setString(1, e.id());
                ps.setInt(2, roles.get("EMPLOYER"));
                ps.addBatch();
            }
            for (Person c : d.candidates()) {
                ps.setString(1, c.id());
                ps.setInt(2, roles.get("CANDIDATE"));
                ps.addBatch();
            }
            ps.executeBatch();
        }
        log("  + " + (d.employers().size() + d.candidates().size()) + " tai khoan (" + d.employers().size()
                + " nha tuyen dung, " + d.candidates().size() + " ung vien)");

        // ---- company: companies + company_fields
        try (PreparedStatement ps = conn.prepareStatement("INSERT INTO cv_company_service.companies (company_id, company_name,"
                + " company_address, company_description, company_type, company_email, company_logo_url, company_phone,"
                + " company_size, company_tax_code, company_website, company_cover_photo, company_author_id,"
                + " company_created_date, company_updated_date) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)");
             PreparedStatement pf = conn.prepareStatement("INSERT INTO cv_company_service.company_fields (company_id, field_id) VALUES (?,?)")) {
            for (CompanyRec c : d.companies()) {
                ps.setString(1, c.id());
                ps.setString(2, encFit(c.name()));
                ps.setString(3, enc(c.address()));
                ps.setString(4, enc(c.description()));
                ps.setShort(5, c.businessType());
                ps.setString(6, c.email());
                ps.setString(7, c.logo());
                ps.setString(8, c.phone());
                ps.setString(9, c.size());
                ps.setString(10, c.taxCode());
                ps.setString(11, c.website());
                ps.setString(12, c.cover());
                ps.setString(13, c.authorId());
                ps.setObject(14, c.createdAt());
                ps.setObject(15, c.createdAt());
                ps.addBatch();
                for (Short field : c.fields()) {
                    pf.setString(1, c.id());
                    pf.setShort(2, field);
                    pf.addBatch();
                }
            }
            ps.executeBatch();
            pf.executeBatch();
        }
        log("  + " + d.companies().size() + " cong ty (kem logo + anh bia)");

        // ---- job
        try (PreparedStatement ps = conn.prepareStatement("INSERT INTO cv_job_service.jobs (job_id, job_title, job_description,"
                + " job_benefit, job_requirement, job_location, job_location_details, job_salary_details, job_category,"
                + " job_salary, job_deadline, job_exp, job_form_of_work, job_gender, job_field, job_number_of_recruits,"
                + " job_rank, job_created_date, job_updated_date, job_author_id, job_deleted, job_enabled)"
                + " VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)")) {
            for (JobRec j : d.jobs()) {
                ps.setString(1, j.id());
                ps.setString(2, encFit(j.title()));
                ps.setString(3, enc(j.description()));
                ps.setString(4, enc(j.benefit()));
                ps.setString(5, enc(j.requirement()));
                ps.setString(6, encFit(String.join(",", j.locations()))); // giong JobMapper: join(",") roi encode
                ps.setString(7, enc(j.locationDetails()));
                ps.setString(8, enc(j.salaryDetails()));
                ps.setShort(9, j.category());
                ps.setShort(10, j.salary());
                ps.setObject(11, j.deadline());
                ps.setShort(12, j.exp());
                ps.setShort(13, j.formOfWork());
                ps.setShort(14, j.gender());
                ps.setShort(15, j.jobField());
                ps.setInt(16, j.recruits());
                ps.setShort(17, j.rank());
                ps.setObject(18, j.createdAt());
                ps.setObject(19, j.updatedAt());
                ps.setString(20, j.authorId());
                ps.setBoolean(21, false);
                ps.setBoolean(22, j.enabled());
                ps.addBatch();
            }
            ps.executeBatch();
        }
        log("  + " + d.jobs().size() + " tin tuyen dung");

        // ---- profile
        try (PreparedStatement ps = conn.prepareStatement("INSERT INTO cv_profile_service.`candidate-profiles` (cp_id, cp_name,"
                + " cp_fullname, cp_email, cp_phone, cp_address, cp_date_of_birth, cp_position, cp_career, cp_introduction,"
                + " cp_skills, cp_exp, cp_education, cp_achievement, cp_language, cp_hobbies, cp_other, cp_tags,"
                + " cp_created_date, cp_updated_date, cp_author_id, cp_deleted, cp_enabled)"
                + " VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)")) {
            for (ProfileRec p : d.profiles()) {
                ps.setString(1, p.id());
                ps.setString(2, encFit(p.name()));
                ps.setString(3, encFit(p.fullname()));
                ps.setString(4, p.email());
                ps.setString(5, p.phone());
                ps.setString(6, encFit(p.address()));
                ps.setObject(7, p.dob());
                ps.setString(8, enc(p.position()));
                ps.setString(9, enc(p.career()));
                ps.setString(10, enc(p.introduction()));
                ps.setString(11, enc(p.skills()));
                ps.setString(12, enc(p.exp()));
                ps.setString(13, enc(p.education()));
                ps.setString(14, enc(p.achievement()));
                ps.setString(15, enc(p.language()));
                ps.setString(16, enc(p.hobbies()));
                ps.setString(17, enc(p.other()));
                ps.setString(18, encTags(p.tags()));
                ps.setObject(19, p.createdAt());
                ps.setObject(20, p.updatedAt());
                ps.setString(21, p.authorId());
                ps.setBoolean(22, false);
                ps.setBoolean(23, true);
                ps.addBatch();
            }
            ps.executeBatch();
        }
        log("  + " + d.profiles().size() + " ho so CV");

        // ---- recruitment details (don ung tuyen)
        try (PreparedStatement ps = conn.prepareStatement("INSERT INTO cv_rds_service.`recruitment-details` (rd_id, rd_job_id,"
                + " rd_profile_id, rd_feedback, rd_status, rd_viewed, rd_application_date, rd_created_date, rd_updated_date,"
                + " rd_author_id, rd_employer_id) VALUES (?,?,?,?,?,?,?,?,?,?,?)")) {
            for (ApplicationRec a : d.applications()) {
                ps.setString(1, a.id());
                ps.setString(2, a.jobId());
                ps.setString(3, a.profileId());
                ps.setString(4, encFit(a.feedback()));
                ps.setShort(5, a.status());
                ps.setBoolean(6, a.viewed());
                ps.setObject(7, a.applicationDate());
                ps.setObject(8, a.applicationDate());
                ps.setObject(9, a.updatedAt());
                ps.setString(10, a.authorId());
                ps.setString(11, a.employerId());
                ps.addBatch();
            }
            ps.executeBatch();
        }
        log("  + " + d.applications().size() + " don ung tuyen");

        // ---- chat (luu nguyen van, ChatController khong encode)
        try (PreparedStatement ps = conn.prepareStatement("INSERT INTO cv_profile_service.chat_messages (sender_id, receiver_id,"
                + " message, is_read, created_at) VALUES (?,?,?,?,?)")) {
            for (ChatRec m : d.chats()) {
                ps.setString(1, m.senderId());
                ps.setString(2, m.receiverId());
                ps.setString(3, m.message());
                ps.setBoolean(4, m.read());
                ps.setObject(5, m.createdAt());
                ps.addBatch();
            }
            ps.executeBatch();
        }
        log("  + " + d.chats().size() + " tin nhan chat");
    }

    // ------------------------------------------------------------------ helpers

    private static String enc(String raw) {
        return raw == null ? null : CharacterReference.encode(raw);
    }

    /** Ma hoa cho cot VARCHAR(255): cat bot tu cuoi neu chuoi da ma hoa qua dai. */
    private static String encFit(String raw) {
        if (raw == null) return null;
        String value = raw;
        String encoded = enc(value);
        while (encoded.length() > 255 && value.contains(" ")) {
            value = value.substring(0, value.lastIndexOf(' '));
            encoded = enc(value);
        }
        return encoded.length() > 255 ? encoded.substring(0, 255) : encoded;
    }

    private static String encTags(List<String> tags) {
        List<String> list = new ArrayList<>(tags);
        String encoded = enc(String.join(",", list));
        while (encoded.length() > 255 && list.size() > 1) {
            list.remove(list.size() - 1);
            encoded = enc(String.join(",", list));
        }
        return encoded;
    }

    private static int count(Connection conn, String sql) throws SQLException {
        try (Statement st = conn.createStatement(); ResultSet rs = st.executeQuery(sql)) {
            return rs.next() ? rs.getInt(1) : 0;
        }
    }

    private static void printSummary(Connection conn, Config cfg) throws SQLException {
        String p = "'" + SeedGenerator.ID_PREFIX + "%'";
        log("================ DU LIEU MAU ================");
        log(" Nha tuyen dung : " + count(conn, "SELECT COUNT(*) FROM cv_identity_service.users WHERE user_id LIKE '" + SeedGenerator.ID_PREFIX + "0001%'"));
        log(" Ung vien       : " + count(conn, "SELECT COUNT(*) FROM cv_identity_service.users WHERE user_id LIKE '" + SeedGenerator.ID_PREFIX + "0002%'"));
        log(" Cong ty        : " + count(conn, "SELECT COUNT(*) FROM cv_company_service.companies WHERE company_id LIKE " + p
                + " AND company_logo_url LIKE 'data:image%' AND company_cover_photo LIKE 'data:image%'") + " (co logo + anh bia)");
        log(" Tin tuyen dung : " + count(conn, "SELECT COUNT(*) FROM cv_job_service.jobs WHERE job_id LIKE " + p));
        log(" Ho so CV       : " + count(conn, "SELECT COUNT(*) FROM cv_profile_service.`candidate-profiles` WHERE cp_id LIKE " + p));
        log(" Don ung tuyen  : " + count(conn, "SELECT COUNT(*) FROM cv_rds_service.`recruitment-details` WHERE rd_id LIKE " + p));
        log(" Tin nhan chat  : " + count(conn, "SELECT COUNT(*) FROM cv_profile_service.chat_messages WHERE sender_id LIKE " + p));
        log("---------------------------------------------");
        log(" Tai khoan demo (mat khau: " + cfg.seedPassword() + ")");
        log("   Nha tuyen dung: " + SeedGenerator.employerEmail(0) + " ... " + SeedGenerator.employerEmail(cfg.employers() - 1));
        log("   Ung vien      : " + SeedGenerator.candidateEmail(0) + " ... " + SeedGenerator.candidateEmail(cfg.candidates() - 1));
        log("   Admin         : admin@gmail.com / admin123");
        log("=============================================");
    }

    private static void log(String msg) {
        System.out.println("[data-seeder " + LocalTime.now(ZONE).format(TIME) + "] " + msg);
        System.out.flush();
    }

    private static String env(String key, String def) {
        String v = System.getenv(key);
        return v == null || v.isBlank() ? def : v.trim();
    }

    private static int intEnv(String key, int def) {
        try {
            return Integer.parseInt(env(key, String.valueOf(def)));
        } catch (NumberFormatException e) {
            return def;
        }
    }

    private static boolean boolEnv(String key, boolean def) {
        String v = env(key, String.valueOf(def)).toLowerCase(Locale.ROOT);
        return v.equals("true") || v.equals("1") || v.equals("yes");
    }
}
