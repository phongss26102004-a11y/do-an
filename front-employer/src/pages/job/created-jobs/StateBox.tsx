import { FaCircleExclamation, FaRegFolderOpen } from "react-icons/fa6"
import Card from "../../../shared/components/cards/Card"

type StateBoxProps = {
    loading?: boolean,
    error?: boolean,
    noData?: boolean,
}

const StateBox = ({
    loading,
    error,
    noData
}: StateBoxProps) => {

    if(!noData && !error && !loading) return <></>

    return (
        <Card className="mx-4 sm:mx-6 my-4">
            <div className="flex flex-col items-center justify-center gap-3 py-10 text-center">
                {!!noData && (
                    <>
                        <span className="flex size-14 items-center justify-center rounded-2xl bg-primary-50 text-2xl text-primary"><FaRegFolderOpen/></span>
                        <p className="font-medium text-slate-600">Không có tin tuyển dụng nào được tạo.</p>
                    </>
                )}
                {!!error && (
                    <>
                        <span className="flex size-14 items-center justify-center rounded-2xl bg-rose-50 text-2xl text-rose-500"><FaCircleExclamation/></span>
                        <p className="font-medium text-slate-700">Có lỗi xảy ra, vui lòng thử lại sau.</p>
                    </>
                )}
                {!!loading && (
                    <>
                        <div className="relative size-10">
                            <div className="absolute inset-0 rounded-full border-4 border-primary-100"></div>
                            <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary animate-spin"></div>
                        </div>
                        <p className="text-sm font-medium text-slate-500">Đang tải dữ liệu...</p>
                    </>
                )}
            </div>
        </Card>
    )
}

export default StateBox
