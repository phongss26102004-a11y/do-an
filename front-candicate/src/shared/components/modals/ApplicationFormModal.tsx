import { Modal, Select } from "antd"
import useApplicationFormModal from "../../hooks/useApplicationFormModal"
import { FaCircleExclamation, FaPaperPlane, FaRegIdBadge, FaSpinner, FaTriangleExclamation } from "react-icons/fa6"
import { useState } from "react"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { getAllProfiles } from "../../apis/profileApi"
import { apply } from "../../apis/applyApi"
import { ApiResponse } from "../../types/apiResponse"
import { toast } from "react-toastify"
import { RecruitmentDetails } from "../../types/recruitmentDetails"
import { cn } from "../../utils/cn"
import useAuth from "../../hooks/useAuth"
import StateMessage from "../state/StateMessage"

const ApplicationFormModal = () => {

    const { isAuthenticated } = useAuth()
    const { open, jobId, jobTitle, closeApplicationForm } = useApplicationFormModal()
    const [selectedProfile, setSelectedProfile] = useState<string>('')
    const [status, setStatus] = useState<'error' | ''>('')
    const queryClient = useQueryClient()
    const { data, isLoading, isError } = useQuery({
        queryKey: ['all-profiles'],
        queryFn: getAllProfiles,
        enabled: isAuthenticated,
        retry: 0
    })

    const applyMutation = useMutation<ApiResponse<Boolean>, Error, RecruitmentDetails>({
        mutationFn: apply,
        onSuccess: (data) => {
            queryClient.setQueryData(['is-applied', jobId], data)
            queryClient.invalidateQueries({queryKey: ['applied-jobs']})
            toast.success(data.message ?? 'Ứng tuyển thành công!')
            closeApplicationForm()
        }
    })

    const handleSubmit = () => {
        setStatus(selectedProfile ? '' : 'error')
        if(selectedProfile) applyMutation.mutate({
            job_id: jobId,
            profile_id: selectedProfile
        } as RecruitmentDetails)
    }

    return (
        <Modal
            open={open}
            onCancel={closeApplicationForm}
            centered
            width={520}
            title={
                <div className="flex items-start gap-3 pr-6">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-glow">
                        <FaPaperPlane />
                    </span>
                    <div className="min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Ứng tuyển</p>
                        <h1 className="text-slate-900 font-bold text-lg leading-snug line-clamp-2">{jobTitle}</h1>
                    </div>
                </div>
            }
            footer={
                <div className="flex items-center gap-3 pt-2">
                    <button
                        className="px-5 h-12 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl transition-colors"
                        onClick={closeApplicationForm}
                    >Hủy</button>
                    <button
                        className={cn(
                            "flex items-center justify-center gap-2 px-5 h-12 bg-brand-gradient text-white font-semibold rounded-xl grow shadow-glow hover:brightness-110 transition-all",
                            applyMutation.isPending ? 'opacity-50 cursor-progress' : ''
                        )}
                        onClick={handleSubmit}
                        disabled={applyMutation.isPending}
                    >
                        {applyMutation.isPending ? <FaSpinner className="animate-spin" /> : <FaPaperPlane />}
                        Nộp hồ sơ ứng tuyển
                    </button>
                </div>
            }
        >
            <div className="mt-5 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200/70">
                <h3
                    className="font-semibold text-slate-900 flex items-center gap-2.5 mb-3"
                >
                    <span className="flex size-8 items-center justify-center rounded-lg bg-primary-50 text-primary ring-1 ring-primary-100">
                        <FaRegIdBadge />
                    </span>
                    Chọn hồ sơ để ứng tuyển
                </h3>
                {(isLoading || isError) && (
                    <StateMessage loading={isLoading} error={isError} />
                )}
                {data?.result.length === 0 && (
                    <p className="flex items-center gap-2 rounded-xl bg-amber-50 px-4 py-3 text-sm font-medium text-amber-800 ring-1 ring-amber-200/70">
                        <FaTriangleExclamation className="shrink-0 text-amber-500" />
                        Vui lòng tạo hồ sơ trước khi ứng tuyển!
                    </p>
                )}
                {(data?.result && data?.result.length > 0) ? <form action="">
                    <div className="">
                        <label></label>
                        <Select
                            className="w-full"
                            size="large"
                            placeholder="Chọn hồ sơ để ứng tuyển"
                            status={status}
                            value={selectedProfile}
                            onChange={(value) => setSelectedProfile(value)}
                            loading={isLoading}
                            options={data?.result.map(item => ({
                                label: item.name,
                                value: item.id
                            }))}
                        />
                        {status === 'error' && (
                            <p className="mt-2 flex items-center gap-1.5 text-sm text-rose-500">
                                <FaCircleExclamation className="shrink-0" />
                                Vui lòng chọn hồ sơ để ứng tuyển
                            </p>
                        )}
                    </div>
                </form> : <></>}
            </div>
        </Modal>
    )
}

export default ApplicationFormModal
