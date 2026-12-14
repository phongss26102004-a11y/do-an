import { FaBusinessTime, FaClock, FaDiceD6, FaHeart, FaLocationDot, FaMedal, FaPaperPlane, FaRegHeart, FaSackDollar, FaUpRightFromSquare, FaUserGroup } from "react-icons/fa6"
import { Link, useParams } from "react-router-dom"
import { ReactNode } from "react"
import { IconType } from "react-icons"
import useApplicationFormModal from "../../shared/hooks/useApplicationFormModal"
import ApplicationFormModal from "../../shared/components/modals/ApplicationFormModal"
import useSavedJobs from "../../shared/hooks/useStoredJobs"
import { useQuery } from "@tanstack/react-query"
import { getJob } from "../../shared/apis/jobApi"
import { EXP } from "../../shared/constants/exp"
import dayjs from "dayjs"
import TrustedContent from "../../shared/components/trusted-content/TrustedContent"
import { COMPANY_FIELDS } from "../../shared/constants/companyField"
import { RANKS } from "../../shared/constants/rank"
import { SALARY } from "../../shared/constants/salary"
import { isAppliedByJobId } from "../../shared/apis/applyApi"
import useAuth from "../../shared/hooks/useAuth"
import { FORM_OF_WORK } from "../../shared/constants/formOfWork"
import StateMessage from "../../shared/components/state/StateMessage"
import { cn } from "../../shared/utils/cn"

const SectionTitle = ({ children }: { children: ReactNode }) => (
    <h2 className="flex items-center gap-3 text-lg font-bold text-slate-900 mb-3">
        <span className="h-6 w-1.5 rounded-full bg-brand-gradient"></span>
        {children}
    </h2>
)

const InfoRow = ({ icon: Icon, label, value }: { icon: IconType, label: string, value?: ReactNode }) => (
    <div className="flex items-center gap-3">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary">
            <Icon />
        </span>
        <div className="min-w-0">
            <p className="text-xs text-slate-500">{label}</p>
            <p className="font-semibold text-slate-900">{value}</p>
        </div>
    </div>
)

