package com.kachina.seeder;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/**
 * Du lieu nen de sinh seed: nganh nghe, mau tin tuyen dung, ten nguoi, dia chi...
 * Cac id (category, job_field, company field, salary, exp, rank...) khop voi
 * hang so trong front-candicate/front-employer (src/shared/constants).
 */
final class Catalog {

    private Catalog() {
    }

    // ---------------------------------------------------------------- domains

    static final String IT = "IT";
    static final String MARKETING = "MARKETING";
    static final String SALES = "SALES";
    static final String FINANCE = "FINANCE";
    static final String HR = "HR";
    static final String LOGISTICS = "LOGISTICS";
    static final String ENGINEERING = "ENGINEERING";
    static final String HOSPITALITY = "HOSPITALITY";
    static final String HEALTH = "HEALTH";
    static final String EDUCATION = "EDUCATION";
    static final String DESIGN = "DESIGN";

    record JobTpl(String title, short category, short jobField, String domain, List<String> skills, List<String> tasks) {
    }

    record Industry(String key, String label, int weight, List<Short> fields, List<String> namePatterns,
                    String about, List<JobTpl> jobs) {
    }

    private static JobTpl job(String title, int category, int jobField, String domain, String skills, String... tasks) {
        return new JobTpl(title, (short) category, (short) jobField, domain, List.of(skills.split("\\|")), List.of(tasks));
    }

    private static List<Short> fields(int... ids) {
        List<Short> list = new ArrayList<>();
        for (int id : ids) list.add((short) id);
        return list;
    }

    // ------------------------------------------------------------ job templates

    static final JobTpl JAVA = job("Lập trình viên Java Backend", 37, 23, IT, "Java|Spring Boot|MySQL|REST API|Microservices|Docker",
            "Phát triển và bảo trì các dịch vụ backend bằng Java, Spring Boot",
            "Thiết kế cơ sở dữ liệu, tối ưu truy vấn và hiệu năng hệ thống",
            "Xây dựng RESTful API cho ứng dụng web và mobile",
            "Viết unit test, tham gia code review cùng các thành viên trong nhóm");
    static final JobTpl REACT = job("Lập trình viên Frontend ReactJS", 37, 23, IT, "ReactJS|TypeScript|Redux|Tailwind CSS|HTML/CSS|Git",
            "Xây dựng giao diện web dựa trên thiết kế Figma",
            "Tối ưu hiệu năng tải trang và trải nghiệm người dùng",
            "Phối hợp với team backend tích hợp API",
            "Đảm bảo giao diện hiển thị tốt trên nhiều trình duyệt và thiết bị");
    static final JobTpl FULLSTACK = job("Fullstack Developer (Node.js/ReactJS)", 37, 23, IT, "Node.js|ReactJS|TypeScript|PostgreSQL|MongoDB|Docker",
            "Phát triển tính năng mới cho sản phẩm từ frontend đến backend",
            "Thiết kế API và cấu trúc dữ liệu cho các module nghiệp vụ",
            "Triển khai, giám sát ứng dụng trên môi trường cloud",
            "Tham gia phân tích yêu cầu và ước lượng công việc theo sprint");
    static final JobTpl QA = job("Kỹ sư Kiểm thử phần mềm (QA/QC)", 38, 23, IT, "Manual Test|Automation Test|Selenium|Postman|Jira|SQL",
            "Phân tích yêu cầu, viết test case và test plan",
            "Thực hiện kiểm thử chức năng, hồi quy và kiểm thử API",
            "Xây dựng kịch bản kiểm thử tự động",
            "Theo dõi, báo cáo lỗi và phối hợp với developer xử lý");
    static final JobTpl DEVOPS = job("DevOps Engineer", 41, 16, IT, "Docker|Kubernetes|CI/CD|AWS|Linux|Terraform",
            "Xây dựng và vận hành pipeline CI/CD cho các dự án",
            "Quản trị hạ tầng cloud, container và Kubernetes",
            "Giám sát hệ thống, cảnh báo và xử lý sự cố",
            "Tự động hóa việc triển khai và tối ưu chi phí hạ tầng");
    static final JobTpl DATA = job("Chuyên viên Phân tích dữ liệu (Data Analyst)", 40, 23, IT, "SQL|Python|Power BI|Excel|Thống kê",
            "Thu thập, làm sạch và phân tích dữ liệu kinh doanh",
            "Xây dựng dashboard và báo cáo định kỳ cho ban lãnh đạo",
            "Đề xuất insight giúp tối ưu hoạt động và doanh thu",
            "Phối hợp với các phòng ban xác định chỉ số đo lường");
    static final JobTpl AI = job("Kỹ sư AI/Machine Learning", 39, 23, IT, "Python|PyTorch|TensorFlow|NLP|LLM|MLOps",
            "Nghiên cứu, huấn luyện và đánh giá các mô hình học máy",
            "Xây dựng pipeline dữ liệu phục vụ huấn luyện mô hình",
            "Tích hợp mô hình AI vào sản phẩm thực tế",
            "Theo dõi chất lượng mô hình sau khi triển khai");
    static final JobTpl MOBILE = job("Lập trình viên Mobile (Flutter)", 37, 23, IT, "Flutter|Dart|Firebase|REST API|Git",
            "Phát triển ứng dụng di động đa nền tảng bằng Flutter",
            "Tích hợp API, thanh toán và push notification",
            "Tối ưu hiệu năng và trải nghiệm trên Android, iOS",
            "Phát hành ứng dụng lên App Store và Google Play");
    static final JobTpl BA = job("Business Analyst", 96, 23, IT, "Phân tích nghiệp vụ|UML|BPMN|SQL|Jira|Tiếng Anh",
            "Làm việc với khách hàng để thu thập và phân tích yêu cầu",
            "Viết tài liệu đặc tả (SRS, user story) và vẽ luồng nghiệp vụ",
            "Phối hợp với đội phát triển và kiểm thử trong suốt dự án",
            "Hỗ trợ nghiệm thu và đào tạo người dùng");
    static final JobTpl SECURITY = job("Chuyên viên An ninh mạng", 42, 1, IT, "Pentest|SIEM|Firewall|ISO 27001|Linux",
            "Giám sát, phát hiện và xử lý các sự cố an ninh thông tin",
            "Đánh giá lỗ hổng, kiểm thử xâm nhập hệ thống định kỳ",
            "Xây dựng chính sách và quy trình bảo mật",
            "Đào tạo nâng cao nhận thức bảo mật cho nhân viên");
    static final JobTpl PM = job("Quản lý dự án phần mềm (IT Project Manager)", 44, 23, IT, "Agile/Scrum|Jira|Quản lý rủi ro|Tiếng Anh|Giao tiếp",
            "Lập kế hoạch, phân bổ nguồn lực và theo dõi tiến độ dự án",
            "Làm việc trực tiếp với khách hàng, quản lý phạm vi và thay đổi",
            "Điều phối đội ngũ phát triển theo mô hình Agile/Scrum",
            "Báo cáo tình hình dự án cho ban lãnh đạo");
    static final JobTpl UIUX = job("UI/UX Designer", 104, 23, DESIGN, "Figma|Adobe XD|Design System|User Research|Prototype",
            "Thiết kế giao diện web, mobile theo định hướng sản phẩm",
            "Nghiên cứu người dùng, xây dựng wireframe và prototype",
            "Xây dựng và duy trì design system",
            "Phối hợp với developer đảm bảo chất lượng giao diện");
    static final JobTpl GAME = job("Lập trình viên Game Unity", 47, 17, IT, "Unity|C#|Game Design|Git|Shader",
            "Phát triển gameplay và tính năng cho các tựa game mobile",
            "Tối ưu hiệu năng, bộ nhớ trên nhiều dòng thiết bị",
            "Phối hợp với game designer và artist hoàn thiện sản phẩm",
            "Sửa lỗi và cập nhật nội dung sau phát hành");
    static final JobTpl EMBEDDED = job("Kỹ sư Phần mềm Nhúng", 43, 22, IT, "C/C++|RTOS|Vi điều khiển|IoT|Linux Embedded",
            "Phát triển firmware cho các thiết bị IoT",
            "Viết driver giao tiếp cảm biến và module ngoại vi",
            "Kiểm thử, debug phần cứng kết hợp phần mềm",
            "Viết tài liệu kỹ thuật cho sản phẩm");
    static final JobTpl NETWORK = job("Kỹ sư Mạng Viễn thông", 89, 46, IT, "Cisco|CCNA|Mạng LAN/WAN|Cáp quang|Linux",
            "Vận hành, bảo trì hệ thống mạng lõi và mạng truy nhập",
            "Cấu hình thiết bị router, switch, firewall",
            "Xử lý sự cố mạng và tối ưu chất lượng dịch vụ",
            "Triển khai các dự án mở rộng hạ tầng");
    static final JobTpl SUPPORT = job("Kỹ sư Hỗ trợ kỹ thuật (Technical Support)", 88, 46, IT, "Windows Server|Mạng máy tính|Helpdesk|Giao tiếp",
            "Tiếp nhận và xử lý yêu cầu hỗ trợ kỹ thuật từ khách hàng",
            "Hướng dẫn cài đặt, cấu hình dịch vụ",
            "Ghi nhận lỗi và phối hợp với bộ phận kỹ thuật xử lý",
            "Xây dựng tài liệu hướng dẫn và câu hỏi thường gặp");

