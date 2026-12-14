import { DatePicker, Form, Input } from "antd"
import { ReactNode } from "react"
import { FaFloppyDisk, FaHashtag, FaSpinner } from "react-icons/fa6"
import { Profile } from "../../types/profile"
import { cn } from "../../utils/cn"
import dayjs from "dayjs"
import QuillTextEditor from "../quill/QuillTextEditor"

export type ProfileFormProps = {
    initialValues?: Profile
    onSubmit?: (values: Profile) => void
    onCancel?: () => void
    isLoading?: boolean
}

const FormSection = ({ title, description, children }: { title: string, description?: string, children: ReactNode }) => (
    <section className="surface-card p-5 sm:p-6">
        <div className="mb-5">
            <h2 className="flex items-center gap-3 text-lg font-bold text-slate-900">
                <span className="h-6 w-1.5 rounded-full bg-brand-gradient"></span>
                {title}
            </h2>
            {description ? <p className="mt-1 pl-[1.125rem] text-sm text-slate-500">{description}</p> : null}
        </div>
        {children}
    </section>
)

const ProfileForm = ({
    initialValues,
    onSubmit,
    onCancel,
    isLoading
}: ProfileFormProps) => {

    return (
        <Form
            layout="vertical"
            initialValues={
                initialValues ? {
                    ...initialValues,
                    date_of_birth: dayjs(initialValues.date_of_birth, "YYYY-MM-DD")
                } : undefined
            }
            onFinish={onSubmit}
            className="w-full"
            scrollToFirstError
        >
            <div className="flex flex-col gap-6">
                <FormSection
                    title="Thông tin chung"
                    description="Thông tin liên hệ cơ bản hiển thị với nhà tuyển dụng"
                >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-5">
                        <Form.Item
                            label="Tên hồ sơ"
                            name="name"
                            className="md:col-span-2"
                            rules={[{
                                required: true,
                                message: "Vui lòng nhập tên hồ sơ!"
                            }]}
                        >
                            <Input
                                className="w-full"
                                placeholder="Nhập tên hồ sơ"
                            />
                        </Form.Item>
                        <Form.Item
                            label="Họ và tên"
                            name="fullname"
                            rules={[{
                                required: true,
                                message: "Vui lòng nhập họ và tên!"
                            }]}
                        >
                            <Input
                                className="w-full"
                                placeholder="Nhập họ và tên"
                            />
                        </Form.Item>
                        <Form.Item
                            label="Vị trí ứng tuyển"
                            name="position"
                            rules={[{
                                required: true,
                                message: "Vui lòng nhập vị trí ứng tuyển!"
                            }]}
                        >
                            <Input
                                className="w-full"
                                placeholder="Nhập vị trí ứng tuyển"
                            />
                        </Form.Item>
                        <Form.Item
                            label="Email"
                            name="email"
                            rules={[{
                                required: true,
                                message: "Vui lòng nhập email!"
                            }]}
                        >
                            <Input
                                className="w-full"
                                placeholder="Nhập email"
                                type="email"
                            />
                        </Form.Item>
                        <Form.Item
                            label="Số điện thoại"
                            name="phone"
                            rules={[{
                                required: true,
                                message: "Vui lòng nhập số điện thoại!"
                            }]}
                        >
                            <Input
                                className="w-full"
                                placeholder="Nhập số điện thoại"
                                type="tel"
                            />
                        </Form.Item>
                        <Form.Item
                            label="Địa chỉ"
                            name="address"
                            rules={[{
                                required: true,
                                message: "Vui lòng nhập địa chỉ!"
                            }]}
                        >
                            <Input
                                className="w-full"
                                placeholder="Nhập địa chỉ"
                            />
                        </Form.Item>
                        <Form.Item
                            label="Ngày sinh"
                            name="date_of_birth"
                            rules={[{
                                required: true,
                                message: "Vui lòng nhập ngày sinh!"
                            }]}
                        >
                            <DatePicker
                                className="!w-full"
                                placeholder="Nhập ngày sinh"
                                disabledDate={(current) =>
                                    current && current > dayjs().endOf("day")
                                }
                            />
                        </Form.Item>
                    </div>
                </FormSection>

                <FormSection
                    title="Nội dung hồ sơ"
                    description="Giới thiệu bản thân, kinh nghiệm và kỹ năng của bạn"
                >
                    <Form.Item
                        label="Giới thiệu bản thân"
                        name="introduction"
                    >
                        <QuillTextEditor
                            placeholder="Nhập giới thiệu bản thân"
                        />
                    </Form.Item>
                    <Form.Item
                        label="Mục tiêu nghề nghiệp"
                        name="career"
                    >
                        <QuillTextEditor
                            placeholder="Nhập mục tiêu nghề nghiệp"
                        />
                    </Form.Item>
                    <Form.Item
                        label="Trình độ học vấn"
                        name="education"
                    >
                        <QuillTextEditor
                            placeholder="Nhập trình độ học vấn"
                        />
                    </Form.Item>
                    <Form.Item
                        label="Thành tích"
                        name="achievement"
                    >
                        <QuillTextEditor
                            placeholder="Nhập thành tích"
                        />
                    </Form.Item>
                    <Form.Item
                        label="Kỹ năng"
                        name="skills"
                    >
                        <QuillTextEditor
                            placeholder="Nhập kỹ năng"
                        />
                    </Form.Item>
                    <Form.Item
                        label="Kinh nghiệm"
                        name="exp"
                    >
                        <QuillTextEditor
                            placeholder="Nhập kinh nghiệm làm việc"
                        />
                    </Form.Item>
                    <Form.Item
                        label="Trình độ ngoại ngữ"
                        name="language"
                    >
                        <QuillTextEditor
                            placeholder="Nhập trình độ ngoại ngữ"
                        />
                    </Form.Item>
                    <Form.Item
                        label="Sở thích"
                        name="hobbies"
                    >
                        <QuillTextEditor
                            placeholder="Nhập sở thích"
                        />
                    </Form.Item>
                    <Form.Item
                        label="Khác"
                        name="other"
                        className="!mb-0"
                    >
                        <QuillTextEditor
                            placeholder="Nhập nội dung (VD: Dự án cá nhân...)"
                        />
                    </Form.Item>
                </FormSection>

                <FormSection
                    title="Từ khóa"
                    description="Giúp bạn tìm kiếm và phân biệt các hồ sơ nhanh hơn"
                >
                    <Form.Item
                        name="tags"
                        className="!mb-0"
                    >
                        <Input
                            aria-label="Từ khóa"
                            placeholder="Nhập từ khóa, cách nhau bằng dấu phẩy"
                            prefix={<FaHashtag className="text-slate-400 mr-1"/>}
                        />
                    </Form.Item>
                </FormSection>

                <div className="surface-card flex flex-col-reverse gap-3 p-4 sm:flex-row sm:items-center sm:justify-end">
                    <button
                        type="button"
                        onClick={onCancel}
                        className="h-11 px-6 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold transition-colors"
                    >
                        Hủy
                    </button>
                    <button
                        type="submit"
                        disabled={isLoading}
                        className={cn(
                            "inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-brand-gradient text-white font-semibold shadow-glow hover:brightness-110 transition-all",
                            isLoading && "opacity-50 cursor-progress"
                        )}
                    >
                        {isLoading ? <FaSpinner className="animate-spin" /> : <FaFloppyDisk />}
                        {isLoading ? "Đang lưu..." : "Lưu hồ sơ"}
                    </button>
                </div>
            </div>
        </Form>
    )
}

export default ProfileForm
