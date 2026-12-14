import { BsRobot } from "react-icons/bs";
import { FaArrowRight } from "react-icons/fa6";
import { Link } from "react-router-dom";
import Card from "../../../shared/components/cards/Card";

export default function ProposeStatistic() {

    return (
        <Card className="flex-1 flex flex-col">
            <div className="flex items-center gap-3 mb-4">
                <span className="flex size-11 items-center justify-center rounded-2xl bg-violet-50 text-xl text-violet-600">
                    <BsRobot />
                </span>
                <h4 className="text-lg font-semibold text-slate-900">Đề xuất</h4>
            </div>
            <p className="text-slate-500 mb-5">Hiện dịch vụ chưa khả dụng</p>
            <Link
                to="/"
                className="group mt-auto inline-flex items-center gap-2 text-sm font-semibold text-primary! hover:text-primary-700!"
            >
                Quản lý đề xuất
                <FaArrowRight className="text-xs transition-transform group-hover:translate-x-1" />
            </Link>
        </Card>
    )
}
