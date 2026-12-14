import { Link } from "react-router-dom"
import { useQuery } from "@tanstack/react-query"
import { FaHeart, FaMagnifyingGlass } from "react-icons/fa6"
import useSavedJobs from "../../shared/hooks/useStoredJobs"
import { getJob } from "../../shared/apis/jobApi"
import JobItem from "../../shared/components/job/JobItem"
import { Job } from "../../shared/types/job"
import PageHeader from "../../shared/components/layout/PageHeader"
import StateMessage from "../../shared/components/state/StateMessage"

const SavedJobs = () => {

    const { savedJobs } = useSavedJobs()

    // Lay chi tiet tung tin da luu (API cong khai); tin da bi xoa thi bo qua
    const { data: jobs = [], isLoading } = useQuery({
        queryKey: ['saved-jobs', savedJobs],
        queryFn: async () => {
            const results = await Promise.allSettled(savedJobs.map(id => getJob(id)))
            return results
                .map(r => r.status === 'fulfilled' ? r.value.result : null)
                .filter((job): job is Job => !!job)
        },
        enabled: savedJobs.length > 0,
    })

    return (
        <main className="container mx-auto py-8 px-4">
            <section className="w-full">
                <PageHeader
                    icon={FaHeart}
                    title="Việc làm đã lưu"
                    description="Danh sách các công việc bạn quan tâm"
                />
                {savedJobs.length === 0 ? (
                    <div className="surface-card py-6">
                        <StateMessage
                            empty
                            emptyText="Bạn chưa lưu công việc nào!"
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
                ) : isLoading ? (
                    <div className="surface-card py-6">
                        <StateMessage loading loadingText="Đang tải việc làm đã lưu..." />
                    </div>
                ) : (
                    <div className="job-container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {jobs.map(job => (
                            <JobItem key={job.id} job={job} />
                        ))}
                    </div>
                )}
            </section>
        </main>
    )
}

export default SavedJobs
