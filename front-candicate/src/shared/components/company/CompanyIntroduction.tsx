import TrustedContent from "../trusted-content/TrustedContent"

type CompanyIntroductionProps = {
    description: string
}

const CompanyIntroduction = ({ description }: CompanyIntroductionProps) => {

    return (
        <div className="w-full surface-card p-6 mb-6">
            <h2 className="flex items-center gap-3 text-lg font-bold text-slate-900 mb-4"><span className="h-6 w-1.5 rounded-full bg-brand-gradient"></span>Giới thiệu công ty</h2>
            <TrustedContent
                content={description}
                className="text-slate-700"
            />
        </div>
    )
}

export default CompanyIntroduction