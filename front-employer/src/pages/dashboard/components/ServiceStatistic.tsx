import { Link } from "react-router-dom";
import Card from "../../../shared/components/cards/Card";
import { FaArrowRight, FaWandMagicSparkles } from "react-icons/fa6";

export default function ServiceStatistic() {

    return (
        <Card className="flex-1 flex flex-col">
            <div className="flex items-center gap-3 mb-4">
                <span className="flex size-11 items-center justify-center rounded-2xl bg-amber-50 text-lg text-amber-500">
                    <FaWandMagicSparkles />
                </span>
                <h4 className="text-lg font-semibold text-slate-900">Dịch vụ sắp hết hạn</h4>
            </div>
            <p className="text-slate-500 mb-5">Hiện không có dịch vụ nào sắp hết hạn</p>
            <Link
                to="/services"
                className="group mt-auto inline-flex items-center gap-2 text-sm font-semibold text-primary! hover:text-primary-700!"
            >
                Quản lý dịch vụ
                <FaArrowRight className="text-xs transition-transform group-hover:translate-x-1" />
            </Link>
        </Card>
    )
}
