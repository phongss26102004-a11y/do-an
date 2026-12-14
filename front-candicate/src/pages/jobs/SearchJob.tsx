import { Form, Input, Select } from "antd"
import { CATEGORIES } from "../../shared/constants/category"
import { FORM_OF_WORK } from "../../shared/constants/formOfWork"
import { RANKS } from "../../shared/constants/rank"
import { EXP } from "../../shared/constants/exp"
import { SALARY } from "../../shared/constants/salary"
import { JOB_FIELDS } from "../../shared/constants/jobField"
import { COMPANY_FIELDS } from "../../shared/constants/companyField"
import { CITIES } from "../../shared/constants/city"
import Pagination from "../../shared/components/pagination/Pagination"
import { JobFilterRequest } from "../../shared/types/job"
import { useState } from "react"
import { useSearchParams } from "react-router-dom"
import { FaMagnifyingGlass } from "react-icons/fa6"
import { useQuery } from "@tanstack/react-query"
import { getJobs } from "../../shared/apis/jobApi"
import JobItem from "../../shared/components/job/JobItem"
import StateMessage from "../../shared/components/state/StateMessage"

const SearchJob = () => {

    const [searchParams] = useSearchParams()
    const initialSearch = searchParams.get("search") ?? ""
    const [page, setPage] = useState(1)
    const [sortBy, setSortBy] = useState<string>("updatedAt")
    const [filter, setFilter] = useState<JobFilterRequest>({
        search: initialSearch,
        location: "",
        category: 0,    
        job_field: 0,
        company_field: 0,
        salary: 0,
        exp: 0,
        rank: 0,
        form_of_work: 0
    })

    const { data, isLoading, isError } = useQuery({
        queryKey: ["jobs", page, sortBy, filter],
        queryFn: () => getJobs({
            page: page - 1,
            sortBy: sortBy,
            size: 6,
            direction: "desc",
        }, filter),
        staleTime: 1000 * 60 * 5,
        refetchOnWindowFocus: false,
        retry: 0,
    })

    return (
        <main>
            <section className="relative overflow-hidden bg-hero-gradient">
                <div className="absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"></div>
                <div className="relative">
                    <div className="container mx-auto px-4 pt-10 pb-6">
                        <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Tìm kiếm việc làm</h1>
                        <p className="mt-2 mb-6 text-indigo-100">Lọc theo địa điểm, ngành nghề, mức lương... để tìm công việc phù hợp nhất với bạn</p>
                        <Form
                            className="w-full rounded-3xl bg-white/10 p-5 ring-1 ring-white/15 backdrop-blur-md"
                            layout="vertical"
                            initialValues={{ search: initialSearch }}
                            onFinish={(values) => {
                                setFilter(values)
                                setPage(1)
                            }}
                        >
                            <div className="mb-3 grid grid-cols-2 lg:grid-cols-4 gap-3">
                                <Form.Item
                                    className="w-full col-span-2"
                                    name="search"
                                    label={<p className="!text-white/90 !font-medium">Tìm kiếm</p>}
                                >
                                    
                                    <Input
                                        className="w-full"
                                        id="txtSearch"
                                        placeholder="Vị trí, kỹ năng, tên công ty..."
                                        prefix={<FaMagnifyingGlass className="text-slate-400 mr-1"/>}
                                        allowClear
                                    />
                                </Form.Item>
                                <Form.Item
                                    className="w-full"
                                    name="location"
                                    label={<p className="!text-white/90 !font-medium">Địa điểm</p>}
                                >
                                    <Select
                                        className="w-full"
                                        id="sCity"
                                        maxTagCount="responsive"
                                        placeholder="Địa điểm"
                                        options={CITIES.map((item) => ({
                                            label: item,
                                            value: item
                                        }))}
                                    />
                                </Form.Item>
                                <Form.Item
                                    className="w-full"
                                    name="category"
                                    label={<p className="!text-white/90 !font-medium">Ngành nghề</p>}
                                >
                                    <Select
                                        className="w-full"
                                        id="sCategory"
                                        value={0}
                                        placeholder="Chọn ngành nghề"
                                        options={CATEGORIES.map((item) => ({
                                            label: item.name,
                                            value: item.id
                                        }))}
                                    />
                                </Form.Item>
                                <Form.Item
                                    className="w-full"
                                    name="company_field"
                                    label={<p className="!text-white/90 !font-medium">Lĩnh vực công ty</p>}
                                >
                                    <Select
                                        className="w-full"
                                        id="sCF"
                                        value={0}
                                        placeholder="Lĩnh vực công ty"
                                        options={COMPANY_FIELDS.map((item) => ({
                                            label: item.name,
                                            value: item.id
                                        }))}
                                    />
                                </Form.Item>
                                <Form.Item
                                    className="w-full"
                                    name="job_field"
                                    label={<p className="!text-white/90 !font-medium">Lĩnh vực công việc</p>}
                                >
                                    <Select
                                        className="w-full"
                                        id="sJF"
                                        value={0}
                                        placeholder="Lĩnh vực công việc"
                                        options={JOB_FIELDS.map((item) => ({
                                            label: item.name,
                                            value: item.id
                                        }))}
                                    />
                                </Form.Item>
                                <Form.Item
                                    className="w-full"
                                    name="salary"
                                    label={<p className="!text-white/90 !font-medium">Mức lương</p>}
                                >
                                    <Select
                                        className="w-full"
                                        id="sSalary"
                                        value={0}
                                        placeholder="Mức lương"
                                        options={SALARY.map((item) => ({
                                            label: item.name,
                                            value: item.id
                                        }))}
                                    />
                                </Form.Item>
                                <Form.Item
                                    className="w-full"
                                    name="exp"
                                    label={<p className="!text-white/90 !font-medium">Kinh nghiệm làm việc</p>}
                                >
                                    <Select
                                        className="w-full"
                                        id="sEXP"
                                        value={0}
                                        placeholder="Kinh nghiệm"
                                        options={EXP.map((item) => ({
                                            label: item.name,
                                            value: item.id
                                        }))}
                                    />
                                </Form.Item>
                                <Form.Item
                                    className="w-full lg:col-span-2"
                                    name="rank"
                                    label={<p className="!text-white/90 !font-medium">Cấp bậc</p>}
                                >
                                    <Select
                                        className="w-full"
                                        id="sRank"
                                        value={0}
                                        placeholder="Cấp bậc"
                                        options={RANKS.map((item) => ({
                                            label: item.name,
                                            value: item.id
                                        }))}
                                    />
                                </Form.Item>
                                <Form.Item
                                    className="w-full lg:col-span-2"
                                    name="form_of_work"
                                    label={<p className="!text-white/90 !font-medium">Hình thức làm việc</p>}
                                >
                                    <Select
                                        className="w-full"
                                        id="sFOW"
                                        value={0}
                                        placeholder="Hình thức làm việc"
                                        options={FORM_OF_WORK.map((item) => ({
                                            label: item.name,
                                            value: item.id
                                        }))}
                                    />
                                </Form.Item>
                            </div>
                            <div className="flex justify-end">
                                <button className="inline-flex items-center gap-2 px-8 h-11 bg-white text-primary font-semibold rounded-xl shadow-lg hover:bg-indigo-50 transition-colors">
                                    <FaMagnifyingGlass className="text-sm"/>
                                    Tìm kiếm
                                </button>
                            </div>
                        </Form>
                    </div>
                </div>
            </section>
            <section className="container mx-auto px-4 py-8">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                        Kết quả tìm kiếm
                        {data?.result.totalItems !== undefined && (
                            <span className="ml-3 align-middle rounded-full bg-primary-50 px-3 py-1 text-sm font-semibold text-primary">{data.result.totalItems} việc làm</span>
                        )}
                    </h2>
                <Select
                    value={sortBy}
                    style={{ minWidth: 200 }}
                    options={[
                        {label: "Ngày đăng", value: "createdAt"},
                        {label: "Ngày cập nhật", value: "updatedAt"},
                        {label: "Mức lương", value: "salary"},
                    ]}
                    onChange={setSortBy}
                    labelRender={(option) => <span className="text-slate-500">Sắp xếp: <span className="font-semibold text-slate-800">{option.label}</span></span>}
                />
                </div>
                <StateMessage
                    loading={isLoading}
                    error={isError}
                    empty={data?.result.jobs.length === 0}
                    emptyText="Không tìm thấy công việc nào phù hợp."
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
                <Pagination currentPage={page} totalPages={data?.result.totalPages!} onPageChange={setPage} />
            </section>
        </main>
    )
}

export default SearchJob