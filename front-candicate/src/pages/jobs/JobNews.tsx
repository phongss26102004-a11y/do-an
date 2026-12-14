import { FormEvent, useState } from "react"
import SmartFilter, { SmartFilterType } from "../../shared/components/filters/SmartFilter"
import JobItem from "../../shared/components/job/JobItem"
import Pagination from "../../shared/components/pagination/Pagination"
import { Link, useNavigate } from "react-router-dom"
import { FaArrowRight, FaBolt, FaBriefcase, FaBuilding, FaBuildingColumns, FaBullhorn, FaCalculator, FaComments, FaFire, FaHeadset, FaLaptopCode, FaMagnifyingGlass, FaRobot, FaTags, FaWandMagicSparkles } from "react-icons/fa6"
import { getJobs } from "../../shared/apis/jobApi"
import { JobFilterRequest } from "../../shared/types/job"
import { useQuery } from "@tanstack/react-query"
import StateMessage from "../../shared/components/state/StateMessage"

const TOP_CATEGORIES = [
    { label: "Kinh doanh - Bán hàng", icon: FaTags, tone: "bg-orange-50 text-orange-500 group-hover:bg-orange-500" },
    { label: "Marketing - PR - Quảng cáo", icon: FaBullhorn, tone: "bg-pink-50 text-pink-500 group-hover:bg-pink-500" },
    { label: "Chăm sóc khách hàng", icon: FaHeadset, tone: "bg-sky-50 text-sky-500 group-hover:bg-sky-500" },
    { label: "Nhân sự - Hành chính", icon: FaBriefcase, tone: "bg-amber-50 text-amber-500 group-hover:bg-amber-500" },
    { label: "Tài chính - Ngân hàng", icon: FaBuildingColumns, tone: "bg-emerald-50 text-emerald-500 group-hover:bg-emerald-500" },
    { label: "Công nghệ thông tin", icon: FaLaptopCode, tone: "bg-primary-50 text-primary group-hover:bg-primary" },
    { label: "Bất động sản - Xây dựng", icon: FaBuilding, tone: "bg-violet-50 text-violet-500 group-hover:bg-violet-500" },
    { label: "Kế toán - Kiểm toán", icon: FaCalculator, tone: "bg-teal-50 text-teal-500 group-hover:bg-teal-500" },
]

const HIGHLIGHTS = [
    { icon: FaBolt, label: "Việc làm cập nhật mỗi ngày" },
    { icon: FaRobot, label: "Phân tích CV bằng AI" },
    { icon: FaComments, label: "Trò chuyện trực tiếp với nhà tuyển dụng" },
]

const HERO_CARD_POSITIONS = ["left-0 top-[8%]", "right-0 top-[54%]", "left-4 bottom-[4%]"]

const POPULAR_KEYWORDS =["Java", "ReactJS", "Kế toán", "Marketing", "Sales", "Thực tập"]

