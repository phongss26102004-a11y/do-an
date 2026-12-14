import { cn } from "../../utils/cn"

type PageLoadingProps = {
    fullScreen?: boolean
    label?: string
}

const PageLoading = ({ fullScreen = false, label = "Đang tải..." }: PageLoadingProps) => {

    return (
        <div className={cn(
            "w-full flex flex-col gap-4 justify-center items-center",
            fullScreen ? "h-svh" : "min-h-[50vh]"
        )}>
            <div className="relative size-12">
                <div className="absolute inset-0 rounded-full border-4 border-primary-100"></div>
                <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary border-r-accent animate-spin"></div>
            </div>
            <p className="text-sm font-medium text-slate-500">{label}</p>
        </div>
    )
}

export default PageLoading
