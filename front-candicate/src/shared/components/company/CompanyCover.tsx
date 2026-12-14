import { Link } from "react-router-dom"
import { Company } from "../../types/company"
import { FaBuilding, FaGlobe } from "react-icons/fa6"

type CompanyCoverProps = {
    company: Company
}

const CompanyCover = ({ company }: CompanyCoverProps) => {

    return (
        <div className="relative w-full surface-card overflow-hidden mb-6">
            <div className="relative h-48 lg:h-56 w-full bg-brand-gradient">
                {company.cover_photo ? (
                    <img
                        src={company.cover_photo}
                        alt={company.name}
                        className="object-cover size-full"
                    />
                ) : null}
                <div className="absolute inset-0 bg-linear-to-t from-slate-900/50 via-transparent to-transparent"></div>
            </div>
            <div className="mt-20 lg:mt-0 w-full p-5 lg:pl-52 lg:min-h-28">
                <h1 className="text-2xl font-bold tracking-tight text-slate-900 mb-3">{company.name}</h1>
                <div className="flex gap-3 flex-wrap items-center text-sm text-slate-600">
                    {company.website && <Link
                        className="inline-flex items-center gap-2 rounded-full bg-primary-50 px-3 py-1.5 font-medium text-primary hover:bg-primary-100 transition-colors"
                        to={company.website}>
                            <FaGlobe />
                            {company.website}
                    </Link>}
                    <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5 font-medium">
                        <FaBuilding className="text-slate-400" />
                        {company.size} nhân viên
                    </div>
                </div>
            </div>
            <img
                src={company.logo_url}
                alt={company.name}
                className="absolute size-36 object-contain bg-white p-2 rounded-2xl shadow-xl ring-1 ring-slate-200/80 left-5 top-28 lg:top-36"
            />
        </div>
    )
}

export default CompanyCover