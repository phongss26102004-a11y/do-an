import { Modal } from "antd"
import useLogoutModal from "../../hooks/useLogoutModal"
import { IoLogOutOutline } from "react-icons/io5"

export default function LogoutModal() {

    const { isOpen, close, logout } = useLogoutModal()

    return (
        <Modal
            title={(
                <div className="flex items-center gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-xl text-rose-500 ring-4 ring-rose-100">
                        <IoLogOutOutline />
                    </span>
                    <span className="font-semibold text-slate-900">Đăng xuất</span>
                </div>
            )}
            open={isOpen}
            onOk={logout}
            onCancel={close}
            onClose={close}
            // confirmLoading={loading}
            centered
            width={440}
            okText="Đăng xuất"
            cancelText="Hủy"
            okButtonProps={{ danger: true }}
            style={{
                transform: ''
            }}
        >
            <p className="pt-2 text-slate-600">Xác nhận đăng xuất tài khoản?</p>
        </Modal>
    )
}
