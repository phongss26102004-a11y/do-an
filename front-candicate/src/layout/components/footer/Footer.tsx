import { Link } from "react-router-dom"
import { FaEnvelope, FaFacebookF, FaLinkedinIn, FaLocationDot, FaPhone, FaYoutube } from "react-icons/fa6"
import Logo from "../../../shared/components/brand/Logo"

const FOOTER_LINKS = [
    {
        title: "Dành cho ứng viên",
        links: [
            { label: "Tìm việc làm", path: "/tim-viec-lam" },
            { label: "Việc làm đã lưu", path: "/viec-lam-da-luu" },
            { label: "Việc làm đã ứng tuyển", path: "/viec-lam-da-ung-tuyen" },
            { label: "Danh sách công ty", path: "/cong-ty" },
        ]
    },
    {
        title: "Hồ sơ & CV",
        links: [
            { label: "Tạo hồ sơ", path: "/tao-ho-so" },
            { label: "Quản lý hồ sơ", path: "/ho-so-ung-vien" },
            { label: "Phân tích CV bằng AI", path: "/phan-tich-cv" },
            { label: "Thông tin cá nhân", path: "/thong-tin-ca-nhan" },
        ]
    },
]

const SOCIALS = [
    { icon: FaFacebookF, label: "Facebook" },
    { icon: FaLinkedinIn, label: "LinkedIn" },
    { icon: FaYoutube, label: "YouTube" },
]

const Footer = () => {

    return (
        <footer className="relative mt-16 overflow-hidden bg-slate-950 text-slate-400">
            <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[48rem] -translate-x-1/2 rounded-full bg-primary/20 blur-3xl"></div>
            <div className="relative container mx-auto px-4 pt-14 pb-8">
                <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
                    <div className="lg:col-span-1">
                        <Logo light />
                        <p className="mt-4 text-sm leading-relaxed">
                            Nền tảng kết nối ứng viên với hàng nghìn cơ hội việc làm chất lượng, giúp bạn bứt phá sự nghiệp.
                        </p>
                        <div className="mt-5 flex gap-2">
                            {SOCIALS.map(({ icon: Icon, label }) => (
                                <span
                                    key={label}
                                    aria-label={label}
                                    className="flex size-9 items-center justify-center rounded-full bg-white/5 text-slate-300 ring-1 ring-white/10 hover:bg-primary hover:text-white transition-colors cursor-pointer"
                                >
                                    <Icon className="text-sm" />
                                </span>
                            ))}
                        </div>
                    </div>
                    {FOOTER_LINKS.map(group => (
                        <div key={group.title}>
                            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">{group.title}</h4>
                            <ul className="space-y-2.5">
                                {group.links.map(link => (
                                    <li key={link.path}>
                                        <Link to={link.path} className="text-sm text-slate-400 hover:text-white transition-colors">
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                    <div>
                        <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Liên hệ</h4>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-start gap-3"><FaLocationDot className="mt-0.5 shrink-0 text-primary-400" /> Hà Nội, Việt Nam</li>
                            <li className="flex items-center gap-3"><FaPhone className="shrink-0 text-primary-400" /> 1900 0000</li>
                            <li className="flex items-center gap-3"><FaEnvelope className="shrink-0 text-primary-400" /> support@viecmoi.vn</li>
                        </ul>
                    </div>
                </div>
                <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs sm:flex-row">
                    <p>© 2024 ViecMoi. All rights reserved.</p>
                    <p className="text-slate-500">Kết nối tài năng – Kiến tạo tương lai</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