    static final JobTpl ECOM_OPS = job("Chuyên viên Vận hành Sàn Thương mại điện tử", 24, 44, SALES, "Shopee|Lazada|TikTok Shop|Excel|Quản lý đơn hàng",
            "Quản lý gian hàng, sản phẩm và chương trình khuyến mãi trên các sàn",
            "Theo dõi đơn hàng, tồn kho và phối hợp với kho vận",
            "Phân tích số liệu bán hàng, đề xuất giải pháp tăng doanh thu",
            "Làm việc với đối tác sàn để tham gia các chiến dịch lớn");
    static final JobTpl ECOM_SALES = job("Nhân viên Kinh doanh Thương mại điện tử", 14, 44, SALES, "Tư vấn bán hàng|Đàm phán|CRM|Excel",
            "Tìm kiếm và phát triển nhà bán hàng mới lên nền tảng",
            "Tư vấn giải pháp bán hàng online cho đối tác",
            "Chăm sóc, duy trì mối quan hệ với khách hàng hiện có",
            "Đạt chỉ tiêu doanh số theo tháng, quý");
    static final JobTpl CONTENT = job("Content Marketing Executive", 17, 29, MARKETING, "Copywriting|SEO|Facebook|TikTok|Canva",
            "Lên ý tưởng và sản xuất nội dung cho website, mạng xã hội",
            "Viết bài chuẩn SEO, kịch bản video ngắn",
            "Theo dõi hiệu quả nội dung và tối ưu theo số liệu",
            "Phối hợp với designer triển khai các chiến dịch truyền thông");
    static final JobTpl CS = job("Nhân viên Chăm sóc khách hàng", 23, 44, SALES, "Giao tiếp|Xử lý tình huống|CRM|Tin học văn phòng",
            "Tiếp nhận và giải đáp thắc mắc của khách hàng qua hotline, chat",
            "Xử lý khiếu nại, đổi trả theo quy trình",
            "Ghi nhận phản hồi để cải thiện chất lượng dịch vụ",
            "Phối hợp các bộ phận liên quan để hỗ trợ khách hàng");

    static final JobTpl XNK = job("Nhân viên Xuất nhập khẩu", 90, 48, LOGISTICS, "Thủ tục hải quan|Incoterms|Chứng từ XNK|Tiếng Anh|ECUS",
            "Chuẩn bị bộ chứng từ xuất nhập khẩu theo từng lô hàng",
            "Khai báo hải quan và làm việc với các cơ quan chức năng",
            "Theo dõi lịch tàu, booking và tiến độ giao hàng",
            "Liên hệ với đối tác nước ngoài, hãng tàu, forwarder");
    static final JobTpl DISPATCH = job("Nhân viên Điều phối vận tải", 91, 27, LOGISTICS, "Điều phối|Excel|TMS|Giao tiếp",
            "Lập kế hoạch và điều phối xe giao hàng hằng ngày",
            "Theo dõi hành trình, xử lý phát sinh trong quá trình vận chuyển",
            "Tối ưu tuyến đường và chi phí vận tải",
            "Báo cáo hiệu suất giao hàng định kỳ");
    static final JobTpl WAREHOUSE = job("Nhân viên Kho vận", 93, 25, LOGISTICS, "WMS|Kiểm kê|Excel|5S",
            "Nhập, xuất hàng hóa và cập nhật dữ liệu trên hệ thống",
            "Sắp xếp kho khoa học, đảm bảo an toàn hàng hóa",
            "Kiểm kê định kỳ và đối chiếu tồn kho",
            "Phối hợp với bộ phận vận tải trong việc giao nhận");
    static final JobTpl PURCHASE = job("Chuyên viên Thu mua", 94, 27, LOGISTICS, "Đàm phán|Quản lý nhà cung cấp|ERP|Excel",
            "Tìm kiếm, đánh giá và lựa chọn nhà cung cấp",
            "Đàm phán giá, điều khoản và lập đơn đặt hàng",
            "Theo dõi tiến độ giao hàng và chất lượng đầu vào",
            "Tối ưu chi phí mua hàng cho doanh nghiệp");
    static final JobTpl SALES_LOG = job("Nhân viên Kinh doanh Logistics", 1, 27, SALES, "Tìm kiếm khách hàng|Báo giá cước|Tiếng Anh|Đàm phán",
            "Tìm kiếm khách hàng có nhu cầu vận chuyển nội địa và quốc tế",
            "Báo giá cước, tư vấn giải pháp logistics phù hợp",
            "Theo dõi lô hàng và chăm sóc khách hàng sau bán",
            "Phối hợp với bộ phận chứng từ, điều phối");

    static final JobTpl RM = job("Chuyên viên Quan hệ khách hàng cá nhân", 31, 33, FINANCE, "Tư vấn tài chính|Bán chéo sản phẩm|Đàm phán|CRM",
            "Tìm kiếm, phát triển khách hàng cá nhân sử dụng sản phẩm ngân hàng",
            "Tư vấn sản phẩm cho vay, thẻ, tiền gửi phù hợp nhu cầu",
            "Thẩm định sơ bộ hồ sơ vay và theo dõi khoản vay",
            "Chăm sóc và duy trì danh mục khách hàng");
    static final JobTpl TELLER = job("Giao dịch viên Ngân hàng", 31, 33, FINANCE, "Nghiệp vụ ngân hàng|Giao tiếp|Tin học văn phòng|Cẩn thận",
            "Thực hiện các giao dịch nộp, rút, chuyển tiền cho khách hàng",
            "Mở tài khoản, phát hành thẻ và dịch vụ ngân hàng điện tử",
            "Tư vấn, giới thiệu sản phẩm dịch vụ của ngân hàng",
            "Quản lý quỹ tiền mặt và chứng từ cuối ngày");
    static final JobTpl CREDIT = job("Chuyên viên Thẩm định tín dụng", 33, 33, FINANCE, "Phân tích tài chính|Thẩm định|Excel|Quản trị rủi ro",
            "Thẩm định hồ sơ vay của khách hàng doanh nghiệp, cá nhân",
            "Phân tích báo cáo tài chính, đánh giá khả năng trả nợ",
            "Đề xuất phương án cấp tín dụng và tài sản bảo đảm",
            "Theo dõi, giám sát khoản vay sau giải ngân");
    static final JobTpl FIN_ANALYST = job("Chuyên viên Phân tích tài chính", 30, 40, FINANCE, "Mô hình tài chính|Excel|Power BI|CFA|Báo cáo tài chính",
            "Phân tích kết quả kinh doanh và lập báo cáo quản trị",
            "Xây dựng ngân sách, dự báo dòng tiền",
            "Đánh giá hiệu quả các dự án đầu tư",
            "Hỗ trợ ban giám đốc ra quyết định tài chính");
    static final JobTpl BROKER = job("Chuyên viên Môi giới chứng khoán", 32, 9, FINANCE, "Phân tích cổ phiếu|Tư vấn đầu tư|Chứng chỉ hành nghề|Giao tiếp",
            "Tư vấn đầu tư chứng khoán cho khách hàng cá nhân",
            "Phân tích thị trường, cổ phiếu và đưa ra khuyến nghị",
            "Mở tài khoản và hỗ trợ khách hàng giao dịch",
            "Phát triển mạng lưới khách hàng mới");
    static final JobTpl INSURANCE_ADVISOR = job("Chuyên viên Tư vấn bảo hiểm", 35, 4, SALES, "Tư vấn|Đàm phán|Chăm sóc khách hàng|Thuyết trình",
            "Tư vấn sản phẩm bảo hiểm nhân thọ, sức khỏe cho khách hàng",
            "Lập kế hoạch tài chính phù hợp với nhu cầu từng khách hàng",
            "Hỗ trợ khách hàng thủ tục hợp đồng, bồi thường",
            "Tham gia các sự kiện, hội thảo giới thiệu sản phẩm");
    static final JobTpl CLAIM = job("Chuyên viên Bồi thường bảo hiểm", 35, 4, FINANCE, "Giám định|Nghiệp vụ bảo hiểm|Excel|Giao tiếp",
            "Tiếp nhận hồ sơ yêu cầu bồi thường của khách hàng",
            "Giám định, đánh giá tổn thất và đề xuất phương án",
            "Phối hợp với gara, bệnh viện, đối tác liên quan",
            "Theo dõi và báo cáo tình hình bồi thường");
    static final JobTpl AUDITOR = job("Kiểm toán viên", 54, 26, FINANCE, "VAS/IFRS|Kiểm toán BCTC|Excel|ACCA",
            "Tham gia kiểm toán báo cáo tài chính cho khách hàng",
            "Kiểm tra chứng từ, đối chiếu số liệu và hồ sơ kế toán",
            "Lập giấy tờ làm việc và báo cáo kiểm toán",
            "Tư vấn cải thiện hệ thống kiểm soát nội bộ");
    static final JobTpl TAX = job("Kế toán Thuế", 55, 43, FINANCE, "Luật thuế|MISA|HTKK|Excel",
            "Lập tờ khai thuế GTGT, TNCN, TNDN định kỳ",
            "Quyết toán thuế năm và làm việc với cơ quan thuế",
            "Kiểm tra hóa đơn, chứng từ đầu vào và đầu ra",
            "Cập nhật quy định thuế mới và tư vấn nội bộ");
    static final JobTpl CONSULT = job("Chuyên viên Tư vấn Doanh nghiệp", 96, 99, FINANCE, "Phân tích|Tư duy chiến lược|PowerPoint|Tiếng Anh",
            "Khảo sát, đánh giá hiện trạng hoạt động của doanh nghiệp khách hàng",
            "Đề xuất giải pháp cải tiến quy trình, mô hình quản trị",
            "Chuẩn bị báo cáo và trình bày với ban lãnh đạo khách hàng",
            "Theo dõi triển khai và đo lường hiệu quả");

