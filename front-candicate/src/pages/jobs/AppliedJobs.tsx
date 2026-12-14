import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "react-toastify"
import { useState } from "react"
import { Link } from "react-router-dom"
import { FaBriefcase, FaMagnifyingGlass } from "react-icons/fa6"
import { getAppliedJobs, withdrawApi } from "../../shared/apis/applyApi"
import AppliedJobItem from "../../shared/components/job/AppliedJobItem"
import Pagination from "../../shared/components/pagination/Pagination"
import PageHeader from "../../shared/components/layout/PageHeader"
import StateMessage from "../../shared/components/state/StateMessage"

const AppliedJobs = () => {

    const [page, setPage] = useState(1)
    const { data, isLoading, isError } = useQuery({
        queryKey: ['applied-jobs', page],
        queryFn: () => getAppliedJobs({
            page: page - 1,
            size: 6,
            sortBy: 'applicationDate',
            direction: 'desc'
        }),
        retry: 0
    })

    const queryClient = useQueryClient()
    const withdraw = useMutation({
        mutationFn: withdrawApi,
        onSuccess: () => {
            toast.success('Đã rút hồ sơ ứng tuyển!')
            queryClient.invalidateQueries({ queryKey: ['applied-jobs'] })
        },
    })

    return (
        <main className="container mx-auto py-8 px-4">
            <section className="w-full">
                <PageHeader
                    icon={FaBriefcase}
                    title="Việc làm đã ứng tuyển"
                    description="Theo dõi trạng thái các hồ sơ bạn đã gửi"
                />
                {(isLoading || isError) && (
                    <div className="surface-card">
                        <StateMessage loading={isLoading} error={isError} />
                    </div>
                )}
                {(data?.result.totalItems === 0) ? (
                    <div className="surface-card py-6">
                        <StateMessage
                            empty
                            emptyText="Bạn chưa ứng tuyển công việc nào!"
                            emptyAction={
                                <Link
                                    to="/tim-viec-lam"
                                    className="mt-2 inline-flex items-center gap-2 px-5 h-11 bg-brand-gradient text-white font-semibold rounded-xl shadow-glow hover:brightness-110 transition-all">
                                        <FaMagnifyingGlass className="text-sm" />
                                        Tìm việc ngay
                                </Link>
                            }
                        />
                    </div>
                ) : (
                    <div className="flex flex-col gap-4">
                        {data?.result.appliedJobs.length === 0 && (
                            <div className="surface-card">
                                <StateMessage empty emptyText="Không tìm thấy dữ liệu!" />
                            </div>
                        )}
                        {data?.result.appliedJobs.map(item => (
                            <AppliedJobItem
                                key={item.recruitmentDetails.id}
                                data={item}
                                onWithdraw={(id) => withdraw.mutate(id)}
                                withdrawing={withdraw.isPending}
                            />
                        ))}
                    </div>
                )}
                <Pagination
                    currentPage={page}
                    totalPages={data?.result?.totalPages || 0}
                    onPageChange={setPage}
                />
            </section>
        </main>
    )
}

export default AppliedJobs
