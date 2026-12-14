import { useQuery } from "@tanstack/react-query";
import { fetchCompany } from "../../../../shared/apis/companyApi";
import { ApiResponse } from "../../../../shared/types/apiResponse";
import { Company } from "../../../../shared/types/company";
import HasCompany from "./HasCompany"
import NotHasCompany from "./NotHasCompany"

export default function CompanyBody() {

    // const {company, isLoading, isError} = useCompany()
    const {data, isLoading, isError} = useQuery<ApiResponse<Company>>({
        queryKey: ['my-company'],
        queryFn: fetchCompany,
        retry: (failureCount, error: any) => {
            if (error?.response?.status === 404) return false;
            return failureCount < 3;
        }
    })

    if(isLoading) return (
        <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
            <div className="relative size-10">
                <div className="absolute inset-0 rounded-full border-4 border-primary-100"></div>
                <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary animate-spin"></div>
            </div>
            <p className="text-sm font-medium text-slate-500">Đang tải thông tin công ty...</p>
        </div>
    )

    if(isError || !data?.result) return <NotHasCompany/>

    return <HasCompany company={data?.result} />
}
