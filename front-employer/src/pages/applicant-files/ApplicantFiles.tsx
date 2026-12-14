import { Select } from "antd";
import Card from "../../shared/components/cards/Card";
import { Link, useSearchParams } from "react-router-dom";
import RejectModal from "../../shared/components/modals/RejectModal";
import { useState } from "react";
import AcceptModal from "../../shared/components/modals/AcceptModal";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { allJobsApi } from "../../shared/apis/jobApi";
import Pagination from "../../shared/components/pagination/Pagination";
import { confirmApi, getProfiles, rejectApi } from "../../shared/apis/applicantApi";
import { toast } from "react-toastify";
import StateBox from "../job/created-jobs/StateBox";
import { cn } from "../../shared/utils/cn";
import { FaBriefcase, FaCheck, FaPhone, FaRegEnvelope, FaRegEye, FaRegFolderOpen, FaRegUser, FaXmark } from "react-icons/fa6";

const CLOSE_VALUE = {
    open: false,
    profile_id: "",
    profile_name: ""
}

const actionButton = "inline-flex items-center gap-2 h-9 px-3.5 rounded-lg text-sm font-semibold whitespace-nowrap transition-colors"
const chip = "inline-flex items-center gap-1.5 shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1"

export default function ApplicantFiles() {

    const [searchParams, setSearchParams] = useSearchParams()
    const [job, setJob] = useState(searchParams.get('job') || '')
    const [openReject, setOpenReject] = useState(CLOSE_VALUE)
    const [openAccept, setOpenAccept] = useState(CLOSE_VALUE)
    const [page, setPage] = useState(1)
    const queryClient = useQueryClient()
    const { data: jobData, isLoading: jobLoading } = useQuery({
        queryKey: ['all-jobs'],
        queryFn: allJobsApi,
        retry: 0,
    })

    const { data: applicantsData, isLoading, isError } = useQuery({
        queryKey: ['applicants', job, page],
        queryFn: () => getProfiles({
            job,
            page: page - 1,
            size: 6,
            direction: 'desc',
            sortBy: 'applicationDate'
        }),
        retry: 0
    })

    const handleSelectChange = (value: string) => {
        if (value === "all") {
            searchParams.delete("job")
            setJob('')
        } else {
            searchParams.set("job", value)
            setJob(value)
        }
        setPage(1)
        setSearchParams(searchParams)
    }

    const rejectMutation = useMutation({
        mutationFn: ({id, feedback} : {id: string, feedback: string}) => rejectApi(id, {feedback}),
        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['applicants', job, page] })
            setOpenReject(CLOSE_VALUE)
            toast.success(data.message ?? 'Cập nhật thành công!')
        },
    })

    const acceptMutation = useMutation({
        mutationFn: (id: string) => confirmApi(id),
        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['applicants', job, page] })
            setOpenAccept(CLOSE_VALUE)
            toast.success(data.message ?? 'Cập nhật thành công!')
        }
    })

    const handleReject = (reason: string) => {
        rejectMutation.mutate({
            id: openReject.profile_id,
            feedback: reason
        })
    }

    const handleAccept = () => {
        acceptMutation.mutate(openAccept.profile_id)
    }

    return (
        <>
            <Card className="mx-4 sm:mx-6 mt-6 mb-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div>
                    <h1 className="text-xl font-bold tracking-tight text-slate-900">Hồ sơ ứng tuyển</h1>
                    <p className="text-sm text-slate-500">Xem và xử lý hồ sơ ứng viên đã ứng tuyển vào tin của bạn</p>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 w-full lg:w-auto">
                    <label htmlFor="filter-job" className="text-sm text-slate-500 whitespace-nowrap">Tin tuyển dụng:</label>
                    <Select
                        id="filter-job"
                        className="w-full lg:w-80"
                        showSearch
                        placeholder="Chọn tin ứng tuyển"
                        value={job || "all"}
                        onChange={handleSelectChange}
                        loading={jobLoading}
                        options={[
                            { value: "all", label: "Tất cả" },
                            ...jobData?.result.map(item => ({
                                value: item.id,
                                label: item.title
                            })) ?? []
                        ]}
                    />
                </div>
            </Card>
            <StateBox
                loading={isLoading}
                error={isError}
            />
            {(applicantsData?.result.totalItems === 0) ? <Card className="mx-4 sm:mx-6 my-4">
                <div className="flex flex-col items-center justify-center gap-3 py-10 text-center">
                    <span className="flex size-14 items-center justify-center rounded-2xl bg-primary-50 text-2xl text-primary"><FaRegFolderOpen/></span>
                    <p className="font-medium text-slate-600">Chưa tìm thấy ứng viên.</p>
                </div>
            </Card> : <></>}
            {applicantsData?.result?.profiles.map(applicant => {
                const profile = applicant.profileResponse
                const details = applicant.recruitmentDetailsResponse
                const initial = (profile.fullname || profile.name || "?").charAt(0).toUpperCase()

                return (
                    <Card key={details.id} className="mx-4 sm:mx-6 my-4 hover:shadow-card-hover transition-shadow duration-300">
                        <div className="group flex flex-col lg:flex-row lg:items-center gap-4 justify-between">
                            <div className="flex min-w-0 gap-4">
                                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient text-lg font-bold text-white shadow-glow">
                                    {initial}
                                </span>
                                <div className="min-w-0">
                                    <div className="flex flex-wrap items-center gap-2 mb-1">
                                        <Link
                                            to={`/profile/${profile.id}`}
                                            className="font-semibold text-lg text-slate-900! line-clamp-1 hover:text-primary! transition-colors"
                                        >
                                            {profile.name}
                                        </Link>
                                        {details.viewed ? (
                                            <span className={cn(chip, "bg-slate-100 text-slate-500 ring-slate-200")}>
                                                <FaRegEye className="text-[11px]" /> Đã xem
                                            </span>
                                        ) : (
                                            <span className={cn(chip, "bg-sky-50 text-sky-700 ring-sky-200")}>
                                                <span className="size-1.5 rounded-full bg-sky-500 animate-pulse"></span> Chưa xem
                                            </span>
                                        )}
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-sm text-slate-500">
                                        <p className="inline-flex min-w-0 items-center gap-2"><FaRegUser className="shrink-0 text-slate-400" /><span className="truncate">{profile.fullname}</span></p>
                                        <p className="inline-flex min-w-0 items-center gap-2"><FaBriefcase className="shrink-0 text-slate-400" /><span className="truncate">{profile.position}</span></p>
                                        <p className="inline-flex min-w-0 items-center gap-2"><FaRegEnvelope className="shrink-0 text-slate-400" /><span className="truncate">{profile.email}</span></p>
                                        <p className="inline-flex min-w-0 items-center gap-2"><FaPhone className="shrink-0 text-slate-400" /><span className="truncate">{profile.phone}</span></p>
                                    </div>
                                </div>
                            </div>
                            <div className="flex flex-wrap items-center gap-2 lg:justify-end lg:shrink-0">
                                <Link
                                    to={`/profile/${profile.id}`}
                                    className={cn(actionButton, "bg-sky-50 text-sky-700! hover:bg-sky-100")}
                                >
                                    <FaRegEye /> Xem hồ sơ
                                </Link>
                                {details.status === 0 &&
                                    <>
                                        <button
                                            className={cn(actionButton, "bg-rose-50 text-rose-600 hover:bg-rose-100")}
                                            onClick={() => setOpenReject({
                                                open: true,
                                                profile_id: details.id,
                                                profile_name: profile.name
                                            })}
                                        >
                                            <FaXmark /> Từ chối
                                        </button>
                                        <button
                                            className={cn(actionButton, "bg-primary-50 text-primary-700 hover:bg-primary-100")}
                                            onClick={() => setOpenAccept({
                                                open: true,
                                                profile_id: details.id,
                                                profile_name: profile.name
                                            })}
                                        >
                                            <FaCheck /> Chấp nhận
                                        </button>
                                    </>
                                }
                                {details.status === 1 && (
                                    <span className={cn(chip, "py-1 bg-emerald-50 text-emerald-700 ring-emerald-200")}>
                                        <FaCheck className="text-[11px]" /> Đã nhận hồ sơ
                                    </span>
                                )}
                                {details.status === 2 && (
                                    <span className={cn(chip, "py-1 bg-rose-50 text-rose-600 ring-rose-200")}>
                                        <FaXmark className="text-[11px]" /> Đã từ chối
                                    </span>
                                )}
                            </div>
                        </div>
                    </Card>
                )
            })}
            <Pagination
                currentPage={page}
                totalPages={applicantsData?.result?.totalPages || 0}
                onPageChange={setPage}
            />
            <RejectModal
                open={openReject.open}
                onClose={() => setOpenReject(CLOSE_VALUE)}
                onSubmit={handleReject}
                profile_name={openReject.profile_name}
                loading={rejectMutation.isPending}
            />
            <AcceptModal
                open={openAccept.open}
                onClose={() => setOpenAccept(CLOSE_VALUE)}
                onSubmit={handleAccept}
                profile_name={openAccept.profile_name}
                loading={acceptMutation.isPending}
            />
        </>

    )
}
