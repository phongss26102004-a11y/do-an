import { useParams } from "react-router-dom"
import Card from "../../shared/components/cards/Card"
import TrustedContent from "../../shared/components/trusted-content/TrustedContent"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { getProfile } from "../../shared/apis/profileApi"
import dayjs from "dayjs"
import { viewApi } from "../../shared/apis/applicantApi"
import { ReactNode, useEffect } from "react"
import { IconType } from "react-icons"
import { FaBriefcase, FaCircleExclamation, FaLocationDot, FaPhone, FaRegCalendar, FaRegEnvelope, FaRegUser } from "react-icons/fa6"
import { IoConstructOutline, IoDocumentTextOutline, IoFlagOutline, IoHeartOutline, IoLanguageOutline, IoPersonOutline, IoSchoolOutline, IoTrophyOutline } from "react-icons/io5"
import { BsBriefcase } from "react-icons/bs"

type SectionProps = {
    icon: IconType
    title: string
    content?: string
}

const Section = ({ icon: Icon, title, content }: SectionProps) => (
    <Card className="sm:p-6">
        <div className="flex items-center gap-3 mb-4">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-lg text-primary">
                <Icon />
            </span>
            <h3 className="font-semibold tracking-tight text-slate-900">{title}</h3>
        </div>
        <TrustedContent
            className="prose-sm"
            content={content ?? 'Không có.'}
        />
    </Card>
)

type InfoRowProps = {
    icon: IconType
    label: string
    children?: ReactNode
}

const InfoRow = ({ icon: Icon, label, children }: InfoRowProps) => (
    <div className="flex items-start gap-3">
        <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
            <Icon />
        </span>
        <div className="min-w-0">
            <p className="text-xs font-medium text-slate-400">{label}</p>
            <p className="font-medium text-slate-800 break-words">{children}</p>
        </div>
    </div>
)

const ApplicantDetails = () => {

    const { profileId } = useParams()
    const queryClient = useQueryClient()
    const { data, isLoading, isError } = useQuery({
        queryKey: ['profile', profileId],
        queryFn: () => getProfile(profileId!),
        enabled: !!profileId,
        retry: 0
    })

    const viewMutation = useMutation({
        mutationFn: viewApi,
        onSuccess: (data) => {
            if(data.result) queryClient.invalidateQueries({queryKey: ['applicants']})
        }
    })

    useEffect(() => {
        if(profileId)
            viewMutation.mutate(profileId)
    }, [profileId])

    return (
        <div className="flex flex-col gap-6 p-4 sm:p-6">
            {isLoading && (
                <Card>
                    <div className="flex flex-col items-center justify-center gap-3 py-12 text-center">
                        <div className="relative size-10">
                            <div className="absolute inset-0 rounded-full border-4 border-primary-100"></div>
                            <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary animate-spin"></div>
                        </div>
                        <p className="text-sm font-medium text-slate-500">Đang tải hồ sơ ứng viên...</p>
                    </div>
                </Card>
            )}
            {isError && (
                <Card>
                    <div className="flex flex-col items-center justify-center gap-3 py-12 text-center">
                        <span className="flex size-14 items-center justify-center rounded-2xl bg-rose-50 text-2xl text-rose-500"><FaCircleExclamation /></span>
                        <p className="font-medium text-slate-700">Có lỗi xảy ra, vui lòng thử lại sau!</p>
                    </div>
                </Card>
            )}
            {(!!data?.result && !isLoading && !isError) ? <>
                <Card className="relative overflow-hidden p-0 animate-fade-in-up">
                    <div className="relative h-28 bg-hero-gradient">
                        <div className="absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_at_right,black_30%,transparent_75%)]"></div>
                    </div>
                    <div className="px-5 sm:px-8 pb-6">
                        <div className="relative -mt-10 flex size-20 items-center justify-center rounded-2xl bg-brand-gradient text-3xl font-bold text-white ring-4 ring-white shadow-glow">
                            {(data.result.fullname || "?").charAt(0).toUpperCase()}
                        </div>
                        <div className="mt-4">
                            <p className="text-xs font-semibold uppercase tracking-wider text-primary">Hồ sơ ứng viên</p>
                            <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">{data.result.fullname}</h1>
                            {data.result.position ? (
                                <p className="mt-1 inline-flex items-center gap-2 text-slate-500">
                                    <FaBriefcase className="text-sm text-slate-400" /> {data.result.position}
                                </p>
                            ) : null}
                        </div>
                    </div>
                </Card>
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
                    <div className="flex flex-col gap-6 xl:sticky xl:top-22">
                        <Card className="sm:p-6">
                            <div className="flex items-center gap-3 mb-5">
                                <span className="h-5 w-1.5 rounded-full bg-brand-gradient"></span>
                                <h3 className="font-semibold tracking-tight text-slate-900">Thông tin cơ bản</h3>
                            </div>
                            <div className="flex flex-col gap-4">
                                <InfoRow icon={FaRegUser} label="Họ tên">{data.result.fullname}</InfoRow>
                                <InfoRow icon={FaRegEnvelope} label="Email">{data.result.email}</InfoRow>
                                <InfoRow icon={FaPhone} label="Số điện thoại">{data.result.phone}</InfoRow>
                                <InfoRow icon={FaRegCalendar} label="Ngày sinh">{dayjs(data.result.date_of_birth).format('DD/MM/YYYY')}</InfoRow>
                                <InfoRow icon={FaLocationDot} label="Địa chỉ">{data.result.address}</InfoRow>
                            </div>
                        </Card>
                        <Card className="sm:p-6">
                            <div className="flex items-center gap-3 mb-5">
                                <span className="h-5 w-1.5 rounded-full bg-brand-gradient"></span>
                                <h3 className="font-semibold tracking-tight text-slate-900">Thông tin ứng tuyển</h3>
                            </div>
                            <InfoRow icon={BsBriefcase} label="Vị trí ứng tuyển">{data.result.position}</InfoRow>
                        </Card>
                    </div>
                    <div className="flex flex-col gap-6 xl:col-span-2 min-w-0">
                        <Section icon={IoPersonOutline} title="Giới thiệu bản thân" content={data.result.introduction}/>
                        <Section icon={IoFlagOutline} title="Mục tiêu nghề nghiệp" content={data.result.career}/>
                        <Section icon={BsBriefcase} title="Kinh nghiệm" content={data.result.exp}/>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <Section icon={IoSchoolOutline} title="Trình độ học vấn" content={data.result.education}/>
                            <Section icon={IoTrophyOutline} title="Thành tích" content={data.result.achievement}/>
                            <Section icon={IoConstructOutline} title="Kỹ năng" content={data.result.skills}/>
                            <Section icon={IoLanguageOutline} title="Trình độ ngoại ngữ" content={data.result.language}/>
                            <Section icon={IoHeartOutline} title="Sở thích" content={data.result.hobbies}/>
                            <Section icon={IoDocumentTextOutline} title="Khác" content={data.result.other}/>
                        </div>
                    </div>
                </div>
            </> : <></>}
        </div>
    )
}

export default ApplicantDetails
