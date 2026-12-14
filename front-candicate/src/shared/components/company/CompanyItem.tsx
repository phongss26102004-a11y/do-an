import { Link } from "react-router-dom"
import { FaArrowRight } from "react-icons/fa6"
import { Company } from "../../types/company"
import { cn } from "../../utils/cn"
import TrustedContent from "../trusted-content/TrustedContent"

export type CompanyItemProps = {
    company: Company
    className?: string
}

const CompanyItem = ({ company, className } : CompanyItemProps) => {

    return (
        <Link to={`/cong-ty/${company.id}`} className={cn(
            "group relative flex flex-col overflow-hidden surface-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300",
            className
        )}>
            <div className="relative h-40 w-full overflow-hidden bg-brand-gradient">
                {company.cover_photo ? (
                    <img
                        src={company.cover_photo}
                        alt={company.name}
                        className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : null}
                <div className="absolute inset-0 bg-linear-to-t from-slate-900/40 to-transparent"></div>
            </div>
            <div className="absolute left-5 top-28 rounded-2xl bg-white p-1.5 shadow-lg ring-1 ring-slate-200/80">
                <img
                    src={company.logo_url}
                    alt={company.name}
                    className="size-16 rounded-xl object-contain"
                />
            </div>
            <div className="flex flex-1 flex-col p-5 pt-12">
                <h3 className="text-lg font-semibold text-slate-900 group-hover:text-primary transition-colors mb-2 line-clamp-1">{company.name}</h3>
                <TrustedContent
                    content={company.description}
                    className="line-clamp-4 text-sm text-slate-500"
                />
                <span className="mt-auto pt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                    Xem công ty <FaArrowRight className="text-xs transition-transform group-hover:translate-x-1" />
                </span>
            </div>
        </Link>
    )
}

export default CompanyItem
