import { IconType } from "react-icons"
import { Link } from "react-router-dom"
import { cn } from "../../shared/utils/cn"

type SiderItemProps = {
    divider?: boolean
    icon?: IconType
    onClick?: (e: any) => void
    label?: string
    href?: string
    active?: boolean
}

const baseClassName = 'relative flex items-center gap-4 px-3 py-2.5 rounded-xl text-[15px] font-medium whitespace-nowrap transition-colors'

export default function SiderItem({divider, icon: Icon, onClick, label, href, active}: SiderItemProps) {

    if(divider) return <div className="my-2 mx-1 h-px bg-slate-100"/>

    if(!href) return (
        <button
            className={cn(baseClassName, "text-slate-600 hover:text-rose-600 hover:bg-rose-50")}
            onClick={onClick}
        >
            {Icon ? <Icon className="text-xl shrink-0"/> : null}
            <span className="sider-label">{label}</span>
        </button>
    )

    return (
        <Link to={href} className={cn(
            baseClassName,
            active
                ? 'bg-primary-50 text-primary-700! font-semibold'
                : 'text-slate-600! hover:text-slate-900! hover:bg-slate-100'
        )}>
            {active ? <span className="absolute -left-3 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-primary"></span> : null}
            {Icon ? <Icon className={cn("text-xl shrink-0", active && "text-primary")}/> : null}
            <span className="sider-label">{label}</span>
        </Link>
    )
}
