import { ReactNode } from "react"
import { IconType } from "react-icons"

type PageHeaderProps = {
    title: string
    description?: string
    icon?: IconType
    actions?: ReactNode
}

const PageHeader = ({ title, description, icon: Icon, actions }: PageHeaderProps) => {

    return (
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-4">
                {Icon ? (
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient text-xl text-white shadow-glow">
                        <Icon />
                    </span>
                ) : null}
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">{title}</h1>
                    {description ? <p className="text-sm text-slate-500 mt-0.5">{description}</p> : null}
                </div>
            </div>
            {actions}
        </div>
    )
}

export default PageHeader
