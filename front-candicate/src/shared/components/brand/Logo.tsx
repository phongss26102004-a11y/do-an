import { Link } from "react-router-dom"
import { FaBriefcase } from "react-icons/fa6"
import { cn } from "../../utils/cn"

type LogoProps = {
    className?: string
    light?: boolean
}

const Logo = ({ className, light = false }: LogoProps) => {

    return (
        <Link to="/" className={cn("flex items-center gap-2.5 shrink-0", className)} aria-label="ViecMoi - Trang chủ">
            <span className="flex items-center justify-center size-9 rounded-xl bg-brand-gradient text-white shadow-glow">
                <FaBriefcase className="text-base" />
            </span>
            <span className={cn(
                "text-[22px] font-extrabold tracking-tight",
                light ? "text-white" : "text-slate-900"
            )}>
                Viec<span className={light ? "text-primary-200" : "text-gradient"}>Moi</span>
            </span>
        </Link>
    )
}

export default Logo
