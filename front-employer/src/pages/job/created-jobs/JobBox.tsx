import { Link } from "react-router-dom"
import { FaRegCalendar, FaRegClock, FaPenToSquare, FaUsers, FaPause, FaPlay, FaTrash } from "react-icons/fa6"
import Card from "../../../shared/components/cards/Card"
import { cn } from "../../../shared/utils/cn"
import { Job } from "../../../shared/types/job"
import dayjs from "dayjs"

type JobBoxProps = {
    job: Job
    onStopPosting?: (id: string, title: string) => void
    onPosting?: (id: string, title: string) => void
    onDelete?: (id: string, title: string) => void
}

const actionButton = "inline-flex items-center gap-2 h-9 px-3.5 rounded-lg text-sm font-semibold whitespace-nowrap transition-colors"

const JobBox = ({ job, onStopPosting, onPosting, onDelete }: JobBoxProps) => {

    const formatDate = (value: Date) => dayjs(value).format('DD/MM/YYYY')

    return (
        <Card className="mx-4 sm:mx-6 my-4 hover:shadow-card-hover transition-shadow duration-300">
            <div className="group flex lg:items-center justify-between flex-col lg:flex-row gap-4">
                <div className="min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                        <span className={cn(
                            "inline-flex items-center gap-1.5 shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1",
                            job.enable ? "bg-emerald-50 text-emerald-700 ring-emerald-200" : "bg-slate-100 text-slate-500 ring-slate-200",
                        )}>
                            <span className={cn("size-1.5 rounded-full", job.enable ? "bg-emerald-500 animate-pulse" : "bg-slate-400")}></span>
                            {job.enable ? "Đang tuyển" : "Ngừng tuyển"}
                        </span>
                    </div>
                    <h3 className="font-semibold text-slate-900 text-lg line-clamp-1 group-hover:text-primary transition-colors">{job.title}</h3>
                    <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-xs text-slate-500">
                        <p className="inline-flex items-center gap-1.5"><FaRegClock className="text-amber-500"/> Hạn nộp: <span className="font-medium text-slate-700">{formatDate(job.deadline)}</span></p>
                        <p className="inline-flex items-center gap-1.5"><FaRegCalendar /> Ngày tạo: {formatDate(job.created_at as Date)}</p>
                        <p className="inline-flex items-center gap-1.5"><FaPenToSquare /> Cập nhật: {formatDate(job.updated_at as Date)}</p>
                    </div>
                </div>
                <div className="flex flex-wrap gap-2 lg:justify-end">
                    <Link to={`/applicants?job=${job.id}`} className={cn(actionButton, "bg-sky-50 text-sky-700! hover:bg-sky-100")}>
                        <FaUsers /> Xem ứng viên
                    </Link>
                    <Link to={`/update-job/${job.id}`} className={cn(actionButton, "bg-primary-50 text-primary-700! hover:bg-primary-100")}>
                        <FaPenToSquare /> Chỉnh sửa
                    </Link>
                    {job.enable ? (
                        <button
                            className={cn(actionButton, "bg-amber-50 text-amber-700 hover:bg-amber-100")}
                            onClick={() => onStopPosting?.(job.id, job.title)}
                        >
                            <FaPause /> Ngừng tuyển
                        </button>
                    ) : (
                        <button
                            className={cn(actionButton, "bg-amber-50 text-amber-700 hover:bg-amber-100")}
                            onClick={() => onPosting?.(job.id, job.title)}
                        >
                            <FaPlay /> Đăng tuyển
                        </button>
                    )}
                    <button
                        className={cn(actionButton, "bg-rose-50 text-rose-600 hover:bg-rose-100")}
                        onClick={() => onDelete?.(job.id, job.title)}
                        aria-label="Xóa"
                    >
                        <FaTrash /> Xóa
                    </button>
                </div>
            </div>
        </Card>
    )
}

export default JobBox
