import { Form, Input } from "antd"
import { FaMagnifyingGlass } from "react-icons/fa6"
import CompanyItem from "../../shared/components/company/CompanyItem"
import { useQuery } from "@tanstack/react-query"
import { useState } from "react"
import { fetchCompanyList } from "../../shared/apis/companyApi"
import StateMessage from "../../shared/components/state/StateMessage"

const Companies = () => {

    const [search, setSearch] = useState('')
    const [page, setPage] = useState(1)
    const { data, isLoading, isError } = useQuery({
        queryKey: ['company', {
            search,
            page: page - 1,
            size: 6,
            sortBy: 'createdAt',
            direction: 'desc'
        }],
        queryFn: fetchCompanyList,
        retry: 1,
    })

    const onSubmit = (values: { search: string }) => {
        setSearch(values.search)
        setPage(1)
    }

    return (
        <main>
            <section className="relative overflow-hidden bg-hero-gradient">
                <div className="absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"></div>
                <div className="relative container mx-auto px-4 py-14 text-center">
                    <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Khám phá công ty</h1>
                    <p className="mx-auto mt-3 max-w-xl text-indigo-100">Tra cứu thông tin công ty và tìm kiếm nơi làm việc tốt nhất dành cho bạn</p>
                    <Form
                        onFinish={onSubmit}
                        className="mx-auto mt-8 max-w-xl"
                    >
                        <div className="flex gap-2 rounded-2xl bg-white p-2 shadow-2xl shadow-indigo-950/30">
                            <Form.Item
                                name="search"
                                noStyle
                            >
                                <Input
                                    placeholder="Nhập tên công ty"
                                    variant="borderless"
                                    prefix={<FaMagnifyingGlass className="text-slate-400 mr-1"/>}
                                    className="w-full"
                                    size="large"
                                />
                            </Form.Item>
                            <button
                                className="bg-brand-gradient text-white font-semibold px-6 rounded-xl whitespace-nowrap shadow-glow hover:brightness-110 transition-all"
                            >
                                Tìm kiếm
                            </button>
                        </div>
                    </Form>
                </div>
            </section>
            <section className="container mx-auto px-4 py-10">
                <div className="flex items-end justify-between mb-6">
                    <h2 className="text-2xl font-bold tracking-tight text-slate-900">Danh sách công ty</h2>
                </div>
                <StateMessage
                    loading={isLoading}
                    error={isError}
                    empty={data?.result.companies.length === 0}
                    emptyText="Không có công ty nào."
                />
                {data?.result.companies.length !== 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {data?.result?.companies.map(company  =>
                            <CompanyItem
                                company={company}
                                key={company.id}
                                className="w-full"
                            />
                        )}
                    </div>
                )}
            </section>
        </main>
    )
}

export default Companies
