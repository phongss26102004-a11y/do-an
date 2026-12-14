import { Empty } from "antd";
import { BsFileEarmarkText, BsFileEarmarkPlus, BsBriefcase } from "react-icons/bs";
import { IoMegaphoneOutline, IoNewspaperOutline } from "react-icons/io5";
import { FaArrowRight } from "react-icons/fa6";
import { Link } from "react-router-dom";
import StatisticCard from "../../../shared/components/cards/StatisticCard";
import recruitment_effective_empty from "../../../assets/images/recruitment-effective-empty.webp"
import Card from "../../../shared/components/cards/Card";

export default function RecruitmentStatistic() {

    return (
        <div className="flex grow flex-col gap-6 min-w-0">
            <div className="grid grid-cols-1 sm:grid-cols-2 2xl:grid-cols-4 gap-4">
                <Link to="/recruitment-campaigns">
                    <StatisticCard
                        className="h-full"
                        tone="sky"
                        value={0}
                        title="Chiến dịch đang mở"
                        icon={IoMegaphoneOutline}
                    />
                </Link>
                <Link to="/applicants">
                    <StatisticCard
                        className="h-full"
                        tone="emerald"
                        value={0}
                        title="Hồ sơ tiếp nhận"
                        icon={BsFileEarmarkText}
                    />
                </Link>
                <Link to="/jobs">
                    <StatisticCard
                        className="h-full"
                        tone="amber"
                        value={0}
                        title="Tin tuyển dụng hiển thị"
                        icon={IoNewspaperOutline}
                    />
                </Link>
                <Link to="/applicants">
                    <StatisticCard
                        className="h-full"
                        tone="rose"
                        value={0}
                        title="Hồ sơ ứng tuyển mới"
                        icon={BsFileEarmarkPlus}
                    />
                </Link>
            </div>
            <Card className="grow">
                <h4 className="text-lg font-semibold text-slate-900 mb-2">Hiệu quả tuyển dụng</h4>
                <div className="flex w-full items-center justify-center min-h-60 rounded-2xl bg-slate-50/70 my-4">
                    <Empty
                        image={recruitment_effective_empty}
                        description={<span className="text-slate-500">Chưa đủ dữ liệu để hiển thị</span>}
                    />
                </div>
                <Link
                    to="/"
                    className="group inline-flex items-center gap-2 text-sm font-semibold text-primary! hover:text-primary-700!"
                >
                    <BsBriefcase />
                    Quản lý chiến dịch tuyển dụng
                    <FaArrowRight className="text-xs transition-transform group-hover:translate-x-1" />
                </Link>
            </Card>
        </div>
    )
}
