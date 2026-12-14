import { Link } from "react-router-dom";
import { BsFeather } from "react-icons/bs";
import { FaArrowLeft, FaWandMagicSparkles } from "react-icons/fa6";
import Card from "../../shared/components/cards/Card";

export default function Services() {

    return (
        <div className="flex flex-col gap-6 p-4 sm:p-6">
            <Card className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-4">
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient text-xl text-white shadow-glow">
                        <BsFeather />
                    </span>
                    <div>
                        <h1 className="text-xl font-bold tracking-tight text-slate-900">Dịch vụ của tôi</h1>
                        <p className="text-sm text-slate-500">Quản lý các dịch vụ tuyển dụng của bạn</p>
                    </div>
                </div>
            </Card>
            <Card className="relative overflow-hidden">
                <div className="pointer-events-none absolute -left-16 -top-16 size-56 rounded-full bg-primary-300/20 blur-3xl"></div>
                <div className="pointer-events-none absolute -right-16 -bottom-20 size-56 rounded-full bg-cyan-300/20 blur-3xl"></div>
                <div className="relative flex flex-col items-center justify-center gap-3 py-14 text-center">
                    <span className="flex size-16 items-center justify-center rounded-2xl bg-amber-50 text-2xl text-amber-500 ring-8 ring-amber-50/50">
                        <FaWandMagicSparkles />
                    </span>
                    <h2 className="mt-2 text-lg font-semibold text-slate-900">Chưa có dịch vụ nào</h2>
                    <p className="max-w-md text-slate-500">Các dịch vụ tuyển dụng bạn sử dụng sẽ được hiển thị tại đây.</p>
                    <Link
                        to="/"
                        className="mt-3 inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700! font-semibold transition-colors"
                    >
                        <FaArrowLeft className="text-sm" /> Quay lại bảng tin
                    </Link>
                </div>
            </Card>
        </div>
    )
}
