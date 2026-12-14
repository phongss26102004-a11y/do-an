import { ReactNode } from "react";
import { IconType } from "react-icons";
import { Company } from "../../../../shared/types/company";
import { FaGlobe, FaHashtag, FaLocationDot, FaPenToSquare, FaUsers } from "react-icons/fa6";
import { IoBriefcaseOutline } from "react-icons/io5";
import TrustedContent from "../../../../shared/components/trusted-content/TrustedContent";
import { COMPANY_FIELDS } from "../../../../shared/constants/companyField";
import placeholder from "../../../../assets/images/placeholder.webp";

type MyCompanyInfoProps = {
    company: Company
    onOpenEditForm: () => void
}

type InfoTileProps = {
    icon: IconType
    label: string
    className?: string
    children?: ReactNode
}

const InfoTile = ({ icon: Icon, label, className, children }: InfoTileProps) => (
    <div className={`flex items-start gap-3 rounded-xl bg-slate-50/80 p-4 ring-1 ring-slate-100 ${className ?? ""}`}>
        <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-white text-primary shadow-sm ring-1 ring-slate-100">
            <Icon />
        </span>
        <div className="min-w-0 grow">
            <p className="text-xs font-medium text-slate-400">{label}</p>
            <div className="mt-0.5 font-medium text-slate-800 break-words">{children}</div>
        </div>
    </div>
)

export default function MyCompanyInfo({company, onOpenEditForm}: MyCompanyInfoProps) {

    const fieldNames = company.fields
        .map(id => COMPANY_FIELDS.find(item => item.id == id)?.name)
        .filter(Boolean)

    return (
        <div className="overflow-hidden rounded-2xl border border-slate-200/80">
            <div className="relative h-32 sm:h-40 bg-hero-gradient">
                {company.cover_photo ? (
                    <img src={company.cover_photo} alt="Cover photo" className="absolute inset-0 size-full object-cover"/>
                ) : (
                    <div className="absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_at_right,black_30%,transparent_75%)]"></div>
                )}
            </div>
            <div className="px-4 sm:px-6 pb-6">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <img
                        src={company.logo_url || placeholder}
                        alt={company.name}
                        className="relative -mt-12 size-24 shrink-0 rounded-2xl bg-white object-cover ring-4 ring-white shadow-card"
                    />
                    <button
                        className="inline-flex w-max items-center gap-2 h-9 px-3.5 rounded-lg bg-primary-50 text-sm font-semibold text-primary-700 hover:bg-primary-100 transition-colors"
                        onClick={onOpenEditForm}
                    >
                        <FaPenToSquare/>
                        Chỉnh sửa
                    </button>
                </div>
                <div className="mt-4 mb-6">
                    <h3 className="text-xl font-bold tracking-tight text-slate-900">{company.name}</h3>
                    <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-500">
                        <span className="inline-flex items-center gap-1.5"><FaLocationDot className="text-slate-400"/>{company.address}</span>
                        <span className="hidden sm:inline size-1 rounded-full bg-slate-300"></span>
                        <span className="inline-flex items-center gap-1.5"><FaUsers className="text-slate-400"/>{company.size} nhân viên</span>
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <InfoTile icon={FaHashtag} label="Mã số thuế">{company.tax_code}</InfoTile>
                    <InfoTile icon={FaGlobe} label="Website">{company.website ?? '--'}</InfoTile>
                    <InfoTile icon={IoBriefcaseOutline} label="Lĩnh vực hoạt động">
                        {fieldNames.length ? (
                            <div className="mt-1 flex flex-wrap gap-1.5">
                                {fieldNames.map(name => (
                                    <span key={name} className="rounded-full bg-primary-50 px-2.5 py-0.5 text-xs font-semibold text-primary-700 ring-1 ring-primary-100">{name}</span>
                                ))}
                            </div>
                        ) : '--'}
                    </InfoTile>
                    <InfoTile icon={FaUsers} label="Quy mô">{company.size} nhân viên</InfoTile>
                    <InfoTile icon={FaLocationDot} label="Địa chỉ" className="md:col-span-2">{company.address}</InfoTile>
                </div>
                <div className="mt-6">
                    <div className="flex items-center gap-3 mb-3">
                        <span className="h-5 w-1.5 rounded-full bg-brand-gradient"></span>
                        <h4 className="font-semibold tracking-tight text-slate-900">Mô tả công ty</h4>
                    </div>
                    <TrustedContent className="prose-sm" content={company.description}/>
                </div>
            </div>
        </div>
    )
}
