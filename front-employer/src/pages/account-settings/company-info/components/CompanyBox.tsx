import placeholder from "../../../../assets/images/placeholder.webp";
import { CompanyListItem } from "../../../../shared/types/company";
import { cn } from "../../../../shared/utils/cn";
import { FaArrowRight } from "react-icons/fa6";

type CompanyBoxProps = {
    company: CompanyListItem
    className?: string
    onClick: () => void
}

const CompanyBox = ({company, className, onClick}: CompanyBoxProps) => {

    return (
        <button className={cn(
            "group flex items-center gap-3 rounded-2xl bg-white p-3 text-left ring-1 ring-slate-200 transition-all duration-300",
            "hover:ring-primary/40 hover:shadow-card-hover hover:-translate-y-0.5",
            className
        )}
            onClick={onClick}
        >
            <img
                src={company.logo_url ?? placeholder}
                alt={company.name}
                className="size-14 shrink-0 rounded-xl object-cover ring-1 ring-slate-200"
            />
            <div className="flex min-w-0 grow flex-col items-start justify-center">
                <h3 className="w-full font-semibold text-slate-900 line-clamp-1 group-hover:text-primary transition-colors">{company.name}</h3>
                <p className="w-full text-sm text-slate-500 line-clamp-1">{company.email}</p>
            </div>
            <FaArrowRight className="shrink-0 text-xs text-slate-300 transition-all group-hover:translate-x-0.5 group-hover:text-primary" />
        </button>
    )
}

export default CompanyBox
