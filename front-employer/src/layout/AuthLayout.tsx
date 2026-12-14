import { Outlet } from "react-router-dom";
import { FaChartLine, FaComments, FaUserCheck } from "react-icons/fa6";
import Logo from "../shared/components/brand/Logo";

const FEATURES = [
    { icon: FaUserCheck, title: "Tiếp cận ứng viên chất lượng", description: "Đăng tin và nhận hồ sơ từ ứng viên phù hợp nhanh chóng." },
    { icon: FaChartLine, title: "Quản lý tuyển dụng tập trung", description: "Theo dõi tin đăng, hồ sơ và trạng thái tuyển dụng trên một bảng tin." },
    { icon: FaComments, title: "Trao đổi trực tiếp", description: "Nhắn tin với ứng viên ngay trên nền tảng." },
]

export default function AuthLayout() {

    return (
        <div className="min-h-svh w-full lg:grid lg:grid-cols-2">
            <aside className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-hero-gradient p-12 text-white">
                <div className="absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_at_top_left,black_30%,transparent_75%)]"></div>
                <div className="pointer-events-none absolute -right-24 bottom-10 size-96 rounded-full bg-cyan-300/20 blur-3xl"></div>
                <Logo light className="relative" />
                <div className="relative max-w-lg">
                    <h2 className="text-4xl font-extrabold leading-tight tracking-tight">
                        Tuyển đúng người,
                        <br />
                        <span className="bg-linear-to-r from-emerald-200 to-cyan-200 bg-clip-text text-transparent">đúng thời điểm.</span>
                    </h2>
                    <p className="mt-4 text-emerald-50/90">
                        Nền tảng tuyển dụng giúp doanh nghiệp kết nối với nhân tài một cách nhanh chóng và hiệu quả.
                    </p>
                    <div className="mt-10 space-y-5">
                        {FEATURES.map(({ icon: Icon, title, description }) => (
                            <div key={title} className="flex gap-4">
                                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/20 backdrop-blur">
                                    <Icon className="text-emerald-200" />
                                </span>
                                <div>
                                    <p className="font-semibold">{title}</p>
                                    <p className="text-sm text-emerald-50/80">{description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <p className="relative text-sm text-emerald-100/70">© 2024 ViecMoi Business</p>
            </aside>
            <div className="flex min-h-svh flex-col bg-white">
                <div className="p-6 lg:hidden">
                    <Logo />
                </div>
                <div className="flex flex-1 items-center justify-center px-4 sm:px-6">
                    <div className="w-full max-w-[560px]">
                        <Outlet/>
                    </div>
                </div>
            </div>
        </div>
    )
}
