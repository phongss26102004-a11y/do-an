package com.kachina.seeder;

import com.kachina.seeder.Catalog.CityInfo;
import com.kachina.seeder.Catalog.Industry;
import com.kachina.seeder.Catalog.JobTpl;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Random;
import java.util.Set;

import static com.kachina.seeder.Catalog.*;

/**
 * Sinh bo du lieu mau co lien ket day du giua cac service:
 * employer (user) -> company -> job <- application -> profile <- candidate (user), kem tin nhan chat.
 * Dung Random voi seed co dinh nen moi lan chay sinh ra cung mot bo du lieu.
 */
final class SeedGenerator {

    /** Moi id do seeder tao ra deu bat dau bang tien to nay (de nhan biet / xoa khi reset). */
    static final String ID_PREFIX = "5eed";

    static final int T_EMPLOYER = 1, T_CANDIDATE = 2, T_COMPANY = 3, T_JOB = 4, T_PROFILE = 5, T_APPLICATION = 6;

    static String id(int type, int index) {
        return String.format("5eed%04d-0000-4000-8000-%012d", type, index + 1);
    }

    static String employerEmail(int index) {
        return "employer" + (index + 1) + "@example.com";
    }

    static String candidateEmail(int index) {
        return "candidate" + (index + 1) + "@example.com";
    }

    // ------------------------------------------------------------------ records

    record Person(int index, String id, String email, String fullName, String givenName, String gender, String phone,
                  String address, String city, LocalDate dob, LocalDate createdAt, String avatar,
                  String companyName, String description, String domain) {
    }

    record CompanyRec(int index, String id, String brand, String name, Industry industry, String city, String address,
                      String description, short businessType, String email, String logo, String phone, String size,
                      String taxCode, String website, String cover, String authorId, LocalDate createdAt,
                      List<Short> fields) {
    }

    record JobRec(int index, String id, String title, String description, String benefit, String requirement,
                  List<String> locations, String locationDetails, String salaryDetails, short category, short salary,
                  LocalDate deadline, short exp, short formOfWork, short gender, short jobField, int recruits,
                  short rank, LocalDate createdAt, LocalDate updatedAt, String authorId, boolean enabled,
                  String domain, int companyIndex) {
    }

    record ProfileRec(String id, String name, String fullname, String email, String phone, String address,
                      LocalDate dob, String position, String career, String introduction, String skills, String exp,
                      String education, String achievement, String language, String hobbies, String other,
                      List<String> tags, LocalDate createdAt, LocalDate updatedAt, String authorId,
                      int candidateIndex) {
    }

    record ApplicationRec(String id, String jobId, String profileId, String feedback, short status, boolean viewed,
                          LocalDate applicationDate, LocalDate updatedAt, String authorId, String employerId,
                          int candidateIndex, int jobIndex) {
    }

    record ChatRec(String senderId, String receiverId, String message, boolean read, LocalDateTime createdAt) {
    }

    record Dataset(List<Person> employers, List<Person> candidates, List<CompanyRec> companies, List<JobRec> jobs,
                   List<ProfileRec> profiles, List<ApplicationRec> applications, List<ChatRec> chats) {
    }

    /** Thong tin chung cua mot ung vien, dung lai cho tat ca CV cua nguoi do. */
    private record CandidateBg(int years, int gradYear, String university, String major, String grade, String gpa,
                               List<String> languages, List<String> hobbies, List<String> achievements) {
    }

    private enum Level {INTERN, JUNIOR, MIDDLE, SENIOR, LEAD}

    // ------------------------------------------------------------------- state

    private final Random rnd = new Random(20261209L);
    private final LocalDate today;
    private final LocalDateTime now;
    private final DataSeeder.Config cfg;
    private final Map<Integer, CandidateBg> backgrounds = new HashMap<>();

    SeedGenerator(DataSeeder.Config cfg, LocalDateTime now) {
        this.cfg = cfg;
        this.now = now;
        this.today = now.toLocalDate();
    }

    Dataset generate() {
        int nEmployers = cfg.employers();
        List<String> brands = brands(nEmployers);

        List<Person> employers = new ArrayList<>();
        List<CompanyRec> companies = new ArrayList<>();
        for (int i = 0; i < nEmployers; i++) {
            CompanyRec company = company(i, brands.get(i));
            companies.add(company);
            employers.add(employer(i, company));
        }

        List<JobRec> jobs = jobs(companies);
        List<Person> candidates = candidates(jobs);
        List<ProfileRec> profiles = profiles(candidates, companies);
        List<ApplicationRec> applications = applications(jobs, profiles, candidates);
        List<ChatRec> chats = chats(applications, employers, candidates, companies, jobs);

        return new Dataset(employers, candidates, companies, jobs, profiles, applications, chats);
    }

    // ------------------------------------------------------------- companies

