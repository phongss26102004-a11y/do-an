import CompanyBody from "./components/CompanyBody";


export default function Company() {

    return (
        <div className="w-full p-5 sm:p-8">
            <div className="mb-6 pb-5 border-b border-slate-100">
                <h2 className="text-xl font-bold tracking-tight text-slate-900">Thông tin công ty</h2>
                <p className="text-sm text-slate-500">Quản lý thông tin doanh nghiệp hiển thị với ứng viên</p>
            </div>
            <CompanyBody/>
        </div>
    )
}