    static final JobTpl DIGITAL = job("Digital Marketing Executive", 17, 29, MARKETING, "Facebook Ads|Google Ads|SEO|Google Analytics|Content",
            "Lập kế hoạch và triển khai quảng cáo trên Facebook, Google, TikTok",
            "Tối ưu ngân sách quảng cáo theo chỉ số CPA, ROAS",
            "Phân tích dữ liệu chiến dịch và đề xuất cải tiến",
            "Phối hợp với team content, design để sản xuất ấn phẩm");
    static final JobTpl SEO = job("Chuyên viên SEO", 17, 29, MARKETING, "SEO Onpage|SEO Offpage|Google Search Console|Ahrefs|WordPress",
            "Nghiên cứu từ khóa và xây dựng chiến lược SEO tổng thể",
            "Tối ưu onpage, cấu trúc website và tốc độ tải trang",
            "Xây dựng hệ thống backlink chất lượng",
            "Theo dõi thứ hạng và báo cáo hiệu quả hằng tháng");
    static final JobTpl GRAPHIC = job("Graphic Designer", 104, 31, DESIGN, "Photoshop|Illustrator|Figma|Canva|Branding",
            "Thiết kế ấn phẩm truyền thông online và offline",
            "Xây dựng bộ nhận diện cho các chiến dịch",
            "Phối hợp với team marketing lên concept sáng tạo",
            "Đảm bảo tính nhất quán của thương hiệu trên mọi kênh");
    static final JobTpl PR = job("PR Executive", 19, 38, MARKETING, "Viết thông cáo báo chí|Quan hệ truyền thông|Tổ chức sự kiện|Tiếng Anh",
            "Xây dựng và duy trì quan hệ với báo chí, KOLs",
            "Viết thông cáo báo chí, bài PR cho doanh nghiệp",
            "Lên kế hoạch và tổ chức sự kiện truyền thông",
            "Theo dõi, xử lý khủng hoảng truyền thông");
    static final JobTpl ACCOUNT = job("Account Executive", 13, 29, SALES, "Quản lý khách hàng|Lập kế hoạch truyền thông|Thuyết trình|Tiếng Anh",
            "Là đầu mối làm việc với khách hàng của agency",
            "Tiếp nhận brief, phối hợp nội bộ triển khai chiến dịch",
            "Quản lý tiến độ, ngân sách và báo cáo kết quả",
            "Tìm kiếm cơ hội phát triển thêm dịch vụ cho khách hàng");
    static final JobTpl VIDEO = job("Video Editor", 82, 31, DESIGN, "Premiere Pro|After Effects|CapCut|Quay dựng",
            "Quay và dựng video quảng cáo, video mạng xã hội",
            "Lên ý tưởng kịch bản video ngắn bắt trend",
            "Xử lý hậu kỳ: màu sắc, âm thanh, hiệu ứng",
            "Quản lý kho tư liệu hình ảnh, video");
    static final JobTpl TRADE_MKT = job("Chuyên viên Trade Marketing", 17, 2, MARKETING, "Trade Marketing|POSM|Phân tích thị trường|Excel",
            "Triển khai chương trình khuyến mãi tại điểm bán",
            "Quản lý trưng bày, POSM và hoạt động kích hoạt thương hiệu",
            "Phân tích hiệu quả chương trình và đối thủ cạnh tranh",
            "Phối hợp với đội ngũ bán hàng các kênh");

    static final JobTpl TEACHER = job("Giáo viên Tiếng Anh", 65, 18, EDUCATION, "IELTS 7.0+|TESOL|Kỹ năng sư phạm|Thuyết trình",
            "Giảng dạy tiếng Anh giao tiếp, IELTS cho học viên",
            "Soạn giáo án, tài liệu và bài kiểm tra",
            "Theo dõi, đánh giá tiến bộ của học viên",
            "Tham gia các hoạt động ngoại khóa của trung tâm");
    static final JobTpl ENROLL = job("Chuyên viên Tư vấn tuyển sinh", 3, 18, SALES, "Tư vấn|Giao tiếp|Telesales|CRM",
            "Tư vấn khóa học phù hợp cho học viên và phụ huynh",
            "Chăm sóc data khách hàng, chốt đăng ký học",
            "Tham gia sự kiện, hội thảo tuyển sinh",
            "Đạt chỉ tiêu tuyển sinh theo tháng");
    static final JobTpl TA = job("Trợ giảng", 69, 18, EDUCATION, "Tiếng Anh|Kỹ năng sư phạm|Tin học văn phòng|Kiên nhẫn",
            "Hỗ trợ giáo viên chính trong các buổi học",
            "Chấm bài, nhận xét và hỗ trợ học viên ngoài giờ",
            "Chuẩn bị tài liệu, thiết bị lớp học",
            "Liên lạc với phụ huynh về tình hình học tập");
    static final JobTpl CLASS_MGR = job("Chuyên viên Quản lý lớp học", 70, 18, EDUCATION, "Quản lý lớp học|Giao tiếp|Excel|Chăm sóc khách hàng",
            "Quản lý lịch học, điểm danh và tình hình học tập",
            "Chăm sóc học viên trong suốt khóa học",
            "Phối hợp với giáo viên xử lý các vấn đề phát sinh",
            "Tư vấn học viên tái tục khóa học");

    static final JobTpl CIVIL = job("Kỹ sư Xây dựng dân dụng", 48, 47, ENGINEERING, "AutoCAD|Revit|Dự toán|Giám sát thi công|MS Project",
            "Giám sát thi công đảm bảo tiến độ, chất lượng và an toàn",
            "Bóc tách khối lượng, lập hồ sơ nghiệm thu",
            "Phối hợp với tư vấn thiết kế, nhà thầu phụ",
            "Lập báo cáo tiến độ công trình hằng tuần");
    static final JobTpl ARCHITECT = job("Kiến trúc sư", 49, 41, DESIGN, "AutoCAD|SketchUp|Revit|3ds Max|Lumion",
            "Thiết kế kiến trúc công trình nhà ở, văn phòng, thương mại",
            "Triển khai hồ sơ thiết kế cơ sở và thiết kế kỹ thuật",
            "Làm việc với chủ đầu tư để hoàn thiện phương án",
            "Phối hợp với các bộ môn kết cấu, MEP");
    static final JobTpl QS = job("Kỹ sư Dự toán (QS)", 48, 47, ENGINEERING, "Dự toán|Phần mềm G8|AutoCAD|Excel",
            "Bóc tách khối lượng và lập dự toán công trình",
            "Lập hồ sơ thanh quyết toán với chủ đầu tư, nhà thầu",
            "Kiểm soát chi phí trong quá trình thi công",
            "Tham gia lập hồ sơ dự thầu");
    static final JobTpl RE_SALES = job("Chuyên viên Kinh doanh Bất động sản", 2, 5, SALES, "Tư vấn|Đàm phán|Marketing online|Chăm sóc khách hàng",
            "Tư vấn các dự án căn hộ, đất nền cho khách hàng",
            "Tìm kiếm khách hàng qua các kênh online và offline",
            "Dẫn khách tham quan dự án, hỗ trợ thủ tục giao dịch",
            "Chăm sóc khách hàng sau bán hàng");
    static final JobTpl BUILDING = job("Nhân viên Quản lý tòa nhà", 51, 5, ENGINEERING, "Vận hành tòa nhà|Giao tiếp|Excel|Xử lý tình huống",
            "Quản lý vận hành hệ thống kỹ thuật của tòa nhà",
            "Tiếp nhận và xử lý yêu cầu của cư dân, khách thuê",
            "Giám sát các nhà thầu vệ sinh, an ninh, bảo trì",
            "Lập báo cáo vận hành định kỳ");

