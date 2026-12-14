import { PropsWithChildren, ReactNode } from "react"

type ContainerTitleProps = PropsWithChildren<{
    title?: string
    renderTitle?: ReactNode
}>

export default function ContainerTitle({children, title, renderTitle}: ContainerTitleProps) {

    const titleComponent = (
        <div className="sticky top-16 z-30 h-14 w-full flex items-center gap-3 px-4 sm:px-6 bg-white/80 backdrop-blur-xl border-b border-slate-200/70">
            <span className="h-5 w-1.5 rounded-full bg-brand-gradient"></span>
            <span className="text-lg font-semibold tracking-tight text-slate-900">{title}</span>
        </div>
    )

    return (
        <>
            {!!title ? titleComponent : null}
            {!!renderTitle ? renderTitle : null}
            {children}
        </>
    )

}
