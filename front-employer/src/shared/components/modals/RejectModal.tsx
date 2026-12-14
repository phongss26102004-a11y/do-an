import { Form, Input, Modal, Radio } from "antd"
import { useState } from "react"
import { FaUserXmark } from "react-icons/fa6"
import { cn } from "../../utils/cn"


type RejectModalProps = {
    open?: boolean
    onClose?: () => void
    onSubmit?: (reason: string) => void
    profile_name?: string
    loading: boolean
}

const REASON = [
    "Hồ sơ chưa phù hợp",
    "Thiếu kinh nghiệm làm việc",
    "Trình độ học vấn chưa phù hợp với yêu cầu",
    "Không thể hiện rõ kỹ năng cần thiết",
    "Mục tiêu nghề nghiệp không phù hợp"
]

const OTHER = "Lý do khác"

const RejectModal = ({
    open = false,
    onClose,
    onSubmit,
    profile_name = "",
    loading = false
}: RejectModalProps) => {

    const [reason, setReason] = useState<string>("Hồ sơ chưa phù hợp")
    const [customReason, setCustomReason] = useState("")
    const isOther = reason === OTHER

    const handleSubmit = () => {
        if (isOther && !customReason.trim()) return
        onSubmit?.(isOther ? customReason.trim() : reason)
    }

    return (
        <Modal
            open={open}
            onCancel={onClose}
            onOk={handleSubmit}
            okText="Từ chối"
            cancelText="Hủy"
            centered
            title={(
                <div className="flex items-center gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-lg text-rose-500 ring-4 ring-rose-100">
                        <FaUserXmark />
                    </span>
                    <span className="font-semibold text-slate-900">Từ chối hồ sơ {profile_name}</span>
                </div>
            )}
            okButtonProps={{
                danger: true,
                disabled: isOther && !customReason.trim(),
            }}
            loading={loading}
        >
            <Form
                layout="vertical"
                className="pt-2"
            >
                <Form.Item label="Lý do từ chối" className="mb-2!">
                    <Radio.Group value={reason} className="flex! w-full flex-col gap-2">
                        {[...REASON, OTHER].map((item) => (
                            <Radio
                                key={item}
                                name="reject"
                                value={item}
                                onChange={e => {
                                    if(e.target.checked) {
                                        setReason(e.target.value)
                                    }
                                }}
                                checked={item == reason}
                                className={cn(
                                    "me-0! w-full rounded-xl px-3.5 py-2.5 ring-1 transition-all",
                                    item == reason
                                        ? "bg-rose-50/60 ring-rose-300 text-slate-900"
                                        : "ring-slate-200 hover:bg-slate-50 hover:ring-slate-300"
                                )}
                            >
                                {item}
                            </Radio>
                        ))}
                    </Radio.Group>
                </Form.Item>
                {isOther ? (
                    <Form.Item label="Nội dung phản hồi cho ứng viên" className="mt-3 mb-0!">
                        <Input.TextArea
                            autoFocus
                            rows={4}
                            maxLength={500}
                            showCount
                            value={customReason}
                            onChange={e => setCustomReason(e.target.value)}
                            placeholder="Nhập lý do từ chối..."
                        />
                    </Form.Item>
                ) : null}
            </Form>
        </Modal>
    )
}

export default RejectModal
