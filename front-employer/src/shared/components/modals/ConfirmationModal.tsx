import { Modal } from "antd"
import React from "react"
import { cn } from "../../utils/cn"
import { FaCircleQuestion, FaTriangleExclamation } from "react-icons/fa6"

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

    // Purely visual: pick the icon tone from the confirm button's color.
    const tone = /red|rose/.test(confirmButtonClassName)
        ? "danger"
        : /amber|yellow|orange/.test(confirmButtonClassName)
            ? "warning"
            : "primary"

    const toneClass = {
        danger: "bg-rose-50 text-rose-500 ring-rose-100",
        warning: "bg-amber-50 text-amber-500 ring-amber-100",
        primary: "bg-primary-50 text-primary ring-primary-100",
    }[tone]

    return (
        <Modal
            title={title ? (
                <div className="flex items-center gap-3">
                    <span className={cn("flex size-10 shrink-0 items-center justify-center rounded-xl text-lg ring-4", toneClass)}>
                        {tone === "primary" ? <FaCircleQuestion /> : <FaTriangleExclamation />}
                    </span>
                    <span className="font-semibold text-slate-900">{title}</span>
                </div>
            ) : title}
            open={isOpen}
            onOk={onConfirm}
            onCancel={onClose}
            onClose={onClose}
            centered
            style={{
                transform: ''
            }}
            footer={(
                <div className="flex justify-end gap-2 pt-2">
                    <button
                        key="back"
                        className={cn(
                            "inline-flex items-center justify-center h-10 px-5 rounded-xl text-sm font-semibold transition-all",
                            cancelButtonClassName,
                        )}
                        onClick={onClose}
                    >
                        {cancelText}
                    </button>
                    <button
                        key="submit"
                        className={cn(
                            "inline-flex items-center justify-center h-10 px-5 rounded-xl text-sm font-semibold transition-all",
                            confirmButtonClassName,
                            loading && "opacity-60 cursor-progress"
                        )}
                        onClick={onConfirm}
                        disabled={loading}
                    >
                        {confirmText}
                    </button>
                </div>
            )}
        >
            <div className="pt-2 text-slate-600 [&_.font-medium]:text-slate-900">
                {description}
            </div>
        </Modal>
    )
}

export default ConfirmationModal
