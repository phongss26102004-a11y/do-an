import { useParams } from "react-router-dom"
import { FaBuilding } from "react-icons/fa6"
import ContactInformation from "../../shared/components/company/ContactInformation"
import CompanyIntroduction from "../../shared/components/company/CompanyIntroduction"
import RecruitmentNews from "../../shared/components/company/RecruitmentNews"
import CompanyCover from "../../shared/components/company/CompanyCover"

import { useQuery } from "@tanstack/react-query"
import { fetchCompanyById } from "../../shared/apis/companyApi"

const CompanyDetails = () => {

    const { companyId } = useParams()
    const { data } = useQuery({
        queryKey: ['company', companyId],
        queryFn: () => fetchCompanyById(companyId as string),
        enabled: !!companyId,
        retry: false,
    })

    if (!data?.result) {
        return (
            <main className="container mx-auto py-8 px-4">
                <section className="w-full surface-card">
                    <div className="flex flex-col gap-3 justify-center items-center h-[400px] text-center">
                        <span className="flex size-16 items-center justify-center rounded-2xl bg-primary-50 text-3xl text-primary"><FaBuilding/></span>
                        <h1 className="text-xl font-bold text-slate-800">Không tìm thấy công ty</h1>
                        <p className="text-slate-500">Công ty có thể đã bị xóa hoặc đường dẫn không đúng.</p>
                    </div>
                </section>
            </main>
        )
    }

    return (
        <main className="container mx-auto py-8 px-4">
            <section className="w-full">
                <CompanyCover
                    company={data?.result}
                />
                <div className="flex gap-6 flex-col lg:flex-row items-start">
                    <div className="w-full lg:w-2/3">
                        {!!data?.result.description && <CompanyIntroduction
                            description={data?.result.description}
                        />}
                        <RecruitmentNews
                        />
                    </div>
                    <div className="w-full lg:w-1/3">
                        {!!data?.result.address && <ContactInformation
                            address={data?.result.address}
                        />}
                    </div>
                </div>
            </section>
        </main> 
    )
}

export default CompanyDetails