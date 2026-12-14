import Pagination from "../pagination/Pagination"

type RecruitmentNewsProps = {
}

const RecruitmentNews = ({ }: RecruitmentNewsProps) => {

    return (
        <div className="w-full surface-card p-6">
            <h2 className="flex items-center gap-3 text-lg font-bold text-slate-900 mb-4"><span className="h-6 w-1.5 rounded-full bg-brand-gradient"></span>Tuyển dụng</h2>
            <Pagination
                currentPage={1}
                totalPages={3}
                onPageChange={() => {}}
            />
        </div>
    )
}

export default RecruitmentNews