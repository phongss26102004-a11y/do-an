import { Modal } from "antd"
import { FaUserCheck } from "react-icons/fa6"

type AcceptModalProps = {
    open?: boolean
    onClose?: () => void
    onSubmit?: () => void
    profile_name?: string
    loading: boolean
}

const AcceptModal = ({
    open = false,
    onClose,
    onSubmit,
    profile_name = "",
    loading = false
}: AcceptModalProps ) => {

    return (
        <Modal
            open={open}
            onCancel={onClose}
            onOk={onSubmit}
            okText="Chấp nhận"
            cancelText="Hủy"
            centered
            title={(
                <div className="flex items-center gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-lg text-primary ring-4 ring-primary-100">
                        <FaUserCheck />
                    </span>
                    <span className="font-semibold text-slate-900">Chấp nhận hồ sơ {profile_name}</span>
                </div>
            )}
            loading={loading}
        >
            <p className="pt-2 text-slate-600">
                Hồ sơ sẽ được chuyển sang trạng thái <span className="font-semibold text-primary-700">Đã nhận hồ sơ</span>.
            </p>
        </Modal>
    )
}

export default AcceptModal
