import { Link } from "react-router-dom";
import { FaPlus } from "react-icons/fa6";
import { BsFilePerson } from "react-icons/bs";
import ProposeStatistic from "./components/ProposeStatistic";
import RecruitmentStatistic from "./components/RecruitmentStatistic";
import ServiceStatistic from "./components/ServiceStatistic";
import useAuth from "../../shared/hooks/useAuth";

export default function Dashboard() {

    const { user } = useAuth()

    return (
        <div className="flex flex-col gap-6 p-4 sm:p-6">
            <section className="relative overflow-hidden rounded-3xl bg-hero-gradient px-6 py-8 sm:px-10 sm:py-10 text-white animate-fade-in-up">
                <div className="absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_at_right,black_30%,transparent_75%)]"></div>
                <div className="pointer-events-none absolute -right-16 -bottom-24 size-72 rounded-full bg-cyan-300/20 blur-3xl"></div>
                <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                        <p className="text-sm font-medium text-emerald-100">Bảng tin tuyển dụng</p>
                        <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight">
                            Xin chào, {user?.full_name ?? "nhà tuyển dụng"} 👋
                        </h1>
                        <p className="mt-2 max-w-xl text-emerald-50/90">
                            Theo dõi hiệu quả tuyển dụng, quản lý tin đăng và hồ sơ ứng viên ở cùng một nơi.
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <Link
                            to="/create-job"
                            className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-white text-primary-700! font-semibold shadow-lg hover:bg-emerald-50 transition-colors"
                        >
                            <FaPlus /> Đăng tin mới
                        </Link>
                        <Link
                            to="/applicants"
                            className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-white/10 text-white! font-semibold ring-1 ring-white/25 backdrop-blur hover:bg-white/20 transition-colors"
                        >
                            <BsFilePerson className="text-lg" /> Xem hồ sơ ứng tuyển
                        </Link>
                    </div>
                </div>
            </section>
            <div className="flex flex-1 flex-col xl:flex-row gap-6">
                <RecruitmentStatistic/>
                <div className="flex flex-col sm:flex-row xl:flex-col xl:w-96 gap-6">
                    <ProposeStatistic/>
                    <ServiceStatistic/>
                </div>
            </div>
        </div>
    )
}
