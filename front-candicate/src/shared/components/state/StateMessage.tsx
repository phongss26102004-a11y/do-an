import { ReactNode } from "react"
import { FaCircleExclamation, FaRegFolderOpen } from "react-icons/fa6"

type StateMessageProps = {
    loading?: boolean
    error?: boolean
    empty?: boolean
    loadingText?: string
    errorText?: string
    emptyText?: string
    emptyAction?: ReactNode
}

const StateMessage = ({
    loading,
    error,
    empty,
    loadingText = "Đang tải...",
    errorText = "Có lỗi xảy ra, vui lòng thử lại sau.",
    emptyText = "Không có dữ liệu.",
    emptyAction,
}: StateMessageProps) => {

    if (loading) return (
        <div className="flex flex-col items-center justify-center gap-3 py-14">
            <div className="relative size-10">
                <div className="absolute inset-0 rounded-full border-4 border-primary-100"></div>
                <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary animate-spin"></div>
            </div>
            <p className="text-sm font-medium text-slate-500">{loadingText}</p>
        </div>
    )

    if (error) return (
        <div className="flex flex-col items-center justify-center gap-3 py-14 text-center">
            <span className="flex size-14 items-center justify-center rounded-2xl bg-rose-50 text-2xl text-rose-500">
                <FaCircleExclamation />
            </span>
            <p className="font-medium text-slate-700">{errorText}</p>
        </div>
    )

    if (empty) return (
        <div className="flex flex-col items-center justify-center gap-3 py-14 text-center">
            <span className="flex size-14 items-center justify-center rounded-2xl bg-primary-50 text-2xl text-primary">
                <FaRegFolderOpen />
            </span>
            <p className="font-medium text-slate-600">{emptyText}</p>
            {emptyAction}
        </div>
    )

    return null
}

export default StateMessage