    static final JobTpl MECH = job("Kỹ sư Cơ khí", 57, 10, ENGINEERING, "SolidWorks|AutoCAD|GD&T|Gia công CNC",
            "Thiết kế, cải tiến khuôn gá và thiết bị sản xuất",
            "Lập bản vẽ kỹ thuật và quy trình gia công",
            "Hỗ trợ xử lý sự cố kỹ thuật trên dây chuyền",
            "Tham gia các dự án cải tiến năng suất");
    static final JobTpl QC = job("Nhân viên Quản lý chất lượng (QC)", 62, 39, ENGINEERING, "ISO 9001|5S|Kaizen|SPC",
            "Kiểm tra chất lượng nguyên vật liệu, bán thành phẩm và thành phẩm",
            "Lập báo cáo chất lượng, phân tích nguyên nhân lỗi",
            "Đề xuất biện pháp khắc phục và phòng ngừa",
            "Duy trì hệ thống quản lý chất lượng theo ISO");
    static final JobTpl SHIFT = job("Trưởng ca Sản xuất", 63, 39, ENGINEERING, "Quản lý sản xuất|Lean|5S|Quản lý nhân sự",
            "Điều hành sản xuất trong ca theo kế hoạch",
            "Phân công công việc và quản lý công nhân trong ca",
            "Kiểm soát năng suất, chất lượng và an toàn lao động",
            "Báo cáo kết quả sản xuất cuối ca");
    static final JobTpl MAINT = job("Kỹ thuật viên Bảo trì", 64, 10, ENGINEERING, "Điện công nghiệp|Cơ khí|Bảo trì dự phòng|Đọc bản vẽ",
            "Bảo trì, bảo dưỡng máy móc thiết bị theo kế hoạch",
            "Sửa chữa sự cố máy móc trong quá trình sản xuất",
            "Quản lý vật tư, phụ tùng thay thế",
            "Ghi chép nhật ký bảo trì");
    static final JobTpl PLC = job("Kỹ sư Tự động hóa (PLC)", 83, 10, ENGINEERING, "PLC Siemens|SCADA|HMI|Biến tần|AutoCAD Electrical",
            "Lập trình PLC, HMI cho các dây chuyền tự động",
            "Lắp đặt, chạy thử và nghiệm thu hệ thống",
            "Xử lý sự cố hệ thống điều khiển",
            "Nghiên cứu giải pháp tự động hóa nâng cao năng suất");

    static final JobTpl RECEPTION = job("Lễ tân Khách sạn", 112, 34, HOSPITALITY, "Tiếng Anh giao tiếp|Opera PMS|Chăm sóc khách hàng|Xử lý tình huống",
            "Đón tiếp, làm thủ tục nhận và trả phòng cho khách",
            "Giải đáp thông tin, hỗ trợ đặt dịch vụ cho khách",
            "Tiếp nhận và xử lý phản hồi của khách lưu trú",
            "Phối hợp với buồng phòng, nhà hàng phục vụ khách");
    static final JobTpl CHEF = job("Bếp trưởng", 111, 34, HOSPITALITY, "Ẩm thực Á - Âu|Quản lý bếp|Food cost|An toàn thực phẩm",
            "Xây dựng thực đơn và công thức món ăn",
            "Quản lý đội ngũ bếp và phân ca làm việc",
            "Kiểm soát chi phí nguyên liệu và chất lượng món ăn",
            "Đảm bảo vệ sinh an toàn thực phẩm");
    static final JobTpl WAITER = job("Nhân viên Phục vụ Nhà hàng", 111, 34, HOSPITALITY, "Phục vụ|Giao tiếp|Tiếng Anh cơ bản|Làm việc nhóm",
            "Đón khách, giới thiệu thực đơn và ghi order",
            "Phục vụ món ăn, đồ uống theo tiêu chuẩn nhà hàng",
            "Dọn dẹp, set up bàn trước và sau ca",
            "Hỗ trợ thanh toán và tiễn khách");
    static final JobTpl GUIDE = job("Hướng dẫn viên Du lịch", 113, 14, HOSPITALITY, "Thẻ hướng dẫn viên|Tiếng Anh|Thuyết minh|Xử lý tình huống",
            "Dẫn đoàn tham quan theo chương trình tour",
            "Thuyết minh về văn hóa, lịch sử điểm đến",
            "Chăm sóc khách và xử lý phát sinh trong tour",
            "Phối hợp với nhà hàng, khách sạn, nhà xe");
    static final JobTpl TOUR_OPS = job("Chuyên viên Điều hành Tour", 113, 14, HOSPITALITY, "Điều hành tour|Booking|Excel|Đàm phán",
            "Đặt dịch vụ khách sạn, vé máy bay, nhà hàng cho đoàn",
            "Theo dõi, điều hành tour trong suốt hành trình",
            "Làm việc với nhà cung cấp dịch vụ du lịch",
            "Quyết toán chi phí sau tour");

    static final JobTpl MED_REP = job("Trình dược viên", 10, 49, HEALTH, "Kiến thức dược|Tư vấn|Đàm phán|Chăm sóc khách hàng",
            "Giới thiệu sản phẩm dược phẩm đến bệnh viện, phòng khám, nhà thuốc",
            "Phát triển và chăm sóc khách hàng trong khu vực phụ trách",
            "Theo dõi đơn hàng và công nợ",
            "Cập nhật thông tin thị trường, đối thủ");
    static final JobTpl PHARMACIST = job("Dược sĩ Nhà thuốc", 102, 49, HEALTH, "Chứng chỉ hành nghề dược|Tư vấn thuốc|GPP|Phần mềm nhà thuốc",
            "Tư vấn, bán thuốc theo đơn và không theo đơn",
            "Quản lý xuất nhập tồn thuốc tại nhà thuốc",
            "Đảm bảo nhà thuốc đạt tiêu chuẩn GPP",
            "Chăm sóc khách hàng thân thiết");
    static final JobTpl NURSE = job("Điều dưỡng", 99, 49, HEALTH, "Chứng chỉ hành nghề|Chăm sóc bệnh nhân|Kỹ năng y tế|Tận tâm",
            "Chăm sóc, theo dõi tình trạng bệnh nhân",
            "Thực hiện y lệnh của bác sĩ",
            "Hướng dẫn bệnh nhân và người nhà về chế độ điều trị",
            "Quản lý hồ sơ bệnh án theo quy định");
    static final JobTpl LAB = job("Kỹ thuật viên Xét nghiệm", 100, 49, HEALTH, "Xét nghiệm huyết học|Sinh hóa|Vận hành máy xét nghiệm|ISO 15189",
            "Lấy mẫu và thực hiện các xét nghiệm theo chỉ định",
            "Vận hành, bảo quản trang thiết bị xét nghiệm",
            "Trả kết quả chính xác, đúng thời gian",
            "Tuân thủ quy trình kiểm soát chất lượng");

    static final JobTpl TELCO_SALES = job("Nhân viên Kinh doanh Dịch vụ Viễn thông", 16, 46, SALES, "Tư vấn bán hàng|Internet cáp quang|Đàm phán|CRM",
            "Tư vấn dịch vụ internet, truyền hình, di động cho khách hàng",
            "Phát triển khách hàng doanh nghiệp tại khu vực",
            "Hỗ trợ thủ tục ký hợp đồng và lắp đặt",
            "Chăm sóc khách hàng, gia hạn dịch vụ");

    static final JobTpl STORE_MGR = job("Cửa hàng trưởng", 72, 2, SALES, "Quản lý cửa hàng|Quản lý nhân sự|Bán hàng|Excel",
            "Quản lý toàn bộ hoạt động kinh doanh của cửa hàng",
            "Đào tạo, phân ca và đánh giá nhân viên",
            "Kiểm soát hàng hóa, tồn kho và doanh thu",
            "Đảm bảo tiêu chuẩn trưng bày và dịch vụ khách hàng");
    static final JobTpl SALESPERSON = job("Nhân viên Bán hàng", 72, 2, SALES, "Tư vấn bán hàng|Giao tiếp|Chăm sóc khách hàng|Làm việc ca",
            "Tư vấn sản phẩm và hỗ trợ khách hàng mua sắm",
            "Sắp xếp, trưng bày hàng hóa tại cửa hàng",
            "Thanh toán, đóng gói và giao hàng cho khách",
            "Kiểm đếm hàng hóa cuối ca");
    static final JobTpl SUPERVISOR = job("Giám sát Bán hàng (Sales Supervisor)", 15, 2, SALES, "Quản lý đội nhóm|Phân phối|Đàm phán|Excel",
            "Quản lý đội ngũ nhân viên bán hàng khu vực",
            "Phát triển hệ thống điểm bán, nhà phân phối",
            "Theo dõi doanh số, độ phủ và tồn kho tại điểm bán",
            "Huấn luyện, đánh giá năng lực nhân viên");

