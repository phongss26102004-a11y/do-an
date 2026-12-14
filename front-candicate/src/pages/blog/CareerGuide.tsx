import { NavLink, useParams } from "react-router-dom"
import { FaBookOpen, FaCircleCheck } from "react-icons/fa6"
import PageHeader from "../../shared/components/layout/PageHeader"
import { NAVLINKS } from "../../layout/components/header/navLinks"
import { cn } from "../../shared/utils/cn"

type Article = { title: string; summary: string; tips: string[] }

// Noi dung tinh cho muc Cam nang nghe nghiep
const ARTICLES: Record<string, Article[]> = {
    'huong-nghiep': [
        {
            title: 'Xác định thế mạnh trước khi chọn nghề',
            summary: 'Hiểu rõ bản thân giúp bạn chọn công việc phù hợp và gắn bó lâu dài.',
            tips: ['Liệt kê kỹ năng bạn làm tốt và được người khác khen', 'Thử làm bài trắc nghiệm tính cách (MBTI, Holland)', 'Trao đổi với người đi trước trong ngành bạn quan tâm'],
        },
        {
            title: 'Lập lộ trình nghề nghiệp 3–5 năm',
            summary: 'Một mục tiêu rõ ràng giúp bạn biết cần học gì và ứng tuyển vị trí nào.',
            tips: ['Đặt mục tiêu vị trí cụ thể sau 3–5 năm', 'Chia nhỏ thành kỹ năng và chứng chỉ cần có', 'Xem lại lộ trình mỗi 6 tháng'],
        },
    ],
    'bi-kip-tim-viec': [
        {
            title: 'Viết CV ngắn gọn, đúng trọng tâm',
            summary: 'Nhà tuyển dụng thường chỉ đọc lướt CV trong vài chục giây.',
            tips: ['Giữ CV trong 1–2 trang', 'Đưa kết quả cụ thể bằng con số', 'Điều chỉnh CV theo từng tin tuyển dụng', 'Dùng chức năng Phân tích CV để nhận gợi ý cải thiện'],
        },
        {
            title: 'Chuẩn bị cho buổi phỏng vấn',
            summary: 'Chuẩn bị kỹ giúp bạn tự tin và gây ấn tượng tốt.',
            tips: ['Tìm hiểu về công ty và sản phẩm', 'Luyện trả lời theo mô hình STAR', 'Chuẩn bị 2–3 câu hỏi cho nhà tuyển dụng'],
        },
    ],
    'hanh-trang-nghe-nghiep': [
        {
            title: 'Kỹ năng mềm cần có khi đi làm',
            summary: 'Bên cạnh chuyên môn, kỹ năng mềm quyết định tốc độ phát triển của bạn.',
            tips: ['Giao tiếp rõ ràng, chủ động báo cáo', 'Quản lý thời gian và ưu tiên công việc', 'Làm việc nhóm và nhận phản hồi tích cực'],
        },
        {
            title: 'Những ngày đầu ở công ty mới',
            summary: 'Ấn tượng ban đầu ảnh hưởng nhiều đến quá trình thử việc.',
            tips: ['Hỏi rõ mục tiêu thử việc với quản lý', 'Ghi chép quy trình và đầu mối liên hệ', 'Chủ động nhận việc nhỏ để làm quen'],
        },
    ],
    'xu-huong': [
        {
            title: 'Nhóm ngành tuyển dụng nhiều',
            summary: 'Công nghệ thông tin, thương mại điện tử và logistics vẫn có nhu cầu cao.',
            tips: ['Kỹ năng số là lợi thế ở hầu hết các ngành', 'Ngoại ngữ giúp tăng mức lương khởi điểm', 'Các vị trí dữ liệu và AI tăng trưởng nhanh'],
        },
        {
            title: 'Xu hướng làm việc linh hoạt',
            summary: 'Nhiều doanh nghiệp áp dụng mô hình hybrid hoặc remote.',
            tips: ['Rèn tính tự giác và kỷ luật khi làm việc từ xa', 'Thành thạo công cụ cộng tác trực tuyến', 'Hỏi rõ chính sách làm việc khi phỏng vấn'],
        },
    ],
}

const CATEGORIES = NAVLINKS.find(link => link.id === 'blog')?.children ?? []

const CareerGuide = () => {

    const { category } = useParams()
    const selected = CATEGORIES.filter(item => !category || item.id === category)
    const visible = selected.length ? selected : CATEGORIES

    return (
        <main className="container mx-auto py-8 px-4">
            <section className="w-full">
                <PageHeader
                    icon={FaBookOpen}
                    title="Cẩm nang nghề nghiệp"
                    description="Kiến thức và kinh nghiệm giúp bạn tìm được công việc phù hợp"
                />
                <div className="mb-6 flex flex-wrap gap-2">
                    <NavLink
                        to="/blog"
                        end
                        className={({ isActive }) => cn(
                            "px-4 py-2 rounded-full text-sm font-medium ring-1 ring-slate-200 transition-colors",
                            isActive ? "bg-primary text-white ring-primary" : "bg-white text-slate-600 hover:text-primary"
                        )}
                    >
                        Tất cả
                    </NavLink>
                    {CATEGORIES.map(item => (
                        <NavLink
                            key={item.id}
                            to={item.path}
                            className={({ isActive }) => cn(
                                "px-4 py-2 rounded-full text-sm font-medium ring-1 ring-slate-200 transition-colors",
                                isActive ? "bg-primary text-white ring-primary" : "bg-white text-slate-600 hover:text-primary"
                            )}
                        >
                            {item.label}
                        </NavLink>
                    ))}
                </div>
                <div className="flex flex-col gap-8">
                    {visible.map(cat => (
                        <div key={cat.id}>
                            <h2 className="mb-3 flex items-center gap-2 text-lg font-bold text-slate-900">
                                {cat.icon ? <cat.icon className="text-primary" /> : null}
                                {cat.label}
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {(ARTICLES[String(cat.id)] ?? []).map(article => (
                                    <article key={article.title} className="surface-card p-5">
                                        <h3 className="text-md font-semibold text-slate-900">{article.title}</h3>
                                        <p className="mt-1 text-sm text-slate-500">{article.summary}</p>
                                        <ul className="mt-3 flex flex-col gap-2">
                                            {article.tips.map(tip => (
                                                <li key={tip} className="flex items-start gap-2 text-sm text-slate-700">
                                                    <FaCircleCheck className="mt-0.5 shrink-0 text-emerald-500" />
                                                    {tip}
                                                </li>
                                            ))}
                                        </ul>
                                    </article>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </main>
    )
}

export default CareerGuide
