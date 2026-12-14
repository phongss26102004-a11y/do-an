import { Link } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa6";
import not_found from "../../assets/images/not-found.svg";
import Logo from "../../shared/components/brand/Logo";

export default function NotFound() {

    return (
        <div className="relative flex min-h-svh w-full flex-col overflow-hidden bg-surface">
            <div className="pointer-events-none absolute -left-32 -top-32 size-[28rem] rounded-full bg-primary-300/25 blur-3xl"></div>
            <div className="pointer-events-none absolute -right-32 -bottom-40 size-[30rem] rounded-full bg-cyan-300/25 blur-3xl"></div>
            <header className="relative p-6">
                <Logo />
            </header>
            <main className="relative flex flex-1 items-center justify-center px-4 pb-16">
                <div className="flex w-full max-w-xl flex-col items-center text-center animate-fade-in-up">
                    <img
                        src={not_found}
                        alt=""
                        className="w-full max-w-md"
                    />
                    <p className="mt-2 text-6xl sm:text-7xl font-extrabold tracking-tight text-gradient">404</p>
                    <h1 className="mt-3 text-xl sm:text-2xl font-bold tracking-tight text-slate-900">Trang bạn đang tìm kiếm có vẻ không tồn tại</h1>
                    <p className="mt-2 text-slate-500">Đường dẫn có thể đã bị thay đổi hoặc không còn khả dụng.</p>
                    <Link
                        to="/"
                        className="mt-8 inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-brand-gradient text-white! font-semibold shadow-glow hover:brightness-110 transition-all"
                    >
                        <FaArrowLeft className="text-sm" /> Quay lại bảng tin
                    </Link>
                </div>
            </main>
        </div>
    )
}
