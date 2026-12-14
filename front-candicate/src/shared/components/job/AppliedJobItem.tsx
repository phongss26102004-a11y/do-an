import { Link } from "react-router-dom"
import { Popconfirm } from "antd"
import { FaRegCalendar, FaRotateLeft } from "react-icons/fa6"
import { AppliedJobResponse } from "../../types/recruitmentDetails"
import dayjs from "dayjs"

type AppliedJobItemProps = {
    data: AppliedJobResponse
    onWithdraw?: (id: string) => void
    withdrawing?: boolean
}

const STATUS = {
    1: { label: "Đã nhận hồ sơ", className: "bg-emerald-50 text-emerald-700 ring-emerald-200" },
    2: { label: "Bị từ chối", className: "bg-rose-50 text-rose-600 ring-rose-200" },
    default: { label: "Chưa phản hồi", className: "bg-slate-100 text-slate-600 ring-slate-200" },
}

const AppliedJobItem = ({ data, onWithdraw, withdrawing }: AppliedJobItemProps) => {

    const statusCode = data?.recruitmentDetails.status
    const status = statusCode === 1 ? STATUS[1] : statusCode === 2 ? STATUS[2] : STATUS.default

    return (
        <div className="group surface-card p-4 sm:p-5 hover:shadow-card-hover transition-all duration-300">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex gap-4 flex-1 min-w-0">
                    <Link to={`/cong-ty/${data?.job?.company?.id}`} className="shrink-0">
                        <div className="company-logo size-16 rounded-xl p-1.5 bg-white ring-1 ring-slate-200">
                            <img
                                src={data?.job?.company?.logo_url}
                                alt={data?.job?.company?.name}
                                className="size-full object-contain"
                                loading="lazy"/>
                        </div>
                    </Link>
                    <div className="min-w-0">
                        <h3>
                            <Link to={`/viec-lam/${data?.job?.id}`}>
                                <strong className="job-title text-md font-semibold text-slate-900 group-hover:text-primary transition-colors line-clamp-2">{data?.job?.title}</strong>
                            </Link>
                        </h3>
                        <Link to={`/cong-ty/${data?.job?.company?.id}`}>
                            <span className="company-name text-sm text-slate-500 line-clamp-1">{data?.job?.company?.name}</span>
                        </Link>
                        <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-slate-500">
                            <FaRegCalendar />
                            Ứng tuyển ngày: {dayjs(data?.recruitmentDetails.application_date).format('DD/MM/YYYY')}
                        </p>
                    </div>
                </div>
                <div className="self-start sm:self-center shrink-0 flex items-center gap-2">
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ${status.className}`}>
                        {status.label}
                    </span>
                    {statusCode === 0 && onWithdraw ? (
                        <Popconfirm
                            title="Rút hồ sơ ứng tuyển?"
                            description="Nhà tuyển dụng sẽ không còn thấy hồ sơ này."
                            okText="Rút hồ sơ"
                            cancelText="Hủy"
                            onConfirm={() => onWithdraw(data.recruitmentDetails.id)}
                        >
                            <button
                                disabled={withdrawing}
                                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-rose-600 ring-1 ring-rose-200 hover:bg-rose-50 transition-colors disabled:opacity-60"
                            >
                                <FaRotateLeft className="text-[10px]" />
                                Rút hồ sơ
                            </button>
                        </Popconfirm>
                    ) : null}
                </div>
            </div>
            {statusCode === 2 && data?.recruitmentDetails.feedback ? (
                <p className="mt-4 rounded-xl bg-rose-50/60 px-4 py-3 text-sm text-slate-700">
                    <span className="font-semibold text-rose-600">Phản hồi: </span>
                    {data?.recruitmentDetails.feedback}
                </p>
            ) : null}
        </div>
    )
}

export default AppliedJobItem