    static final JobTpl ELECTRICAL = job("Kỹ sư Điện", 83, 32, ENGINEERING, "AutoCAD Electrical|ETAP|Hệ thống điện|Tủ điện",
            "Thiết kế, giám sát thi công hệ thống điện",
            "Vận hành, bảo dưỡng trạm biến áp và tủ điện",
            "Kiểm tra, nghiệm thu thiết bị điện",
            "Đề xuất giải pháp tiết kiệm năng lượng");
    static final JobTpl SOLAR = job("Kỹ sư Năng lượng tái tạo", 114, 32, ENGINEERING, "Điện mặt trời|PVsyst|AutoCAD|Quản lý dự án",
            "Khảo sát, thiết kế hệ thống điện mặt trời áp mái",
            "Giám sát lắp đặt và chạy thử hệ thống",
            "Theo dõi hiệu suất vận hành các dự án",
            "Hỗ trợ đội kinh doanh tư vấn kỹ thuật");
    static final JobTpl HSE = job("Chuyên viên An toàn lao động (HSE)", 115, 32, ENGINEERING, "ISO 45001|Đánh giá rủi ro|Huấn luyện an toàn|PCCC",
            "Xây dựng và giám sát thực hiện quy trình an toàn lao động",
            "Huấn luyện an toàn cho nhân viên, nhà thầu",
            "Điều tra sự cố và đề xuất biện pháp phòng ngừa",
            "Làm việc với cơ quan chức năng về môi trường, PCCC");

    static final JobTpl FASHION_DESIGNER = job("Nhà thiết kế Thời trang", 107, 30, DESIGN, "Thiết kế rập|Illustrator|Xu hướng thời trang|Chất liệu",
            "Nghiên cứu xu hướng và lên ý tưởng bộ sưu tập theo mùa",
            "Phác thảo mẫu, lựa chọn chất liệu và phụ liệu",
            "Làm việc với xưởng may để hoàn thiện mẫu",
            "Tham gia chụp lookbook và ra mắt sản phẩm");
    static final JobTpl MERCHANDISER = job("Nhân viên Merchandiser", 59, 30, LOGISTICS, "Quản lý đơn hàng|Tiếng Anh|Excel|Kiến thức may mặc",
            "Tiếp nhận đơn hàng và làm việc với khách hàng nước ngoài",
            "Theo dõi tiến độ sản xuất, nguyên phụ liệu",
            "Kiểm soát chất lượng mẫu và đơn hàng",
            "Phối hợp với bộ phận xuất nhập khẩu giao hàng");

    static final JobTpl RECRUITER = job("Chuyên viên Tuyển dụng", 27, 35, HR, "Tuyển dụng|Phỏng vấn|Employer Branding|LinkedIn",
            "Tiếp nhận nhu cầu tuyển dụng từ các phòng ban",
            "Đăng tin, tìm kiếm và sàng lọc hồ sơ ứng viên",
            "Tổ chức phỏng vấn và đánh giá ứng viên",
            "Triển khai hoạt động xây dựng thương hiệu tuyển dụng");
    static final JobTpl CB = job("Chuyên viên C&B (Lương - Phúc lợi)", 27, 35, HR, "Tính lương|BHXH|Luật lao động|Excel",
            "Tính lương, thưởng và các khoản phụ cấp hằng tháng",
            "Thực hiện thủ tục BHXH, BHYT, thuế TNCN",
            "Xây dựng và cập nhật chính sách phúc lợi",
            "Quản lý hồ sơ, hợp đồng lao động");
    static final JobTpl HEADHUNTER = job("Headhunter (Chuyên viên Săn đầu người)", 27, 35, HR, "Headhunt|LinkedIn|Đàm phán|Tiếng Anh",
            "Tìm kiếm ứng viên cấp trung và cao cho khách hàng",
            "Phỏng vấn, đánh giá và giới thiệu ứng viên phù hợp",
            "Đàm phán offer giữa ứng viên và khách hàng",
            "Phát triển mạng lưới ứng viên và khách hàng mới");

    static final JobTpl ACCOUNTANT = job("Kế toán Tổng hợp", 53, 24, FINANCE, "MISA|Excel|Báo cáo tài chính|Thuế",
            "Hạch toán các nghiệp vụ kinh tế phát sinh",
            "Lập báo cáo tài chính, báo cáo quản trị định kỳ",
            "Kiểm soát công nợ, chi phí và dòng tiền",
            "Làm việc với kiểm toán và cơ quan thuế");
    static final JobTpl HR_ADMIN = job("Nhân viên Hành chính - Nhân sự", 28, 35, HR, "Hành chính văn phòng|Luật lao động|Tin học văn phòng|Giao tiếp",
            "Quản lý văn phòng phẩm, tài sản và cơ sở vật chất",
            "Theo dõi chấm công, hồ sơ nhân sự",
            "Hỗ trợ tổ chức sự kiện nội bộ",
            "Soạn thảo công văn, quyết định, hợp đồng");
    static final JobTpl MARKETER = job("Chuyên viên Marketing", 17, 29, MARKETING, "Lập kế hoạch marketing|Digital Marketing|Phân tích thị trường|Content",
            "Xây dựng kế hoạch marketing theo quý, năm",
            "Triển khai chiến dịch trên các kênh online và offline",
            "Nghiên cứu thị trường, khách hàng và đối thủ",
            "Đo lường hiệu quả và tối ưu ngân sách");
    static final JobTpl SALES_EXEC = job("Nhân viên Kinh doanh", 15, 99, SALES, "Tư vấn bán hàng|Đàm phán|Chăm sóc khách hàng|CRM",
            "Tìm kiếm và phát triển khách hàng mới",
            "Tư vấn sản phẩm, dịch vụ và chốt hợp đồng",
            "Chăm sóc khách hàng hiện tại, mở rộng doanh số",
            "Báo cáo kết quả kinh doanh định kỳ");
    static final JobTpl SALES_ADMIN = job("Nhân viên Sales Admin", 4, 99, SALES, "Excel|ERP|Quản lý đơn hàng|Cẩn thận",
            "Xử lý đơn hàng và theo dõi tình trạng giao hàng",
            "Quản lý hợp đồng, báo giá và công nợ khách hàng",
            "Tổng hợp số liệu, lập báo cáo bán hàng",
            "Hỗ trợ đội kinh doanh các thủ tục hành chính");
    static final JobTpl LEGAL = job("Chuyên viên Pháp chế", 29, 28, HR, "Luật doanh nghiệp|Soạn thảo hợp đồng|Tuân thủ|Tiếng Anh",
            "Soạn thảo, rà soát hợp đồng và văn bản pháp lý",
            "Tư vấn pháp lý cho các phòng ban",
            "Cập nhật quy định pháp luật liên quan đến hoạt động công ty",
            "Đại diện làm việc với cơ quan nhà nước khi cần");

    /** Vi tri chung, cong ty nganh nao cung co the tuyen. */
    static final List<JobTpl> GENERIC_JOBS = List.of(ACCOUNTANT, RECRUITER, HR_ADMIN, MARKETER, SALES_EXEC, SALES_ADMIN, LEGAL, CS);

    // -------------------------------------------------------------- industries

