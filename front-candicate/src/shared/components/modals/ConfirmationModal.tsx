import { Modal } from "antd"
import React from "react"
import { FaSpinner } from "react-icons/fa6"
import { cn } from "../../utils/cn"

type ConfirmationModalProps = {
    isOpen?: boolean
    onClose?: () => void
    title?: React.ReactNode
    description?: React.ReactNode
    onConfirm?: () => void
    confirmText?: React.ReactNode
    cancelText?: React.ReactNode
    confirmButtonClassName?: string
    cancelButtonClassName?: string
    loading?: boolean
}

const ConfirmationModal = ({
    isOpen = false,
    onClose,
    title = '',
    description = '',
    onConfirm,
    confirmText = 'Xác nhận',
    cancelText = 'Hủy',
    confirmButtonClassName = 'bg-brand-gradient text-white shadow-glow hover:brightness-110',
    cancelButtonClassName = 'bg-slate-100 text-slate-700 hover:bg-slate-200',
    loading = false,
} : ConfirmationModalProps) => {

    return (
        <Modal
            title={title}
            open={isOpen}
            onOk={onConfirm}
            onCancel={onClose}
            onClose={onClose}
            centered
            width={420}
            style={{
                transform: ''
            }}
            footer={[
                <button
                    key="back"
                    className={cn(
                        "inline-flex items-center justify-center px-5 h-10 rounded-xl font-semibold transition-colors me-2",
                        cancelButtonClassName,
                    )}
                    onClick={onClose}
                >
                    {cancelText}
                </button>,
                <button
                    key="submit"
                    className={cn(
                        "inline-flex items-center justify-center gap-2 px-5 h-10 rounded-xl font-semibold transition-all",
                        confirmButtonClassName,
                        loading && "opacity-50 cursor-progress"
                    )}
                    onClick={onConfirm}
                    disabled={loading}
                >
                    {loading ? <FaSpinner className="animate-spin text-sm" /> : null}
                    {confirmText}
                </button>
            ]}
        >
            <div className="text-md text-slate-600 py-2">
                {description}
            </div>
        </Modal>
    )
}

export default ConfirmationModal