const JobDetails = () => {

    const { jobId } = useParams()
    const { isAuthenticated } = useAuth()
    const { openApplicationForm } = useApplicationFormModal()
    const { savedJobs, saveJob, cancelSaveJob } = useSavedJobs()
    const { data, isLoading, isError } = useQuery({
        queryKey: ["job", jobId],
        queryFn: () => getJob(jobId!),
        enabled: !!jobId,
        refetchOnWindowFocus: false,
        retry: false
    })

    const { data: isApplyData } = useQuery({
        queryKey: ['is-applied', jobId],
        queryFn: () => isAppliedByJobId(jobId!),
        enabled: !!jobId && isAuthenticated,
        retry: 0
    })

    const isSaved = savedJobs.some(job => job === jobId)
    const deadline = data?.result ? dayjs(data.result.deadline).format("DD/MM/YYYY") : ""

    const handleOpenApplicationForm = () => {
        openApplicationForm(jobId!, data?.result.title!)
    }

    const toggleSaveJob = () => {
        if (isSaved) {
            cancelSaveJob(jobId!)
        } else {
            saveJob(jobId!)
        }
    }

    const ActionButtons = ({ className }: { className?: string }) => (
        <div className={cn("flex items-center gap-3", className)}>
            <button
                className="flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-brand-gradient text-white font-semibold grow shadow-glow hover:brightness-110 transition-all"
                onClick={handleOpenApplicationForm}
            >
                <FaPaperPlane />
                Ứng tuyển {isApplyData?.result ? 'lại' : 'ngay'}
            </button>
            <button
                className={cn(
                    "flex items-center justify-center gap-2 h-12 px-5 rounded-xl font-semibold w-max ring-1 transition-colors",
                    isSaved
                        ? "bg-rose-50 text-rose-600 ring-rose-200 hover:bg-rose-100"
                        : "bg-white text-slate-700 ring-slate-200 hover:text-primary hover:ring-primary-300 hover:bg-primary-50"
                )}
                onClick={toggleSaveJob}
            >
                {isSaved ? <FaHeart /> : <FaRegHeart />}
                {isSaved ? "Đã lưu" : "Lưu tin"}
            </button>
        </div>
    )

    return (
        <main className="container mx-auto py-8 px-4">
            {(isLoading || isError) && (
                <div className="surface-card">
                    <StateMessage loading={isLoading} error={isError}/>
                </div>
            )}
            {!!data?.result ? <div className="flex flex-col lg:flex-row gap-6 items-start">
                <div className="flex flex-col gap-6 w-full lg:w-2/3">
                    <div className="relative overflow-hidden surface-card p-6">
                        <div className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-primary-100/60 blur-2xl"></div>
                        <div className="relative">
                            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-5 text-slate-900">
                                {data?.result.title}
                            </h1>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
                                <InfoRow icon={FaSackDollar} label="Thu nhập" value={SALARY.find(item => item.id == data.result.salary)?.name}/>
                                <InfoRow icon={FaLocationDot} label="Địa điểm" value={data?.result.location?.join(", ")}/>
                                <InfoRow icon={FaBusinessTime} label="Kinh nghiệm" value={EXP.find(item => item.id == data?.result.exp)?.name}/>
                            </div>
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-5 text-sm font-medium text-amber-700 bg-amber-50 ring-1 ring-amber-200/70 rounded-lg">
                                <FaClock/>
                                Hạn nộp hồ sơ: {deadline}
                            </div>
                            <ActionButtons />
                        </div>
                    </div>
                    <div className="surface-card p-6">
                        <h2 className="text-xl font-bold tracking-tight mb-5 text-slate-900">
                            Chi tiết tin tuyển dụng
                        </h2>
                        <div className="space-y-6">
                            <div>
                                <SectionTitle>Mô tả công việc</SectionTitle>
                                <TrustedContent content={data?.result.description}/>
                            </div>
                            <div>
                                <SectionTitle>Yêu cầu ứng viên</SectionTitle>
                                <TrustedContent content={data?.result.requirement}/>
                            </div>
                            <div>
                                <SectionTitle>Quyền lợi</SectionTitle>
                                <TrustedContent content={data?.result.benefit}/>
                            </div>
                            <div>
                                <SectionTitle>Thu nhập</SectionTitle>
                                <TrustedContent content={data?.result.salary_details}/>
                            </div>
                            <div>
                                <SectionTitle>Địa điểm làm việc</SectionTitle>
                                <TrustedContent content={data?.result.location_details}/>
                            </div>
                            <div>
                                <SectionTitle>Cách thức ứng tuyển</SectionTitle>
                                <p className="text-slate-700">Ứng viên nộp hồ sơ trực tuyến bằng cách bấm <span className="font-semibold text-primary">Ứng tuyển ngay</span> dưới đây.</p>
                                <p className="mt-2 text-sm text-slate-500">Hạn nộp hồ sơ: <span className="font-semibold text-slate-700">{deadline}</span></p>
                            </div>
                        </div>
                        <ActionButtons className="mt-6 pt-6 border-t border-slate-100" />
                    </div>
                </div>
                <div className="flex flex-col gap-6 w-full lg:w-1/3 lg:sticky lg:top-24">
                    <div className="surface-card p-6">
                        <div className="flex items-center gap-4 mb-5">
                            <div className="p-2 rounded-2xl bg-white ring-1 ring-slate-200 size-20 shrink-0">
                                <img
                                    src={data?.result.company?.logo_url}
                                    alt={data?.result.company?.name}
                                    className="size-full object-contain"
                                />
                            </div>
                            <p className="text-slate-900 font-bold text-lg leading-snug line-clamp-3">{data?.result.company?.name}</p>
                        </div>
                        <div className="space-y-3 text-sm">
                            <div className="flex gap-3">
                                <p className="text-slate-500 flex gap-2 items-center w-28 shrink-0"><FaUserGroup className="text-slate-400"/> Quy mô</p>
                                <p className="text-slate-800 font-medium">{data?.result.company?.size} nhân viên</p>
                            </div>
                            <div className="flex gap-3">
                                <p className="text-slate-500 flex gap-2 items-center w-28 shrink-0"><FaDiceD6 className="text-slate-400"/> Lĩnh vực</p>
                                <p className="text-slate-800 font-medium">{data?.result.company?.fields?.map(f => COMPANY_FIELDS.find(item => item.id == f)?.name).join(", ")}</p>
                            </div>
                            <div className="flex gap-3">
                                <p className="text-slate-500 flex gap-2 items-start w-28 shrink-0"><FaLocationDot className="text-slate-400 mt-0.5"/> Địa điểm</p>
                                <p className="text-slate-800 font-medium">{data?.result.company?.address}</p>
                            </div>
                        </div>
                        <Link
                            to={`/cong-ty/${data?.result.company?.id}`}
                            className="mt-5 flex items-center justify-center gap-2 h-11 rounded-xl bg-primary-50 font-semibold text-primary hover:bg-primary-100 transition-colors"
                        >
                            Xem trang công ty <FaUpRightFromSquare className="text-xs" />
                        </Link>
                    </div>
                    <div className="surface-card p-6">
                        <h2 className="font-bold text-lg text-slate-900 mb-4">Thông tin chung</h2>
                        <div className="space-y-4">
                            <InfoRow icon={FaMedal} label="Cấp bậc" value={RANKS.find(item => item.id == data?.result.rank)?.name}/>
                            <InfoRow icon={FaUserGroup} label="Số lượng tuyển" value={`${data?.result.number_of_recruits} người`}/>
                            <InfoRow icon={FaBusinessTime} label="Hình thức làm việc" value={FORM_OF_WORK.find(item => item.id == data?.result.form_of_work)?.name}/>
                        </div>
                    </div>
                </div>
            </div> : <></>}
            <ApplicationFormModal/>
        </main>
    )
}

export default JobDetails
