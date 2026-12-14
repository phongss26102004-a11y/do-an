import { FaHeart, FaLocationDot, FaRegHeart, FaSackDollar } from 'react-icons/fa6';
import { Job } from '../../types/job';
import { Link } from 'react-router-dom';
import { cn } from '../../utils/cn';
import useSavedJobs from '../../hooks/useStoredJobs';
import { SALARY } from '../../constants/salary';

interface JobItemProps {
    className?: string;
    job: Job;
}

const JobItem = ({className, job}: JobItemProps) => {
    const { savedJobs, saveJob, cancelSaveJob } = useSavedJobs()
    if (!job) return null;
    // Tin chua gan cong ty van hien thi (truoc day bi an nen ket qua tim kiem bao 1 nhung danh sach trong)
    const company = job.company
    const isSaved = savedJobs.some((savedJob) => savedJob === job.id)
    const location = (job.location || []).map((location, index) => {
        if(index < 2) return location
        if(index === 2) return "..."
        return null
    }).filter(item => item !== null).join(", ")

    return (
        <div className={cn(
                "job-item group relative flex flex-col justify-between gap-4 rounded-2xl bg-white p-4 ring-1 ring-slate-200/80 shadow-card hover:ring-primary-200 hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-300",
                className
            )}>
                    <div className="flex gap-3">
                        <Link to={company ? `/cong-ty/${company.id}` : `/viec-lam/${job.id}`} className="shrink-0">
                            <div className="company-logo size-16 rounded-xl p-1.5 bg-white ring-1 ring-slate-200/80 overflow-hidden">
                                {company?.logo_url ? (
                                    <img
                                        src={company.logo_url}
                                        alt={company.name}
                                        className="size-full object-contain"
                                        loading="lazy"/>
                                ) : (
                                    <div className="size-full flex items-center justify-center rounded-lg bg-slate-100 text-xl font-bold text-slate-400">
                                        {(company?.name || job.title || '?').charAt(0).toUpperCase()}
                                    </div>
                                )}
                            </div>
                        </Link>
                        <div className="job-item-title min-w-0 pr-8">
                            <h3>
                                <Link to={`/viec-lam/${job.id}`}>
                                    <strong className="job-title text-md font-semibold text-slate-900 group-hover:text-primary transition-colors line-clamp-2">{job.title}</strong>
                                </Link>
                            </h3>
                            {company ? (
                                <Link to={`/cong-ty/${company.id}`}>
                                    <span className="company-name mt-0.5 text-sm text-slate-500 hover:text-slate-700 line-clamp-1">{company.name}</span>
                                </Link>
                            ) : (
                                <span className="company-name mt-0.5 text-sm text-slate-400 italic line-clamp-1">Chưa cập nhật công ty</span>
                            )}
                        </div>
                    </div>
                    <div className="job-item-footer flex flex-wrap items-center gap-2">
                        <div className="job-salary inline-flex items-center gap-1.5 py-1 px-2.5 bg-emerald-50 text-emerald-700 rounded-lg text-[13px] font-semibold">
                            <FaSackDollar className="text-[11px]"/>
                            {SALARY.find(item => item.id == job.salary)?.name}
                        </div>
                        {location ? (
                            <div className="job-location inline-flex items-center gap-1.5 py-1 px-2.5 bg-slate-100 text-slate-600 rounded-lg text-[13px] font-medium max-w-full">
                                <FaLocationDot className="text-[11px] shrink-0"/>
                                <span className="truncate">{location}</span>
                            </div>
                        ) : null}
                    </div>
                    <button
                        className={cn(
                            "job-like absolute top-4 right-4 flex items-center justify-center size-9 rounded-full transition-all",
                            isSaved
                                ? "bg-rose-50 text-rose-500 hover:bg-rose-100"
                                : "bg-slate-100 text-slate-400 hover:bg-rose-50 hover:text-rose-500"
                        )}
                        aria-label={isSaved ? "Bỏ lưu việc làm" : "Lưu việc làm"}
                        onClick={(e) => {
                            e.preventDefault();
                            if (isSaved) {
                                cancelSaveJob(job.id)
                            } else {
                                saveJob(job.id)
                            }
                        } }
                    >
                        {isSaved ? <FaHeart /> : <FaRegHeart />}
                    </button>
                </div>
    )
}

export default JobItem;