const JobNews = () => {

    const navigate = useNavigate()
    const [keyword, setKeyword] = useState("")
    const [filter, setFilter] = useState<SmartFilterType>({
        type: "location",
        value: "Hà Nội"
    })
    const [currentPage, setCurrentPage] = useState(1)
    const { data, isLoading, isError } = useQuery({
        queryKey: ["jobs", currentPage, filter],
        queryFn: () => getJobs({
            page: currentPage - 1,
            sortBy: 'updatedAt',
            size: 6,
            direction: "desc",
        }, {
            [filter.type]: filter.value
        } as JobFilterRequest),
        staleTime: 1000 * 60 * 5,
        refetchOnWindowFocus: false,
        retry: 0,
    })

    const goToSearch = (search: string) => {
        const value = search.trim()
        navigate(value ? `/tim-viec-lam?search=${encodeURIComponent(value)}` : "/tim-viec-lam")
    }

    const handleSearch = (e: FormEvent) => {
        e.preventDefault()
        goToSearch(keyword)
    }

    return (
        <main>
            {/* HERO */}
            <section className="relative overflow-hidden bg-hero-gradient text-white">
                <div className="absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_75%)]"></div>
                <div className="pointer-events-none absolute -right-24 top-10 size-72 rounded-full bg-fuchsia-400/30 blur-3xl animate-float"></div>
                <div className="pointer-events-none absolute -left-20 bottom-0 size-72 rounded-full bg-sky-400/20 blur-3xl"></div>
                <div className="relative container mx-auto px-4 py-16 lg:py-24 lg:grid lg:grid-cols-[minmax(0,1fr)_380px] xl:grid-cols-[minmax(0,1fr)_440px] lg:items-center lg:gap-12">
                    <div>
                    <div className="max-w-3xl animate-fade-in-up">
                        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium ring-1 ring-white/20 backdrop-blur">
                            <FaWandMagicSparkles className="text-amber-300" />
                            Nền tảng tuyển dụng thông minh tích hợp AI
                        </span>
                        <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                            Tìm công việc mơ ước,
                            <br className="hidden sm:block" />
                            <span className="bg-linear-to-r from-amber-200 via-pink-200 to-sky-200 bg-clip-text text-transparent"> bứt phá sự nghiệp</span>
                        </h1>
                        <p className="mt-5 max-w-2xl text-base text-indigo-100 sm:text-lg">
                            Khám phá hàng nghìn cơ hội việc làm từ các doanh nghiệp uy tín. Tạo hồ sơ nổi bật và ứng tuyển chỉ với một cú nhấp chuột.
                        </p>
                        <form
                            onSubmit={handleSearch}
                            className="mt-8 flex flex-col gap-2 rounded-2xl bg-white p-2 shadow-2xl shadow-indigo-950/30 sm:flex-row sm:items-center"
                        >
                            <div className="flex flex-1 items-center gap-3 px-3">
                                <FaMagnifyingGlass className="text-slate-400" />
                                <input
                                    value={keyword}
                                    onChange={(e) => setKeyword(e.target.value)}
                                    placeholder="Vị trí, kỹ năng, tên công ty..."
                                    className="h-12 w-full bg-transparent text-base text-slate-800 placeholder:text-slate-400 outline-none"
                                />
                            </div>
                            <button
                                type="submit"
                                className="flex h-12 items-center justify-center gap-2 rounded-xl bg-brand-gradient px-7 font-semibold text-white shadow-glow hover:brightness-110 transition-all"
                            >
                                Tìm việc ngay
                                <FaArrowRight className="text-sm" />
                            </button>
                        </form>
                        <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
                            <span className="text-indigo-200">Từ khóa phổ biến:</span>
                            {POPULAR_KEYWORDS.map(item => (
                                <button
                                    key={item}
                                    type="button"
                                    onClick={() => goToSearch(item)}
                                    className="rounded-full bg-white/10 px-3 py-1 text-white ring-1 ring-white/15 hover:bg-white/20 transition-colors"
                                >
                                    {item}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:hidden">
                        {HIGHLIGHTS.map(({ icon: Icon, label }) => (
                            <div key={label} className="flex items-center gap-3 rounded-2xl bg-white/10 p-4 ring-1 ring-white/15 backdrop-blur">
                                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/15">
                                    <Icon className="text-amber-200" />
                                </span>
                                <p className="text-sm font-medium">{label}</p>
                            </div>
                        ))}
                    </div>
                    </div>
                    <div aria-hidden className="relative hidden lg:block h-[440px]">
                        <div className="absolute inset-6 rounded-full bg-white/5 ring-1 ring-white/15"></div>
                        <div className="absolute inset-20 rounded-full bg-white/5 ring-1 ring-white/10"></div>
                        <div className="absolute right-[12%] top-[18%] flex size-28 items-center justify-center rounded-[2rem] bg-white/15 ring-1 ring-white/30 backdrop-blur-xl shadow-2xl shadow-indigo-950/40 rotate-6">
                            <FaBriefcase className="text-5xl text-white" />
                        </div>
                        {HIGHLIGHTS.map(({ icon: Icon, label }, index) => (
                            <div
                                key={label}
                                className={`absolute flex items-center gap-3 rounded-2xl bg-white/95 p-3 pr-4 text-slate-800 shadow-2xl shadow-indigo-950/30 animate-float ${HERO_CARD_POSITIONS[index]}`}
                                style={{ animationDelay: `${index * 1.5}s` }}
                            >
                                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white">
                                    <Icon />
                                </span>
                                <p className="max-w-44 text-sm font-semibold leading-snug">{label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* JOBS */}
            <section className="container mx-auto px-4 -mt-6 relative">
                <div className="rounded-3xl bg-white p-5 sm:p-8 shadow-card ring-1 ring-slate-200/70">
                    <div className="flex flex-wrap items-end justify-between gap-3">
                        <div>
                            <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-500">
                                <FaFire /> Đang tuyển gấp
                            </p>
                            <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Việc làm tốt nhất</h2>
                        </div>
                        <Link to="/tim-viec-lam" className="group inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-700">
                            Xem tất cả
                            <FaArrowRight className="text-xs transition-transform group-hover:translate-x-1" />
                        </Link>
                    </div>
                    <SmartFilter value={filter} onFilterChange={setFilter} />
                    <StateMessage
                        loading={isLoading}
                        error={isError}
                        empty={data?.result.jobs.length === 0}
                        emptyText="Không tìm thấy công việc nào."
                    />
                    <div className="job-container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {data?.result.jobs.map(job  =>
                            <JobItem
                                job={job}
                                key={job.id}
                                className="w-full"
                            />
                        )}
                    </div>
                    <Pagination currentPage={currentPage} totalPages={data?.result.totalPages!} onPageChange={setCurrentPage} />
                </div>
            </section>

            {/* CATEGORIES */}
            <section className="container mx-auto px-4 mt-16">
                <div className="text-center mb-8">
                    <p className="text-sm font-semibold uppercase tracking-wider text-primary">Khám phá</p>
                    <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Top ngành nghề nổi bật</h2>
                    <p className="mt-2 text-slate-500">Chọn lĩnh vực phù hợp và bắt đầu hành trình sự nghiệp của bạn</p>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {TOP_CATEGORIES.map(({ label, icon: Icon, tone }) => (
                        <Link to="/tim-viec-lam" key={label} className="group">
                            <div className="flex h-full flex-col items-center rounded-2xl bg-white p-6 text-center ring-1 ring-slate-200/70 shadow-card hover:-translate-y-1 hover:shadow-card-hover transition-all duration-300">
                                <div className={`mb-4 flex size-16 items-center justify-center rounded-2xl transition-colors duration-300 group-hover:text-white ${tone}`}>
                                    <Icon className="text-2xl" />
                                </div>
                                <p className="font-semibold text-slate-800 line-clamp-2 sm:line-clamp-1">{label}</p>
                                <span className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-slate-400 group-hover:text-primary transition-colors">
                                    Xem việc làm <FaArrowRight className="text-[10px]" />
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="container mx-auto px-4 mt-16">
                <div className="relative overflow-hidden rounded-3xl bg-brand-gradient px-6 py-10 sm:px-12 sm:py-14 text-white">
                    <div className="absolute inset-0 bg-grid-pattern opacity-60"></div>
                    <div className="pointer-events-none absolute -right-10 -top-10 size-64 rounded-full bg-white/10 blur-2xl"></div>
                    <div className="relative flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
                        <div className="max-w-2xl">
                            <h3 className="text-2xl font-bold sm:text-3xl">CV của bạn đã đủ nổi bật?</h3>
                            <p className="mt-2 text-indigo-100">
                                Để AI phân tích CV, chỉ ra điểm mạnh, điểm cần cải thiện và gợi ý cách tối ưu hồ sơ để thu hút nhà tuyển dụng.
                            </p>
                        </div>
                        <Link
                            to="/phan-tich-cv"
                            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-primary shadow-lg hover:bg-indigo-50 transition-colors"
                        >
                            <FaRobot /> Phân tích CV miễn phí
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    )
}

export default JobNews
