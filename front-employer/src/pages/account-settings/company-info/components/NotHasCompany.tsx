import { useState } from "react"
import CompanyList from "./CompanyList"
import AddCompany from "./AddCompany"
import { cn } from "../../../../shared/utils/cn"
import { FaPlus, FaMagnifyingGlass } from "react-icons/fa6"

const tabClass = "flex items-center justify-center gap-3 rounded-xl px-3 sm:px-4 py-2.5 text-sm sm:text-[15px] font-semibold transition-all"
const tabIconClass = "hidden sm:flex size-8 shrink-0 items-center justify-center rounded-lg text-sm transition-colors"

export default function NotHasCompany() {

    const [isSelectCompany, setIsSelectCompany] = useState(true)

    return (
        <>
            <div className="grid grid-cols-2 gap-1.5 p-1.5 mb-6 rounded-2xl bg-slate-100">
                <button
                    className={cn(
                        tabClass,
                        isSelectCompany ? "bg-white text-primary-700 shadow-sm ring-1 ring-slate-200/80" : "text-slate-500 hover:text-slate-800"
                    )}
                    onClick={() => setIsSelectCompany(true)}
                >
                    <span className={cn(tabIconClass, isSelectCompany ? "bg-primary-50 text-primary" : "bg-white/70 text-slate-400")}>
                        <FaMagnifyingGlass />
                    </span>
                    <span>Tìm kiếm thông tin công ty</span>
                </button>
                <button
                    className={cn(
                        tabClass,
                        !isSelectCompany ? "bg-white text-primary-700 shadow-sm ring-1 ring-slate-200/80" : "text-slate-500 hover:text-slate-800"
                    )}
                    onClick={() => setIsSelectCompany(false)}
                >
                    <span className={cn(tabIconClass, !isSelectCompany ? "bg-primary-50 text-primary" : "bg-white/70 text-slate-400")}>
                        <FaPlus />
                    </span>
                    <span>Tạo mới công ty</span>
                </button>
            </div>
            {isSelectCompany ? <CompanyList /> : <AddCompany />}
        </>
    )
}
