import { useState } from "react";
import Pagination from "../../../../shared/components/pagination/Pagination";
import CompanyBox from "./CompanyBox";
import { Form, Input } from "antd";
import useCompanyList from "../../../../shared/hooks/useCompanyList";
import ConfirmationModal from "../../../../shared/components/modals/ConfirmationModal";
import useCompany from "../../../../shared/hooks/useCompany";
import { toast } from "react-toastify";
import { FaMagnifyingGlass, FaRegBuilding } from "react-icons/fa6";

export default function CompanyList() {

    const [search, setSearch] = useState<string>("")
    const [currentPage, setCurrentPage] = useState(1)
    const [confirmationModal, setConfirmationModal] = useState({
        open: false,
        name: "",
        id: ""
    })
    const { createById, isCreatingById } = useCompany()
    const { data, isLoading, isError } = useCompanyList(search, currentPage - 1, 6, "createdAt", "desc")

    const onSubmit = (value: any) => {
        setSearch(value.search)
        setCurrentPage(1)
    }


    const handleConfirm = () => {
        if(!isCreatingById) {
            createById(confirmationModal.id, {
                onSuccess: (res) => {
                    toast.success(res.message ?? "Tạo công ty thành công!")
                },
                onSettled: () => {
                    setConfirmationModal({
                        open: false,
                        name: "",
                        id: ""
                    })
                }
            })
        }
    }

    return (
        <div className="rounded-2xl border border-slate-200/80 p-4 sm:p-6">
            <div className="flex items-start gap-3 mb-5">
                <span className="mt-1 h-5 w-1.5 shrink-0 rounded-full bg-brand-gradient"></span>
                <div>
                    <h3 className="text-lg font-semibold tracking-tight text-slate-900">Danh sách công ty</h3>
                    <p className="text-sm text-slate-500">Chọn một công ty có sẵn để sử dụng thông tin cho tài khoản của bạn</p>
                </div>
            </div>
            {isLoading ? (
                <div className="flex flex-col items-center justify-center gap-3 py-14 text-center">
                    <div className="relative size-10">
                        <div className="absolute inset-0 rounded-full border-4 border-primary-100"></div>
                        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary animate-spin"></div>
                    </div>
                    <p className="text-sm font-medium text-slate-500">Đang tải danh sách công ty...</p>
                </div>
            ) : <></>}
            {data?.result.companies.length == 0 || isError ? (
                <div className="flex flex-col items-center justify-center gap-3 py-14 text-center">
                    <span className="flex size-14 items-center justify-center rounded-2xl bg-primary-50 text-2xl text-primary"><FaRegBuilding /></span>
                    <p className="font-medium text-slate-600">Không tìm thấy công ty.</p>
                </div>
            ) : <></>}
            {data?.result.companies.length != 0 && !isLoading && !isError ?
                <>
                    <Form
                        className="w-full"
                        onFinish={onSubmit}
                    >
                        <Form.Item
                            name="search"
                        >
                            <div className="flex gap-2">
                                <Input
                                    prefix={<FaMagnifyingGlass className="mr-1 text-slate-400" />}
                                    placeholder="Tìm kiếm tên công ty"
                                />
                                <button
                                    className="inline-flex items-center gap-2 h-10 px-4 rounded-xl bg-brand-gradient text-white text-sm font-semibold whitespace-nowrap shadow-glow hover:brightness-110 transition-all"
                                    type="submit"
                                >
                                    Tìm kiếm
                                </button>
                            </div>
                        </Form.Item>
                    </Form>
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
                        {data?.result.companies.map(item =>
                            <CompanyBox
                                key={item.id}
                                company={item}
                                className="w-full"
                                onClick={() => setConfirmationModal({
                                    open: true,
                                    name: item.name,
                                    id: item.id
                                })}
                            />
                        )}
                    </div>
                    <Pagination
                        totalPages={data?.result.totalPages as number}
                        currentPage={currentPage}
                        onPageChange={setCurrentPage}
                    />
                    <ConfirmationModal
                        isOpen={confirmationModal.open}
                        onClose={() => setConfirmationModal({
                            open: false,
                            name: "",
                            id: ""
                        })}
                        onConfirm={handleConfirm}
                        title="Xác nhận"
                        description={<p>Tạo thông tin công ty từ <span className="font-semibold text-slate-900">{confirmationModal.name}</span>?</p>}
                    />
                </> : <></>
            }
        </div>
    )
}
