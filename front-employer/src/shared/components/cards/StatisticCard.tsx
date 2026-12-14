import { IconType } from "react-icons"
import { cn } from "../../utils/cn"

export type StatisticTone = "emerald" | "sky" | "amber" | "rose" | "violet"

const TONES: Record<StatisticTone, { icon: string, glow: string }> = {
    emerald: { icon: "bg-emerald-50 text-emerald-600 group-hover:bg-emerald-500 group-hover:text-white", glow: "bg-emerald-400/15" },
    sky: { icon: "bg-sky-50 text-sky-600 group-hover:bg-sky-500 group-hover:text-white", glow: "bg-sky-400/15" },
    amber: { icon: "bg-amber-50 text-amber-600 group-hover:bg-amber-500 group-hover:text-white", glow: "bg-amber-400/15" },
    rose: { icon: "bg-rose-50 text-rose-600 group-hover:bg-rose-500 group-hover:text-white", glow: "bg-rose-400/15" },
    violet: { icon: "bg-violet-50 text-violet-600 group-hover:bg-violet-500 group-hover:text-white", glow: "bg-violet-400/15" },
}

type StatisticCardProps = {
    value?: any
    title?: string
    className?: string
    icon?: IconType
    tone?: StatisticTone
}

export default function StatisticCard({
    value = 0,
    title,
    className,
    icon: Icon,
    tone = "emerald",
}: StatisticCardProps) {

    return (
        <div className={cn(
            "group relative overflow-hidden flex items-center gap-4 surface-card p-5 hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-300",
            className
        )}>
            <div className={cn("pointer-events-none absolute -right-6 -top-6 size-24 rounded-full blur-2xl", TONES[tone].glow)}></div>
            {Icon ? (
                <span className={cn("relative flex size-12 shrink-0 items-center justify-center rounded-2xl transition-colors duration-300", TONES[tone].icon)}>
                    <Icon className="size-6"/>
                </span>
            ) : null}
            <div className="relative min-w-0">
                <p className="text-2xl font-bold tracking-tight text-slate-900">{value}</p>
                <p className="text-sm font-medium text-slate-500 truncate">{title}</p>
            </div>
        </div>
    )
}
