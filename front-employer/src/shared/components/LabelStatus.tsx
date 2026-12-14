import { Status } from "../types/status"
import { cn } from "../utils/cn"

const UPDATE_STATUS = {
    SUCCESS: {
        label: 'Đã duyệt',
        cn: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
        dot: 'bg-emerald-500',
    },
    PENDING: {
        label: 'Chờ duyệt',
        cn: 'bg-amber-50 text-amber-700 ring-amber-200',
        dot: 'bg-amber-500',
    },
    REJECT: {
        label: 'Từ chối',
        cn: 'bg-rose-50 text-rose-600 ring-rose-200',
        dot: 'bg-rose-500',
    }
}

type LabelStatusProps = {
    className?: string
    status?: Status
}

export default function LabelStatus({className, status = 'SUCCESS'}: LabelStatusProps) {

    return (
        <span className={cn(
            "inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-semibold rounded-full ring-1",
            className,
            UPDATE_STATUS[status].cn
        )}>
            <span className={cn("size-1.5 rounded-full", UPDATE_STATUS[status].dot)}></span>
            {UPDATE_STATUS[status].label}
        </span>
    )
}