    private List<String> brands(int n) {
        List<String> combos = new ArrayList<>();
        for (String head : BRAND_HEADS) {
            for (String tail : BRAND_TAILS) {
                String brand = head + tail;
                if (!REAL_BRANDS.contains(brand)) combos.add(brand);
            }
        }
        Collections.shuffle(combos, rnd);
        List<String> result = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            String base = combos.get(i % combos.size());
            result.add(i < combos.size() ? base : base + " " + (i / combos.size() + 1));
        }
        return result;
    }

    private CompanyRec company(int i, String brand) {
        Industry industry = i == 0 ? INDUSTRIES.get(0) : INDUSTRIES.get(weighted(INDUSTRIES.stream().mapToInt(Industry::weight).toArray()));
        String name = String.format(pick(industry.namePatterns()), brand);
        String city = i == 0 ? "Hà Nội" : mainCity();
        String address = address(city, brand, industry);
        String size = COMPANY_SIZES.get(weighted(COMPANY_SIZE_WEIGHTS));
        short businessType = (short) (size.equals("1-9") ? 1 : 0);
        String slug = brand.toLowerCase(Locale.ROOT).replace(" ", "");
        String[] palette = PALETTES.get(i % PALETTES.size());
        String monogram = monogram(brand);

        List<Short> fields = new ArrayList<>();
        fields.add(industry.fields().get(0));
        if (industry.fields().size() > 1 && chance(0.6)) {
            short extra = industry.fields().get(between(1, industry.fields().size() - 1));
            if (!fields.contains(extra)) fields.add(extra);
        }

        LocalDate createdAt = today.minusDays(between(100, 700)).plusDays(between(0, 7));
        int founded = today.getYear() - between(2, 25);
        List<String> values = sample(CORE_VALUES, 3);
        StringBuilder desc = new StringBuilder()
                .append("<p><strong>").append(name).append("</strong> được thành lập năm ").append(founded)
                .append(", là doanh nghiệp hoạt động trong lĩnh vực <strong>").append(industry.label())
                .append("</strong>, chuyên ").append(industry.about()).append(".</p>")
                .append("<p>Với quy mô ").append(size).append(" nhân sự và trụ sở chính tại ").append(city)
                .append(", chúng tôi không ngừng đổi mới để mang lại giá trị bền vững cho khách hàng, đối tác và người lao động.</p>")
                .append("<p><strong>Giá trị cốt lõi:</strong> ").append(String.join(" - ", values)).append(".</p>")
                .append("<p><strong>Vì sao nên gia nhập ").append(brand).append("?</strong></p><ul>");
        for (String h : sample(COMPANY_HIGHLIGHTS, between(3, 4))) desc.append("<li>").append(h).append("</li>");
        desc.append("</ul>");

        return new CompanyRec(i, id(T_COMPANY, i), brand, name, industry, city, address, desc.toString(), businessType,
                "tuyendung@" + slug + ".example.com",
                SvgImages.logo(monogram, brand, palette, i),
                officePhone(city), size, taxCode(city),
                "https://" + slug + ".example.com",
                SvgImages.cover(palette, i * 7 + 3),
                id(T_EMPLOYER, i), createdAt, fields);
    }

    private Person employer(int i, CompanyRec company) {
        boolean male = chance(0.45);
        String[] name = personName(male);
        String[] palette = PALETTES.get((i + 5) % PALETTES.size());
        LocalDate createdAt = company.createdAt().minusDays(between(0, 5));
        LocalDate dob = LocalDate.of(between(1980, 1996), between(1, 12), between(1, 28));
        return new Person(i, id(T_EMPLOYER, i), employerEmail(i), name[0], name[1], male ? "MALE" : "FEMALE", mobile(),
                company.address(), company.city(), dob, createdAt, SvgImages.avatar(initials(name[0]), palette),
                company.name(), pick(HR_TITLES) + " tại " + company.name() + ".", company.industry().key());
    }

    // ------------------------------------------------------------------ jobs

    private List<JobRec> jobs(List<CompanyRec> companies) {
        int total = cfg.jobs();
        List<Integer> owners = new ArrayList<>();
        for (int c = 0; c < companies.size() && owners.size() < total; c++) owners.add(c);
        for (int k = 0; k < 5 && owners.size() < total; k++) owners.add(0); // tai khoan demo employer1 co nhieu tin
        while (owners.size() < total) owners.add(rnd.nextInt(Math.min(companies.size(), 40)));

        Map<Integer, Set<JobTpl>> usedByCompany = new HashMap<>();
        List<JobRec> jobs = new ArrayList<>();
        for (int j = 0; j < owners.size(); j++) {
            CompanyRec company = companies.get(owners.get(j));
            Set<JobTpl> used = usedByCompany.computeIfAbsent(company.index(), k -> new HashSet<>());
            JobTpl tpl = null;
            for (int attempt = 0; attempt < 8; attempt++) {
                boolean generic = company.index() != 0 && chance(0.28);
                JobTpl candidate = generic ? pick(GENERIC_JOBS) : pick(company.industry().jobs());
                if (!used.contains(candidate) || attempt == 7) {
                    tpl = candidate;
                    break;
                }
            }
            used.add(tpl);
            jobs.add(job(j, tpl, company));
        }
        return jobs;
    }

    private JobRec job(int j, JobTpl tpl, CompanyRec company) {
        String domain = tpl.domain();
        boolean manager = isManagerial(tpl.title());
        Level level = manager ? Level.SENIOR : Level.values()[weighted(new int[]{10, 25, 35, 20, 10})];
        boolean techLike = domain.equals(IT) || domain.equals(DESIGN) || domain.equals(MARKETING) || domain.equals(FINANCE);
        boolean lowPay = domain.equals(HOSPITALITY) || domain.equals(EDUCATION) || domain.equals(HEALTH) || domain.equals(LOGISTICS);
        boolean shiftWork = domain.equals(HOSPITALITY) || domain.equals(EDUCATION) || domain.equals(SALES);

        String title = switch (level) {
            case INTERN -> internTitle(tpl.title());
            case JUNIOR -> techLike ? tpl.title() + " (Junior)" : tpl.title();
            case MIDDLE -> tpl.title();
            case SENIOR -> techLike && !manager ? tpl.title() + " (Senior)" : tpl.title();
            case LEAD -> tpl.title() + (techLike ? " (Team Leader)" : " - Trưởng nhóm");
        };

        short rank = (short) (manager ? 4 : switch (level) {
            case INTERN -> 8;
            case LEAD -> 2;
            default -> 1;
        });

        short exp = (short) (manager ? between(5, 7) : switch (level) {
            case INTERN -> chance(0.7) ? 8 : 1;
            case JUNIOR -> between(2, 3);
            case MIDDLE -> shiftWork && chance(0.25) ? 8 : between(3, 5);
            case SENIOR -> between(6, 7);
            case LEAD -> 7;
        });

        int salary = manager ? between(4, 6) : switch (level) {
            case INTERN -> between(1, 2);
            case JUNIOR -> between(2, 3);
            case MIDDLE -> between(3, 4);
            case SENIOR -> between(4, 6);
            case LEAD -> between(5, 7);
        };
        if (level != Level.INTERN && lowPay) salary = Math.max(1, salary - 1);
        if (level != Level.INTERN && (chance(0.08) || (domain.equals(SALES) && chance(0.25)))) salary = 8;

        short formOfWork;
        if (level == Level.INTERN) formOfWork = (short) (chance(0.8) ? 3 : 2);
        else if (techLike) formOfWork = (short) (chance(0.85) ? 1 : chance(0.7) ? 4 : 9);
        else if (shiftWork) formOfWork = (short) (chance(0.82) ? 1 : chance(0.85) ? 2 : 9);
        else formOfWork = (short) (chance(0.95) ? 1 : 2);

        int[] range = salaryRange(salary);
        if (range != null && salary >= 4 && salary <= 7 && (techLike || domain.equals(SALES)) && chance(0.18)) {
            title = title + " - Upto " + range[1] + " triệu";
        }

        // dia diem lam viec
        List<String> locations = new ArrayList<>();
        locations.add(company.city());
        double r = rnd.nextDouble();
        if (r < 0.12) {
            String second = company.city().equals("Hà Nội") ? "Hồ Chí Minh" : "Hà Nội";
            locations.add(second);
        } else if (r < 0.20 && j != 0) {
            locations.set(0, pick(SECONDARY_CITIES));
        }
        StringBuilder locDetails = new StringBuilder("<ul>");
        for (String city : locations) {
            String addr = city.equals(company.city()) ? company.address() : address(city, company.brand(), company.industry());
            locDetails.append("<li><strong>").append(city).append(":</strong> ").append(addr).append("</li>");
        }
        locDetails.append("</ul>");

        LocalDate createdAt = today.minusDays(between(0, 75));
        LocalDate updatedAt = createdAt.plusDays(Math.min(between(0, 5), ChronoUnit.DAYS.between(createdAt, today)));
        LocalDate deadline = createdAt.plusDays(between(30, 90));
        if (deadline.isBefore(today.plusDays(3))) deadline = today.plusDays(between(3, 30));

        short gender = (short) (chance(0.88) ? 0 : chance(0.5) ? 1 : 2);
        int recruits = level == Level.INTERN ? between(2, 6)
                : manager ? 1
                : domain.equals(SALES) || domain.equals(HOSPITALITY) ? between(2, 10) : between(1, 4);
        boolean enabled = company.index() == 0 || chance(0.94);

        // noi dung
        String workTime = workTime(level, formOfWork, domain);
        StringBuilder description = new StringBuilder()
                .append("<p><strong>").append(company.name()).append("</strong> đang tìm kiếm <strong>")
                .append(title).append("</strong> gia nhập đội ngũ tại ").append(String.join(", ", locations)).append(".</p>")
                .append("<p><strong>Mô tả công việc:</strong></p><ul>");
        for (String t : tpl.tasks()) description.append("<li>").append(t).append("</li>");
        description.append("<li>Thực hiện các công việc khác theo phân công của quản lý trực tiếp</li></ul>")
                .append("<p><strong>Thời gian làm việc:</strong> ").append(workTime).append("</p>");

        List<String> skills = new ArrayList<>(tpl.skills());
        Collections.shuffle(skills, rnd);
        int mainCount = Math.min(3, skills.size() - 1);
        StringBuilder requirement = new StringBuilder("<ul>")
                .append("<li>").append(level == Level.INTERN
                        ? "Sinh viên năm 3, năm 4 hoặc mới tốt nghiệp chuyên ngành liên quan"
                        : "Tốt nghiệp Cao đẳng/Đại học chuyên ngành liên quan").append("</li>")
                .append("<li>").append(EXP_REQUIREMENTS[exp]).append("</li>")
                .append("<li>").append(level == Level.INTERN ? "Có kiến thức cơ bản về: " : "Thành thạo: ")
                .append(String.join(", ", skills.subList(0, mainCount))).append("</li>")
                .append("<li>Ưu tiên ứng viên có kinh nghiệm với ").append(skills.get(mainCount)).append("</li>");
        for (String s : sample(SOFT_REQUIREMENTS, 2)) requirement.append("<li>").append(s).append("</li>");
        if (gender == 1) requirement.append("<li>Ưu tiên ứng viên Nam</li>");
        if (gender == 2) requirement.append("<li>Ưu tiên ứng viên Nữ</li>");
        requirement.append("</ul>");

        StringBuilder benefit = new StringBuilder("<ul>");
        for (String b : sample(BENEFITS, between(5, 6))) benefit.append("<li>").append(b).append("</li>");
        benefit.append("</ul>");

        String salaryDetails = salaryDetails(salary, range, level, domain);

        return new JobRec(j, id(T_JOB, j), title, description.toString(), benefit.toString(), requirement.toString(),
                locations, locDetails.toString(), salaryDetails, tpl.category(), (short) salary, deadline, exp,
                formOfWork, gender, tpl.jobField(), recruits, rank, createdAt, updatedAt, company.authorId(),
                enabled, domain, company.index());
    }

    private static boolean isManagerial(String title) {
        String t = title.toLowerCase(Locale.ROOT);
        return t.contains("trưởng") || t.contains("giám sát") || t.contains("project manager");
    }

    private static String internTitle(String base) {
        for (String prefix : List.of("Chuyên viên ", "Nhân viên ", "Kỹ sư ", "Kỹ thuật viên ")) {
            if (base.startsWith(prefix)) return "Thực tập sinh " + base.substring(prefix.length());
        }
        if (base.startsWith("Lập trình viên ")) return "Thực tập sinh Lập trình " + base.substring("Lập trình viên ".length());
        return "Thực tập sinh " + base;
    }

    private int[] salaryRange(int salary) {
        int lo, hi;
        switch (salary) {
            case 1 -> { lo = between(3, 4); hi = 5; }
            case 2 -> { lo = between(5, 7); hi = Math.min(10, lo + between(2, 3)); }
            case 3 -> { lo = between(10, 14); hi = Math.min(20, lo + between(4, 6)); }
            case 4 -> { lo = between(20, 23); hi = Math.min(30, lo + between(4, 7)); }
            case 5 -> { lo = between(30, 33); hi = Math.min(40, lo + between(4, 7)); }
            case 6 -> { lo = between(40, 43); hi = Math.min(50, lo + between(4, 7)); }
            case 7 -> { lo = between(50, 60); hi = lo + between(15, 30); }
            default -> { return null; }
        }
        return new int[]{lo, hi};
    }

    private String salaryDetails(int salary, int[] range, Level level, String domain) {
        String head;
        if (range == null) {
            head = "<p>Mức lương: <strong>Thỏa thuận</strong> theo năng lực và kinh nghiệm.</p>";
        } else if (salary == 7) {
            head = "<p>Mức lương: <strong>Từ " + range[0] + " triệu VNĐ/tháng</strong> (gross), có thể thỏa thuận cao hơn với ứng viên xuất sắc.</p>";
        } else if (level == Level.INTERN) {
            head = "<p>Trợ cấp thực tập: <strong>" + range[0] + " - " + range[1] + " triệu VNĐ/tháng</strong>.</p>";
        } else {
            head = "<p>Mức lương: <strong>" + range[0] + " - " + range[1] + " triệu VNĐ/tháng</strong> (gross).</p>";
        }
        String bonus = domain.equals(SALES)
                ? "Thưởng theo doanh số không giới hạn, hoa hồng hấp dẫn."
                : pick(List.of("Thưởng tháng 13 và thưởng KPI theo quý.", "Review lương định kỳ 2 lần/năm.",
                "Thưởng dự án và thưởng các dịp lễ Tết.", "Thưởng hiệu quả công việc cuối năm từ 1 - 3 tháng lương."));
        return head + "<p>" + bonus + "</p>";
    }

    private String workTime(Level level, short formOfWork, String domain) {
        if (level == Level.INTERN) return "Tối thiểu 4 buổi/tuần, thời gian linh hoạt theo lịch học.";
        if (formOfWork == 2) return "Bán thời gian, ca linh hoạt 4 - 6 tiếng/ngày, tối thiểu 4 ca/tuần.";
        if (formOfWork == 4) return "Làm việc từ xa, họp online với team hằng tuần.";
        if (domain.equals(HOSPITALITY) || domain.equals(HEALTH)) return "Làm việc theo ca, 48 giờ/tuần, được sắp xếp ngày nghỉ luân phiên.";
        return chance(0.65)
                ? "Thứ 2 - Thứ 6 (8h30 - 17h30), nghỉ Thứ 7 và Chủ nhật."
                : "Thứ 2 - Sáng Thứ 7 (8h00 - 17h00), nghỉ chiều Thứ 7 và Chủ nhật.";
    }

    // ------------------------------------------------------------- candidates

    private List<Person> candidates(List<JobRec> jobs) {
        List<JobRec> enabledJobs = jobs.stream().filter(JobRec::enabled).toList();
        List<Person> list = new ArrayList<>();
        for (int k = 0; k < cfg.candidates(); k++) {
            // phan bo nganh nghe ung vien theo ty le tin tuyen dung -> don ung tuyen khop nganh
            String domain = k < 6 ? IT : pick(enabledJobs).domain();
            boolean male = chance(domain.equals(IT) || domain.equals(ENGINEERING) ? 0.7 : 0.45);
            String[] name = personName(male);
            String city = mainCity();
            CityInfo info = cityInfo(city);
            String address = info != null ? pick(info.streets()).split("\\|")[1] + ", " + city : city;
            String[] palette = PALETTES.get((k * 3 + 1) % PALETTES.size());
            LocalDate createdAt = today.minusDays(between(20, 400));
            CandidateBg bg = background(k, domain);
            backgrounds.put(k, bg);
            LocalDate dob = LocalDate.of(bg.gradYear() - 22 - between(0, 1), between(1, 12), between(1, 28));
            list.add(new Person(k, id(T_CANDIDATE, k), candidateEmail(k), name[0], name[1], male ? "MALE" : "FEMALE",
                    mobile(), address, city, dob, createdAt, SvgImages.avatar(initials(name[0]), palette),
                    "", "", domain));
        }
        return list;
    }

    private CandidateBg background(int index, String domain) {
        int years = index < 6 ? between(1, 5) : weightedPick(new int[]{0, 1, 2, 3, 4, 5, 6, 8}, new int[]{12, 15, 18, 16, 12, 10, 9, 8});
        int gradYear = today.getYear() - years - between(0, 1);
        List<String> languages = new ArrayList<>();
        languages.add(pick(LANGUAGES.subList(0, 6)));
        if (chance(0.2)) languages.add(pick(LANGUAGES.subList(6, LANGUAGES.size())));
        double gpaValue = 2.8 + rnd.nextInt(10) * 0.1;
        String grade = gpaValue >= 3.6 ? "Xuất sắc" : gpaValue >= 3.2 ? "Giỏi" : "Khá";
        return new CandidateBg(years, gradYear, pick(UNIVERSITIES.get(domain)), pick(MAJORS.get(domain)),
                grade, String.format(Locale.ROOT, "%.1f", gpaValue), languages, sample(HOBBIES, 3), sample(ACHIEVEMENTS, 2));
    }

    // --------------------------------------------------------------- profiles

    private List<ProfileRec> profiles(List<Person> candidates, List<CompanyRec> companies) {
        List<ProfileRec> list = new ArrayList<>();
        Map<Integer, JobTpl> firstTpl = new HashMap<>();
        int total = Math.max(cfg.profiles(), 0);
        for (int p = 0; p < total; p++) {
            Person c = candidates.get(p % candidates.size());
            CandidateBg bg = backgrounds.get(c.index());
            List<JobTpl> pool = JOBS_BY_DOMAIN.get(c.domain());
            JobTpl tpl = pick(pool);
            if (firstTpl.containsKey(c.index()) && pool.size() > 1) {
                while (tpl == firstTpl.get(c.index())) tpl = pick(pool);
            }
            if (c.index() < 6 && !firstTpl.containsKey(c.index())) tpl = List.of(JAVA, REACT, FULLSTACK, QA, MOBILE, DATA).get(c.index());
            firstTpl.putIfAbsent(c.index(), tpl);

            String position = tpl.title();
            List<String> skills = sample(tpl.skills(), Math.min(tpl.skills().size(), between(4, 6)));
            skills.add(pick(SOFT_SKILLS));

            StringBuilder skillsHtml = new StringBuilder("<ul>");
            skills.forEach(s -> skillsHtml.append("<li>").append(s).append("</li>"));
            skillsHtml.append("</ul>");

            String career = "<p><strong>Mục tiêu ngắn hạn:</strong> Hoàn thành tốt công việc ở vị trí " + position
                    + ", nhanh chóng hòa nhập và đóng góp vào kết quả chung của đội nhóm.</p>"
                    + "<p><strong>Mục tiêu dài hạn:</strong> Trong 3 - 5 năm tới trở thành " + longTermGoal(c.domain())
                    + " và gắn bó lâu dài cùng doanh nghiệp.</p>";

            String introduction = bg.years() == 0
                    ? "<p>Tôi là " + c.fullName() + ", mới tốt nghiệp chuyên ngành " + bg.major() + " tại " + bg.university()
                    + ". Tôi có nền tảng kiến thức vững, ham học hỏi và mong muốn bắt đầu sự nghiệp ở vị trí " + position + ".</p>"
                    : "<p>Tôi là " + c.fullName() + ", có " + bg.years() + " năm kinh nghiệm làm " + position
                    + ". Tôi chủ động, cẩn thận trong công việc và luôn tìm cách nâng cao hiệu quả. Thế mạnh của tôi là "
                    + skills.get(0) + ", " + skills.get(1) + " và khả năng phối hợp tốt với các phòng ban.</p>";

            String expHtml = experience(position, tpl, bg, companies);

            String education = "<p><strong>" + bg.university() + "</strong> (" + (bg.gradYear() - 4) + " - " + bg.gradYear() + ")</p>"
                    + "<ul><li>Chuyên ngành: " + bg.major() + "</li><li>Xếp loại tốt nghiệp: " + bg.grade()
                    + "</li><li>GPA: " + bg.gpa() + "/4.0</li></ul>";

            StringBuilder achievement = new StringBuilder("<ul>");
            bg.achievements().forEach(a -> achievement.append("<li>").append(a).append("</li>"));
            achievement.append("</ul>");

            StringBuilder language = new StringBuilder("<ul>");
            bg.languages().forEach(l -> language.append("<li>").append(l).append("</li>"));
            language.append("</ul>");

            List<String> hobbyList = new ArrayList<>();
            for (int h = 0; h < bg.hobbies().size(); h++) {
                String hobby = bg.hobbies().get(h);
                hobbyList.add(h == 0 ? hobby : hobby.substring(0, 1).toLowerCase(Locale.ROOT) + hobby.substring(1));
            }
            String hobbies = "<p>" + String.join(", ", hobbyList) + ".</p>";
            String other = chance(0.5)
                    ? "<p>Có thể bắt đầu làm việc sau " + between(1, 4) + " tuần kể từ khi nhận offer. Sẵn sàng đi công tác khi cần.</p>"
                    : "<p>Thành thạo tin học văn phòng (Word, Excel, PowerPoint). Có laptop cá nhân phục vụ công việc.</p>";

            List<String> tags = new ArrayList<>();
            for (String s : skills.subList(0, Math.min(4, skills.size()))) tags.add(s.toLowerCase(Locale.ROOT));

            LocalDate createdAt = minDate(c.createdAt().plusDays(between(0, 30)), today);
            LocalDate updatedAt = minDate(createdAt.plusDays(between(0, 10)), today);
            LocalDate dob = c.dob();

            list.add(new ProfileRec(id(T_PROFILE, p), "CV " + position, c.fullName(), c.email(), c.phone(), c.address(),
                    dob, position, career, introduction, skillsHtml.toString(), expHtml, education,
                    achievement.toString(), language.toString(), hobbies, other, tags, createdAt, updatedAt,
                    c.id(), c.index()));
        }
        return list;
    }

    private String experience(String position, JobTpl tpl, CandidateBg bg, List<CompanyRec> companies) {
        if (bg.years() == 0) {
            int y = bg.gradYear() - 1;
            return "<p><strong>Thực tập sinh - " + pick(companies).name() + "</strong> (06/" + y + " - 09/" + y + ")</p>"
                    + "<ul><li>" + tpl.tasks().get(0) + "</li><li>Hỗ trợ các anh chị trong nhóm hoàn thành công việc hằng ngày</li></ul>";
        }
        int start = today.getYear() - bg.years();
        StringBuilder sb = new StringBuilder();
        if (bg.years() >= 3) {
            int switchYear = start + bg.years() / 2;
            sb.append(expEntry(position, pick(companies).name(), "" + switchYear, "nay", tpl));
            sb.append(expEntry(position, pick(companies).name(), "" + start, "" + switchYear, tpl));
        } else {
            sb.append(expEntry(position, pick(companies).name(), "" + start, "nay", tpl));
        }
        return sb.toString();
    }

    private String expEntry(String position, String company, String from, String to, JobTpl tpl) {
        StringBuilder sb = new StringBuilder("<p><strong>").append(position).append(" - ").append(company)
                .append("</strong> (").append(from).append(" - ").append(to).append(")</p><ul>");
        for (String t : sample(tpl.tasks(), 3)) sb.append("<li>").append(t).append("</li>");
        return sb.append("</ul>").toString();
    }

    private static String longTermGoal(String domain) {
        return switch (domain) {
            case IT -> "chuyên gia kỹ thuật (Tech Lead)";
            case MARKETING -> "Marketing Manager";
            case SALES -> "trưởng nhóm kinh doanh";
            case FINANCE -> "chuyên gia tài chính có chứng chỉ quốc tế";
            case HR -> "HR Manager";
            case LOGISTICS -> "trưởng bộ phận chuỗi cung ứng";
            case ENGINEERING -> "kỹ sư trưởng, quản lý dự án";
            case HOSPITALITY -> "quản lý nhà hàng - khách sạn";
            case HEALTH -> "chuyên gia trong lĩnh vực y tế";
            case EDUCATION -> "giáo viên giỏi, quản lý đào tạo";
            case DESIGN -> "Lead Designer";
            default -> "chuyên gia trong lĩnh vực của mình";
        };
    }

    // ----------------------------------------------------------- applications

    private List<ApplicationRec> applications(List<JobRec> jobs, List<ProfileRec> profiles, List<Person> candidates) {
        int total = Math.min(cfg.applications(), profiles.size()); // moi CV chi nop 1 don (repo tim theo profileId)
        List<JobRec> enabledJobs = jobs.stream().filter(JobRec::enabled).toList();
        List<JobRec> demoJobs = enabledJobs.stream().filter(j -> j.companyIndex() == 0).toList();
        Map<Integer, Set<Integer>> appliedByCandidate = new HashMap<>();
        List<ApplicationRec> list = new ArrayList<>();
        int demoCursor = 0;

        for (int a = 0; a < total; a++) {
            ProfileRec profile = profiles.get(a);
            int cand = profile.candidateIndex();
            String domain = candidates.get(cand).domain();
            Set<Integer> applied = appliedByCandidate.computeIfAbsent(cand, k -> new HashSet<>());

            JobRec job = null;
            if (cand < 6 && !demoJobs.isEmpty()) {
                for (int t = 0; t < demoJobs.size() && job == null; t++) {
                    JobRec candidateJob = demoJobs.get((demoCursor + t) % demoJobs.size());
                    if (!applied.contains(candidateJob.index())) job = candidateJob;
                }
                demoCursor++;
            }
            if (job == null) {
                List<JobRec> pool = enabledJobs.stream()
                        .filter(j -> j.domain().equals(domain) && !applied.contains(j.index())).toList();
                if (pool.isEmpty()) pool = enabledJobs.stream().filter(j -> !applied.contains(j.index())).toList();
                if (pool.isEmpty()) continue;
                // lay min cua 2 lan random -> mot so tin "hot" co nhieu ung vien hon
                job = pool.get(Math.min(rnd.nextInt(pool.size()), rnd.nextInt(pool.size())));
            }
            applied.add(job.index());

            short status = (short) weighted(new int[]{50, 30, 20});
            boolean viewed = status != 0 || chance(0.4);
            LocalDate start = job.createdAt().isAfter(profile.createdAt()) ? job.createdAt() : profile.createdAt();
            long span = Math.max(0, ChronoUnit.DAYS.between(start, today));
            LocalDate applicationDate = start.plusDays(span == 0 ? 0 : rnd.nextLong(span + 1));
            LocalDate updatedAt = status == 0 ? applicationDate
                    : minDate(applicationDate.plusDays(between(0, 5)), today);
            String feedback = status == 1 ? pick(FEEDBACK_ACCEPTED) : status == 2 ? pick(FEEDBACK_REJECTED) : "";

            list.add(new ApplicationRec(id(T_APPLICATION, a), job.id(), profile.id(), feedback, status, viewed,
                    applicationDate, updatedAt, profile.authorId(), job.authorId(), cand, job.index()));
        }
        return list;
    }

    // ------------------------------------------------------------------- chats

    private List<ChatRec> chats(List<ApplicationRec> apps, List<Person> employers, List<Person> candidates,
                                List<CompanyRec> companies, List<JobRec> jobs) {
        List<ChatRec> list = new ArrayList<>();
        Set<String> pairs = new LinkedHashSet<>();
        String[] weekdays = {"thứ Hai", "thứ Ba", "thứ Tư", "thứ Năm", "thứ Sáu"};
        String[] times = {"9h00", "10h30", "14h00", "15h30", "16h30"};

        for (ApplicationRec app : apps) {
            if (pairs.size() >= cfg.chatConversations()) break;
            if (!pairs.add(app.authorId() + "|" + app.employerId())) continue;

            JobRec job = jobs.get(app.jobIndex());
            CompanyRec company = companies.get(job.companyIndex());
            Person employer = employers.get(job.companyIndex());
            Person cand = candidates.get(app.candidateIndex());
            String e = employer.id(), c = cand.id();

            List<String[]> script = new ArrayList<>(); // {senderId, receiverId, message}
            switch (app.status()) {
                case 1 -> {
                    script.add(new String[]{e, c, "Chào " + cand.givenName() + ", cảm ơn bạn đã ứng tuyển vị trí " + job.title()
                            + " tại " + company.name() + ". Mình là " + employer.fullName() + ", phụ trách tuyển dụng."});
                    script.add(new String[]{c, e, "Dạ em chào anh/chị ạ. Em cảm ơn anh/chị đã phản hồi, em rất mong có cơ hội trao đổi thêm về vị trí này."});
                    script.add(new String[]{e, c, "Bạn có thể tham gia phỏng vấn online vào " + pick(List.of(weekdays)) + " tuần sau lúc "
                            + pick(List.of(times)) + " được không?"});
                    script.add(new String[]{c, e, "Dạ được ạ, em xác nhận sẽ tham gia đúng giờ."});
                    script.add(new String[]{e, c, "Tuyệt vời! Link phỏng vấn sẽ được gửi qua email " + cand.email() + ". Hẹn gặp bạn nhé."});
                }
                case 2 -> {
                    script.add(new String[]{e, c, "Chào " + cand.givenName() + ", cảm ơn bạn đã quan tâm đến vị trí " + job.title()
                            + ". Rất tiếc lần này hồ sơ của bạn chưa phù hợp."});
                    script.add(new String[]{c, e, "Dạ em cảm ơn anh/chị. Anh/chị có thể cho em xin nhận xét để cải thiện hồ sơ không ạ?"});
                    script.add(new String[]{e, c, "Hồ sơ của bạn khá tốt nhưng vị trí này cần thêm kinh nghiệm thực tế. Bạn có thể theo dõi các vị trí khác của công ty nhé."});
                    script.add(new String[]{c, e, "Dạ em cảm ơn anh/chị nhiều ạ!"});
                }
                default -> {
                    script.add(new String[]{c, e, "Dạ em chào anh/chị, em vừa ứng tuyển vị trí " + job.title()
                            + ". Anh/chị cho em hỏi thời gian phản hồi hồ sơ khoảng bao lâu ạ?"});
                    script.add(new String[]{e, c, "Chào " + cand.givenName() + ", hồ sơ của bạn đang được xem xét. Bên mình sẽ phản hồi trong vòng 3 - 5 ngày làm việc nhé."});
                    script.add(new String[]{c, e, "Dạ em cảm ơn anh/chị ạ!"});
                }
            }

            LocalDateTime t = app.applicationDate().atTime(between(8, 11), between(0, 59));
            LocalDateTime latestStart = now.minusMinutes(script.size() * 200L + 60);
            if (t.isAfter(latestStart)) t = latestStart;
            boolean lastUnread = chance(0.5);
            for (int m = 0; m < script.size(); m++) {
                t = t.plusMinutes(between(3, 180));
                boolean read = !(lastUnread && m == script.size() - 1);
                String[] msg = script.get(m);
                list.add(new ChatRec(msg[0], msg[1], msg[2], read, t));
            }
        }
        return list;
    }

    // ----------------------------------------------------------------- helpers

    private String mainCity() {
        double r = rnd.nextDouble();
        if (r < 0.45) return "Hà Nội";
        if (r < 0.85) return "Hồ Chí Minh";
        if (r < 0.92) return "Đà Nẵng";
        return pick(SECONDARY_CITIES);
    }

    private static CityInfo cityInfo(String city) {
        return switch (city) {
            case "Hà Nội" -> HA_NOI;
            case "Hồ Chí Minh" -> HO_CHI_MINH;
            case "Đà Nẵng" -> DA_NANG;
            default -> null;
        };
    }

    private String address(String city, String brand, Industry industry) {
        CityInfo info = cityInfo(city);
        int no = between(1, 299);
        if (info != null) {
            String[] streetDistrict = pick(info.streets()).split("\\|");
            String street = streetDistrict[0];
            String district = streetDistrict[1];
            String prefix = info == HO_CHI_MINH ? "TP. " : "";
            return switch (rnd.nextInt(3)) {
                case 0 -> "Tầng " + between(3, 25) + ", Tòa nhà " + brand + " Tower, " + no + " " + street + ", " + district + ", " + prefix + city;
                case 1 -> "Số " + no + " " + street + ", " + district + ", " + prefix + city;
                default -> "Tầng " + between(2, 18) + ", " + no + " " + street + ", " + district + ", " + prefix + city;
            };
        }
        boolean industrial = List.of("MANUFACTURING", "LOGISTICS", "ENERGY").contains(industry.key());
        if (industrial && chance(0.6)) {
            return "Lô " + (char) ('A' + rnd.nextInt(6)) + between(1, 30) + ", Khu công nghiệp " + city + ", " + city;
        }
        return "Số " + no + " đường " + pick(GENERIC_STREETS) + ", " + city;
    }

    private String officePhone(String city) {
        String prefix = switch (city) {
            case "Hà Nội" -> "024";
            case "Hồ Chí Minh" -> "028";
            case "Đà Nẵng" -> "0236";
            default -> "02" + between(20, 99);
        };
        StringBuilder sb = new StringBuilder(prefix);
        while (sb.length() < 11) sb.append(rnd.nextInt(10));
        return sb.toString();
    }

    private String taxCode(String city) {
        String prefix = switch (city) {
            case "Hà Nội" -> "01";
            case "Hồ Chí Minh" -> "03";
            case "Đà Nẵng" -> "04";
            default -> "0" + between(2, 9);
        };
        StringBuilder sb = new StringBuilder(prefix);
        while (sb.length() < 10) sb.append(rnd.nextInt(10));
        return sb.toString();
    }

    private String mobile() {
        String prefix = pick(List.of("090", "091", "093", "094", "096", "097", "098", "086", "088", "070", "077", "035", "039"));
        StringBuilder sb = new StringBuilder(prefix);
        while (sb.length() < 10) sb.append(rnd.nextInt(10));
        return sb.toString();
    }

    /** @return {hoTen, ten} */
    private String[] personName(boolean male) {
        String family = FAMILY_NAMES.get(weighted(FAMILY_WEIGHTS));
        String middle = pick(male ? MALE_MIDDLE : FEMALE_MIDDLE);
        String given = pick(male ? MALE_GIVEN : FEMALE_GIVEN);
        return new String[]{family + " " + middle + " " + given, given};
    }

    private static String initials(String fullName) {
        String[] parts = fullName.trim().split("\\s+");
        String first = parts[0].substring(0, 1);
        String last = parts[parts.length - 1].substring(0, 1);
        return (first + last).toUpperCase(Locale.ROOT);
    }

    private static String monogram(String brand) {
        String clean = brand.replace(" ", "");
        String first = clean.substring(0, 1).toUpperCase(Locale.ROOT);
        for (String head : BRAND_HEADS) {
            if (clean.startsWith(head) && clean.length() > head.length()) {
                return first + clean.substring(head.length(), head.length() + 1).toUpperCase(Locale.ROOT);
            }
        }
        return first;
    }

    private static LocalDate minDate(LocalDate a, LocalDate b) {
        return a.isAfter(b) ? b : a;
    }

    private <T> T pick(List<T> list) {
        return list.get(rnd.nextInt(list.size()));
    }

    private <T> List<T> sample(List<T> list, int n) {
        List<T> copy = new ArrayList<>(list);
        Collections.shuffle(copy, rnd);
        return new ArrayList<>(copy.subList(0, Math.min(n, copy.size())));
    }

    private int between(int lo, int hi) {
        return lo + rnd.nextInt(hi - lo + 1);
    }

    private boolean chance(double p) {
        return rnd.nextDouble() < p;
    }

    private int weighted(int[] weights) {
        int total = 0;
        for (int w : weights) total += w;
        int r = rnd.nextInt(total);
        for (int i = 0; i < weights.length; i++) {
            r -= weights[i];
            if (r < 0) return i;
        }
        return weights.length - 1;
    }

    private int weightedPick(int[] values, int[] weights) {
        return values[weighted(weights)];
    }
}