    static final List<Industry> INDUSTRIES = List.of(
            new Industry("IT", "Công nghệ thông tin", 30, fields(18, 16, 17),
                    List.of("Công ty Cổ phần Công nghệ %s", "%s Software", "%s Technology", "Công ty TNHH Giải pháp Phần mềm %s", "%s Digital Lab"),
                    "phát triển phần mềm, chuyển đổi số và cung cấp giải pháp công nghệ cho khách hàng trong và ngoài nước",
                    List.of(JAVA, REACT, FULLSTACK, QA, DEVOPS, DATA, AI, MOBILE, BA, SECURITY, PM, UIUX, GAME, EMBEDDED)),
            new Industry("ECOM", "Thương mại điện tử", 7, fields(33, 16, 34),
                    List.of("%s Commerce", "Công ty Cổ phần Thương mại điện tử %s", "%s Mall"),
                    "vận hành nền tảng mua sắm trực tuyến và dịch vụ giao nhận cho hàng triệu khách hàng",
                    List.of(ECOM_OPS, ECOM_SALES, CONTENT, CS, DATA, JAVA, REACT, DIGITAL)),
            new Industry("LOGISTICS", "Logistics - Vận tải", 8, fields(20, 40),
                    List.of("Công ty TNHH Logistics %s", "%s Express", "%s Logistics"),
                    "cung cấp dịch vụ vận tải, kho bãi, giao nhận và thủ tục hải quan trọn gói",
                    List.of(XNK, DISPATCH, WAREHOUSE, PURCHASE, SALES_LOG, CS)),
            new Industry("FINANCE", "Ngân hàng - Tài chính", 8, fields(25, 30, 7),
                    List.of("Ngân hàng TMCP %s", "Công ty Tài chính %s", "Công ty Chứng khoán %s", "%s Capital"),
                    "cung cấp các sản phẩm tài chính, ngân hàng và đầu tư cho khách hàng cá nhân, doanh nghiệp",
                    List.of(RM, TELLER, CREDIT, FIN_ANALYST, BROKER, DATA)),
            new Industry("INSURANCE", "Bảo hiểm", 3, fields(4, 30),
                    List.of("Bảo hiểm %s", "Công ty Bảo hiểm Nhân thọ %s"),
                    "bảo hiểm nhân thọ, sức khỏe và tài sản, đồng hành bảo vệ tài chính cho hàng nghìn gia đình",
                    List.of(INSURANCE_ADVISOR, CLAIM, FIN_ANALYST, CS)),
            new Industry("MARKETING", "Marketing - Truyền thông", 7, fields(22, 2, 1),
                    List.of("%s Media", "%s Agency", "Công ty Truyền thông %s", "%s Creative"),
                    "tư vấn chiến lược thương hiệu, sản xuất nội dung sáng tạo và quảng cáo đa kênh",
                    List.of(DIGITAL, SEO, GRAPHIC, PR, ACCOUNT, VIDEO, CONTENT)),
            new Industry("EDUCATION", "Giáo dục - Đào tạo", 6, fields(14),
                    List.of("Hệ thống Anh ngữ %s", "%s Academy", "Học viện Đào tạo %s", "%s Edu"),
                    "đào tạo ngoại ngữ, kỹ năng và chương trình học tập hiện đại cho học sinh, sinh viên và người đi làm",
                    List.of(TEACHER, ENROLL, TA, CLASS_MGR, CONTENT)),
            new Industry("CONSTRUCTION", "Xây dựng - Bất động sản", 7, fields(39, 6, 31),
                    List.of("Công ty Cổ phần Xây dựng %s", "%s Land", "Tập đoàn Địa ốc %s", "%s Construction"),
                    "đầu tư, thiết kế và thi công các công trình dân dụng, khu đô thị và bất động sản thương mại",
                    List.of(CIVIL, ARCHITECT, QS, RE_SALES, BUILDING)),
            new Industry("MANUFACTURING", "Sản xuất", 8, fields(29, 8, 36, 12),
                    List.of("Công ty TNHH Sản xuất %s", "%s Manufacturing", "Công ty Cổ phần Cơ khí %s", "%s Industries"),
                    "sản xuất linh kiện, thiết bị công nghiệp với nhà máy đạt tiêu chuẩn ISO 9001",
                    List.of(MECH, QC, SHIFT, MAINT, PLC, PURCHASE, WAREHOUSE)),
            new Industry("HOSPITALITY", "Nhà hàng - Khách sạn - Du lịch", 5, fields(26, 10),
                    List.of("%s Hotel & Resort", "Chuỗi Nhà hàng %s", "%s Travel", "Công ty Du lịch %s"),
                    "kinh doanh khách sạn, nhà hàng và lữ hành với dịch vụ chuẩn quốc tế",
                    List.of(RECEPTION, CHEF, WAITER, GUIDE, TOUR_OPS)),
            new Industry("HEALTH", "Y tế - Dược phẩm", 4, fields(11),
                    List.of("Công ty Dược phẩm %s", "%s Pharma", "Phòng khám Đa khoa %s", "Hệ thống Nhà thuốc %s"),
                    "phân phối dược phẩm, thiết bị y tế và cung cấp dịch vụ chăm sóc sức khỏe",
                    List.of(MED_REP, PHARMACIST, NURSE, LAB)),
            new Industry("TELECOM", "Viễn thông", 3, fields(38, 17),
                    List.of("%s Telecom", "Công ty Viễn thông %s"),
                    "cung cấp hạ tầng mạng, internet cáp quang và giải pháp viễn thông cho doanh nghiệp",
                    List.of(NETWORK, SUPPORT, TELCO_SALES, DEVOPS)),
            new Industry("RETAIL", "Bán lẻ - Hàng tiêu dùng", 4, fields(3, 34),
                    List.of("%s Retail", "Chuỗi Siêu thị %s", "Công ty Hàng tiêu dùng %s"),
                    "phân phối và bán lẻ hàng tiêu dùng nhanh với mạng lưới cửa hàng trên toàn quốc",
                    List.of(STORE_MGR, SALESPERSON, SUPERVISOR, TRADE_MKT, WAREHOUSE)),
            new Industry("ENERGY", "Năng lượng", 2, fields(24, 23),
                    List.of("%s Energy", "Công ty Năng lượng Xanh %s"),
                    "đầu tư và vận hành các dự án điện mặt trời, điện gió và giải pháp năng lượng sạch",
                    List.of(ELECTRICAL, SOLAR, HSE)),
            new Industry("FASHION", "Thời trang", 2, fields(32),
                    List.of("%s Fashion", "Thời trang %s"),
                    "thiết kế, sản xuất và phân phối thời trang với hệ thống showroom tại các thành phố lớn",
                    List.of(FASHION_DESIGNER, MERCHANDISER, SALESPERSON, GRAPHIC)),
            new Industry("HR", "Nhân sự - Tuyển dụng", 2, fields(27, 37),
                    List.of("%s HR Solutions", "Công ty Tư vấn Nhân sự %s"),
                    "tư vấn tuyển dụng, headhunt và cung ứng nhân sự cho doanh nghiệp",
                    List.of(RECRUITER, HEADHUNTER, CB)),
            new Industry("AUDIT", "Kế toán - Kiểm toán", 2, fields(19, 37),
                    List.of("Công ty TNHH Kiểm toán %s", "%s Accounting"),
                    "kiểm toán, tư vấn thuế và dịch vụ kế toán cho doanh nghiệp",
                    List.of(AUDITOR, TAX, ACCOUNTANT)),
            new Industry("CONSULTING", "Tư vấn", 2, fields(37),
                    List.of("%s Consulting", "Công ty Tư vấn Quản lý %s"),
                    "tư vấn chiến lược, quản trị doanh nghiệp và chuyển đổi số",
                    List.of(CONSULT, BA, FIN_ANALYST))
    );

    /** Tat ca mau tin (khong trung) theo tung domain: dung de chon vi tri, ky nang cho ho so ung vien. */
    static final Map<String, List<JobTpl>> JOBS_BY_DOMAIN = new LinkedHashMap<>();

    static {
        List<JobTpl> all = new ArrayList<>();
        INDUSTRIES.forEach(i -> all.addAll(i.jobs()));
        all.addAll(GENERIC_JOBS);
        for (JobTpl t : all) {
            List<JobTpl> list = JOBS_BY_DOMAIN.computeIfAbsent(t.domain(), k -> new ArrayList<>());
            if (!list.contains(t)) list.add(t);
        }
    }

    // ------------------------------------------------------------- brand names

    /** Ten thuong hieu hu cau = am tiet dau + am tiet cuoi (vd: Lu + mira = Lumira). */
    static final List<String> BRAND_HEADS = List.of("Lu", "Ka", "Vi", "Te", "No", "Ze", "Mi", "Sa", "Ha", "Bi", "Qu", "Ri", "To", "Xa", "Pha", "Ki", "An", "Do", "Ge", "Ly");
    static final List<String> BRAND_TAILS = List.of("mira", "nova", "tek", "sys", "lab", "link", "sun", "bit", "hub", "data", "wave", "core", "net", "logic", "star", "gate");
    /** To hop trung ten thuong hieu co that -> bo qua de du lieu mau hoan toan hu cau. */
    static final java.util.Set<String> REAL_BRANDS = java.util.Set.of("Ansys", "Telink", "Qubit", "Ritek", "Ridata", "Lumira",
            "Tedata", "Tesys", "Mitek", "Genova", "Vinova", "Sanova", "Kinet", "Vinet", "Tenet", "Minet", "Halink", "Bitek",
            "Hanet", "Kalogic", "Nonet", "Tolink", "Lylink", "Anstar", "Tostar", "Kanova", "Donova", "Lunova");

    // --------------------------------------------------------------- constants

    static final List<String> COMPANY_SIZES = List.of("1-9", "10-24", "25-99", "100-499", "500-1000", "1000+", "3000+", "5000+", "10000+");
    static final int[] COMPANY_SIZE_WEIGHTS = {3, 7, 20, 30, 17, 12, 6, 3, 2};

    static final String[] SALARY_NAMES = {"", "Dưới 5 triệu", "5 - 10 triệu", "10 - 20 triệu", "20 - 30 triệu",
            "30 - 40 triệu", "40 - 50 triệu", "Trên 50 triệu", "Thỏa thuận"};

    static final String[] EXP_REQUIREMENTS = {"",
            "Có dưới 1 năm kinh nghiệm ở vị trí tương đương",
            "Có ít nhất 1 năm kinh nghiệm ở vị trí tương đương",
            "Có ít nhất 2 năm kinh nghiệm ở vị trí tương đương",
            "Có ít nhất 3 năm kinh nghiệm ở vị trí tương đương",
            "Có ít nhất 4 năm kinh nghiệm ở vị trí tương đương",
            "Có ít nhất 5 năm kinh nghiệm ở vị trí tương đương",
            "Có trên 5 năm kinh nghiệm, ưu tiên ứng viên từng quản lý đội nhóm",
            "Không yêu cầu kinh nghiệm, sẽ được đào tạo bài bản"};

    static final List<String> SOFT_REQUIREMENTS = List.of(
            "Kỹ năng giao tiếp và làm việc nhóm tốt",
            "Chủ động, có tinh thần trách nhiệm cao trong công việc",
            "Khả năng tự học, tư duy logic và giải quyết vấn đề",
            "Có thể đọc hiểu tài liệu tiếng Anh chuyên ngành",
            "Cẩn thận, tỉ mỉ và chịu được áp lực công việc",
            "Sử dụng thành thạo tin học văn phòng");

