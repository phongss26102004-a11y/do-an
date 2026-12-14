import { Link } from "react-router-dom"
import { FaBriefcase } from "react-icons/fa6"
import { cn } from "../../utils/cn"

type LogoProps = {
    className?: string
    light?: boolean
    showBadge?: boolean
}

export default function Logo({ className, light = false, showBadge = true }: LogoProps) {

    return (
        <Link to="/" className={cn("flex items-center gap-2.5 shrink-0", className)} aria-label="ViecMoi - Bảng tin">
            <span className="flex items-center justify-center size-9 rounded-xl bg-brand-gradient text-white shadow-glow">
                <FaBriefcase className="text-base" />
            </span>
            <span className={cn(
                "text-[22px] font-extrabold tracking-tight",
                light ? "text-white" : "text-slate-900"
            )}>
                Viec<span className={light ? "text-primary-200" : "text-gradient"}>Moi</span>
            </span>
            {showBadge ? (
                <span className={cn(
                    "hidden sm:inline-flex rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider",
                    light ? "bg-white/15 text-white" : "bg-slate-900 text-white"
                )}>
                    Business
                </span>
            ) : null}
        </Link>
    )
}