    static final List<String> BENEFITS = List.of(
            "Mức lương cạnh tranh, review lương 1 - 2 lần/năm",
            "Thưởng tháng 13 và thưởng theo hiệu quả công việc",
            "Đóng đầy đủ BHXH, BHYT, BHTN theo quy định của pháp luật",
            "Bảo hiểm sức khỏe cao cấp cho nhân viên",
            "12 ngày phép năm, nghỉ lễ Tết theo quy định",
            "Du lịch, team building hằng năm",
            "Được đào tạo chuyên môn và tham gia các khóa học nâng cao",
            "Môi trường làm việc trẻ trung, thân thiện, cởi mở",
            "Hỗ trợ ăn trưa, gửi xe và các khoản phụ cấp khác",
            "Làm việc hybrid, thời gian linh hoạt",
            "Khám sức khỏe định kỳ hằng năm",
            "Quà tặng sinh nhật, lễ Tết và các dịp đặc biệt");

    static final List<String> COMPANY_HIGHLIGHTS = List.of(
            "Môi trường làm việc trẻ trung, năng động và cởi mở",
            "Lương tháng 13, thưởng theo hiệu quả kinh doanh",
            "Đóng BHXH đầy đủ, bảo hiểm sức khỏe cao cấp cho nhân viên",
            "Du lịch, team building và các hoạt động gắn kết hằng năm",
            "Lộ trình thăng tiến rõ ràng, đánh giá năng lực 2 lần/năm",
            "Hỗ trợ đào tạo chuyên môn, ngoại ngữ và kỹ năng mềm",
            "Văn phòng hiện đại, trang bị đầy đủ thiết bị làm việc",
            "Chế độ làm việc linh hoạt, hybrid");

    static final List<String> CORE_VALUES = List.of("Tận tâm", "Sáng tạo", "Chính trực", "Hợp tác", "Chuyên nghiệp", "Đổi mới", "Trách nhiệm", "Khách hàng là trọng tâm");

    // ------------------------------------------------------------------ people

    static final List<String> FAMILY_NAMES = List.of("Nguyễn", "Trần", "Lê", "Phạm", "Hoàng", "Huỳnh", "Phan", "Vũ", "Võ", "Đặng", "Bùi", "Đỗ", "Hồ", "Ngô", "Dương", "Lý", "Đinh", "Trịnh", "Mai", "Cao");
    static final int[] FAMILY_WEIGHTS = {30, 12, 10, 8, 6, 4, 4, 4, 3, 3, 3, 3, 2, 2, 2, 1, 1, 1, 1, 1};
    static final List<String> MALE_MIDDLE = List.of("Văn", "Đức", "Minh", "Quang", "Hữu", "Thành", "Công", "Tuấn", "Hoàng", "Gia", "Anh", "Ngọc");
    static final List<String> FEMALE_MIDDLE = List.of("Thị", "Ngọc", "Thu", "Thanh", "Phương", "Mai", "Hồng", "Kim", "Thùy", "Bảo", "Khánh", "Minh");
    static final List<String> MALE_GIVEN = List.of("An", "Bình", "Cường", "Dũng", "Hải", "Hiếu", "Hùng", "Khánh", "Long", "Nam", "Phong", "Quân", "Sơn", "Thắng", "Trung", "Tùng", "Việt", "Vinh", "Đạt", "Huy", "Khoa", "Lâm", "Nghĩa", "Phúc", "Tài", "Thịnh", "Tuấn", "Đức");
    static final List<String> FEMALE_GIVEN = List.of("Anh", "Chi", "Dung", "Giang", "Hà", "Hạnh", "Hằng", "Hoa", "Hương", "Lan", "Linh", "Ly", "Mai", "Ngân", "Nhung", "Oanh", "Phương", "Quỳnh", "Thảo", "Trang", "Vy", "Yến", "My", "Ngọc", "Tâm", "Uyên");

    static final List<String> HR_TITLES = List.of("Chuyên viên Tuyển dụng", "Trưởng phòng Nhân sự", "HR Manager", "Talent Acquisition Specialist", "HR Business Partner", "Giám đốc Nhân sự");

    // -------------------------------------------------------------- addresses

    /** streets: moi phan tu dang "Ten duong|Quan/Huyen" de dia chi khop thuc te. */
    record CityInfo(String name, List<String> streets) {
    }

    static final CityInfo HA_NOI = new CityInfo("Hà Nội", List.of(
            "Duy Tân|Cầu Giấy", "Trần Duy Hưng|Cầu Giấy", "Xuân Thủy|Cầu Giấy", "Hoàng Quốc Việt|Cầu Giấy",
            "Nguyễn Văn Huyên|Cầu Giấy", "Láng Hạ|Đống Đa", "Nguyễn Chí Thanh|Đống Đa", "Thái Hà|Đống Đa",
            "Kim Mã|Ba Đình", "Liễu Giai|Ba Đình", "Lạc Long Quân|Tây Hồ", "Phạm Hùng|Nam Từ Liêm",
            "Tố Hữu|Nam Từ Liêm", "Lê Văn Lương|Thanh Xuân", "Nguyễn Trãi|Thanh Xuân", "Bà Triệu|Hai Bà Trưng",
            "Đại Cồ Việt|Hai Bà Trưng", "Tràng Thi|Hoàn Kiếm", "Nguyễn Văn Cừ|Long Biên", "Giải Phóng|Hoàng Mai",
            "Quang Trung|Hà Đông", "Phạm Văn Đồng|Bắc Từ Liêm"));
    static final CityInfo HO_CHI_MINH = new CityInfo("Hồ Chí Minh", List.of(
            "Nguyễn Huệ|Quận 1", "Lê Lợi|Quận 1", "Hai Bà Trưng|Quận 1", "Võ Văn Tần|Quận 3",
            "Nguyễn Thị Minh Khai|Quận 3", "Điện Biên Phủ|Bình Thạnh", "Ung Văn Khiêm|Bình Thạnh",
            "Phan Xích Long|Phú Nhuận", "Hoàng Văn Thụ|Tân Bình", "Cộng Hòa|Tân Bình", "Trường Chinh|Tân Phú",
            "Nguyễn Văn Linh|Quận 7", "Nguyễn Lương Bằng|Quận 7", "Lý Thường Kiệt|Quận 10", "3 Tháng 2|Quận 10",
            "Xa lộ Hà Nội|TP. Thủ Đức", "Quang Trung|Gò Vấp"));
    static final CityInfo DA_NANG = new CityInfo("Đà Nẵng", List.of(
            "Bạch Đằng|Hải Châu", "Lê Duẩn|Hải Châu", "2 Tháng 9|Hải Châu", "Nguyễn Văn Linh|Hải Châu",
            "Hàm Nghi|Thanh Khê", "Điện Biên Phủ|Thanh Khê", "Võ Nguyên Giáp|Sơn Trà", "Nguyễn Hữu Thọ|Cẩm Lệ",
            "Lê Văn Hiến|Ngũ Hành Sơn", "Nguyễn Lương Bằng|Liên Chiểu"));

    static final List<String> GENERIC_STREETS = List.of("Trần Phú", "Lê Lợi", "Nguyễn Trãi", "Hùng Vương", "Quang Trung", "Lê Duẩn", "Trần Hưng Đạo", "Nguyễn Huệ", "Lý Thái Tổ", "Phan Chu Trinh");

    /** Danh sach tinh thanh: copy dung theo front-candicate/src/shared/constants/city.ts (de filter theo dia diem khop). */
    static final List<String> CITIES = List.of(
            "Hà Nội", "Hồ Chí Minh", "Đà Nẵng", "Hải Phòng", "Cần Thơ", "An Giang", "Bà Rịa-Vũng Tàu", "Bắc Giang", "Bắc Kạn",
            "Bạc Liêu", "Bắc Ninh", "Bến Tre", "Bình Định", "Bình Dương", "Bình Phước", "Bình Thuận", "Cà Mau", "Cao Bằng",
            "Đắk Lắk", "Đắk Nông", "Điện Biên", "Đồng Nai", "Đồng Tháp", "Gia Lai", "Hà Giang", "Hà Nam", "Hà Tĩnh",
            "Hải Dương", "Hậu Giang", "Hòa Bình", "Hưng Yên", "Khánh Hòa", "Kiên Giang", "Kon Tum", "Lai Châu", "Lâm Đồng",
            "Lạng Sơn", "Lào Cai", "Long An", "Nam Định", "Nghệ An", "Ninh Bình", "Ninh Thuận", "Phú Thọ", "Quảng Bình",
            "Quảng Nam", "Quảng Ngãi", "Quảng Ninh", "Quảng Trị", "Sóc Trăng", "Sơn La", "Tây Ninh", "Thái Bình",
            "Thái Nguyên", "Thanh Hóa", "Thừa Thiên-Huế", "Tiền Giang", "Trà Vinh", "Tuyên Quang", "Vĩnh Long", "Vĩnh Phúc",
            "Yên Bái", "Phú Yên");

    /** Cac tinh/thanh co khu cong nghiep, chi nhanh lon: hay xuat hien hon trong tin tuyen dung. */
    static final List<String> SECONDARY_CITIES = List.of("Hải Phòng", "Cần Thơ", "Bình Dương", "Đồng Nai", "Bắc Ninh", "Quảng Ninh", "Khánh Hòa", "Nghệ An", "Thừa Thiên-Huế", "Long An", "Hưng Yên", "Thái Nguyên", "Vĩnh Phúc", "Bà Rịa-Vũng Tàu", "Lâm Đồng");

    // --------------------------------------------------------------- profiles

    static final Map<String, List<String>> MAJORS = Map.ofEntries(
            Map.entry(IT, List.of("Công nghệ thông tin", "Khoa học máy tính", "Kỹ thuật phần mềm", "Hệ thống thông tin", "Điện tử viễn thông")),
            Map.entry(MARKETING, List.of("Marketing", "Quan hệ công chúng", "Truyền thông đa phương tiện", "Quản trị kinh doanh")),
            Map.entry(SALES, List.of("Quản trị kinh doanh", "Kinh doanh thương mại", "Marketing", "Kinh tế")),
            Map.entry(FINANCE, List.of("Tài chính - Ngân hàng", "Kế toán", "Kiểm toán", "Kinh tế đầu tư")),
            Map.entry(HR, List.of("Quản trị nhân lực", "Luật kinh tế", "Quản trị kinh doanh", "Tâm lý học")),
            Map.entry(LOGISTICS, List.of("Logistics và quản lý chuỗi cung ứng", "Kinh doanh quốc tế", "Ngoại thương", "Kinh tế vận tải")),
            Map.entry(ENGINEERING, List.of("Kỹ thuật xây dựng", "Kỹ thuật cơ khí", "Kỹ thuật điện", "Tự động hóa", "Kỹ thuật môi trường")),
            Map.entry(HOSPITALITY, List.of("Quản trị khách sạn", "Quản trị dịch vụ du lịch và lữ hành", "Ngôn ngữ Anh", "Kỹ thuật chế biến món ăn")),
            Map.entry(HEALTH, List.of("Dược học", "Điều dưỡng", "Kỹ thuật xét nghiệm y học", "Y đa khoa")),
            Map.entry(EDUCATION, List.of("Sư phạm tiếng Anh", "Ngôn ngữ Anh", "Quản lý giáo dục", "Tâm lý giáo dục")),
            Map.entry(DESIGN, List.of("Thiết kế đồ họa", "Kiến trúc", "Thiết kế thời trang", "Thiết kế nội thất", "Mỹ thuật ứng dụng"))
    );

    static final Map<String, List<String>> UNIVERSITIES = Map.ofEntries(
            Map.entry(IT, List.of("Đại học Bách khoa Hà Nội", "Đại học Công nghệ - ĐHQGHN", "Học viện Công nghệ Bưu chính Viễn thông", "Đại học Công nghiệp Hà Nội", "Đại học Bách khoa TP.HCM", "Đại học Khoa học Tự nhiên TP.HCM", "Đại học FPT", "Đại học Bách khoa Đà Nẵng")),
            Map.entry(MARKETING, List.of("Đại học Kinh tế Quốc dân", "Học viện Báo chí và Tuyên truyền", "Đại học Thương mại", "Đại học Kinh tế TP.HCM", "Đại học Tôn Đức Thắng")),
            Map.entry(SALES, List.of("Đại học Kinh tế Quốc dân", "Đại học Thương mại", "Đại học Kinh tế TP.HCM", "Đại học Mở Hà Nội", "Đại học Văn Lang")),
            Map.entry(FINANCE, List.of("Học viện Tài chính", "Học viện Ngân hàng", "Đại học Kinh tế Quốc dân", "Đại học Ngân hàng TP.HCM", "Đại học Kinh tế TP.HCM")),
            Map.entry(HR, List.of("Đại học Lao động - Xã hội", "Đại học Kinh tế Quốc dân", "Đại học Luật Hà Nội", "Đại học Luật TP.HCM", "Đại học Khoa học Xã hội và Nhân văn")),
            Map.entry(LOGISTICS, List.of("Đại học Ngoại thương", "Đại học Hàng hải Việt Nam", "Đại học Giao thông Vận tải", "Đại học Kinh tế TP.HCM")),
            Map.entry(ENGINEERING, List.of("Đại học Xây dựng Hà Nội", "Đại học Bách khoa Hà Nội", "Đại học Bách khoa TP.HCM", "Đại học Điện lực", "Đại học Sư phạm Kỹ thuật TP.HCM")),
            Map.entry(HOSPITALITY, List.of("Đại học Văn hóa Hà Nội", "Đại học Hà Nội", "Cao đẳng Du lịch Hà Nội", "Đại học Kinh tế Quốc dân")),
            Map.entry(HEALTH, List.of("Đại học Dược Hà Nội", "Đại học Y Hà Nội", "Đại học Y Dược TP.HCM", "Cao đẳng Y tế Hà Nội")),
            Map.entry(EDUCATION, List.of("Đại học Sư phạm Hà Nội", "Đại học Ngoại ngữ - ĐHQGHN", "Đại học Hà Nội", "Đại học Sư phạm TP.HCM")),
            Map.entry(DESIGN, List.of("Đại học Kiến trúc Hà Nội", "Đại học Mỹ thuật Công nghiệp", "Đại học Kiến trúc TP.HCM", "Đại học Văn Lang"))
    );

    static final List<String> LANGUAGES = List.of(
            "Tiếng Anh: TOEIC 650", "Tiếng Anh: TOEIC 800", "Tiếng Anh: IELTS 6.5", "Tiếng Anh: IELTS 7.0",
            "Tiếng Anh: giao tiếp tốt", "Tiếng Anh: đọc hiểu tài liệu chuyên ngành", "Tiếng Nhật: N3", "Tiếng Hàn: TOPIK 3", "Tiếng Trung: HSK 4");

    static final List<String> SOFT_SKILLS = List.of("Làm việc nhóm", "Giao tiếp", "Quản lý thời gian", "Giải quyết vấn đề", "Tư duy phản biện");

    static final List<String> HOBBIES =List.of("Đọc sách", "Chạy bộ", "Du lịch", "Bóng đá", "Cầu lông", "Nghe nhạc", "Chụp ảnh", "Nấu ăn", "Yoga", "Chơi cờ vua", "Bơi lội", "Tham gia hoạt động tình nguyện");

    static final List<String> ACHIEVEMENTS = List.of(
            "Nhân viên xuất sắc của quý tại công ty cũ",
            "Học bổng khuyến khích học tập nhiều kỳ liên tiếp",
            "Hoàn thành vượt 120% chỉ tiêu được giao trong năm",
            "Tham gia và đạt giải trong cuộc thi chuyên ngành cấp trường",
            "Chủ trì dự án cải tiến quy trình giúp tiết kiệm 15% chi phí",
            "Được đề bạt trưởng nhóm sau 1 năm làm việc",
            "Hoàn thành chứng chỉ chuyên môn quốc tế liên quan đến vị trí ứng tuyển",
            "Tốt nghiệp loại Giỏi");

    // rd_feedback la VARCHAR(255) va duoc luu o dang da ma hoa -> giu cau ngan
    static final List<String> FEEDBACK_ACCEPTED = List.of(
            "Hồ sơ phù hợp, mời bạn phỏng vấn vòng 1.",
            "Chúc mừng bạn qua vòng hồ sơ. Vui lòng kiểm tra email.",
            "Mời bạn tham gia phỏng vấn vào đầu tuần tới.");
    static final List<String> FEEDBACK_REJECTED = List.of(
            "Rất tiếc hồ sơ chưa phù hợp với vị trí này.",
            "Vị trí đã tuyển đủ, hồ sơ được lưu cho lần sau.",
            "Kinh nghiệm chưa đáp ứng yêu cầu vị trí.");

    // ------------------------------------------------------------------ colors

    static final List<String[]> PALETTES = Arrays.asList(
            new String[]{"#2563EB", "#1E3A8A"}, new String[]{"#7C3AED", "#4C1D95"}, new String[]{"#059669", "#064E3B"},
            new String[]{"#DC2626", "#7F1D1D"}, new String[]{"#EA580C", "#9A3412"}, new String[]{"#0891B2", "#164E63"},
            new String[]{"#4F46E5", "#312E81"}, new String[]{"#DB2777", "#831843"}, new String[]{"#0D9488", "#134E4A"},
            new String[]{"#CA8A04", "#713F12"}, new String[]{"#16A34A", "#14532D"}, new String[]{"#9333EA", "#581C87"},
            new String[]{"#0284C7", "#0C4A6E"}, new String[]{"#E11D48", "#881337"}, new String[]{"#475569", "#0F172A"},
            new String[]{"#65A30D", "#365314"});
}
