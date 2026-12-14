import { useState } from "react"
import useAuth from "../../shared/hooks/useAuth"
import { UserUpdateRequest } from "../../shared/types/user"
import { updateUserApi } from "../../shared/apis/userApi"
import { toast } from "react-toastify"
import { Form, Input, Select } from "antd"
import { FaFloppyDisk, FaLocationDot, FaPhone, FaRegEnvelope, FaRegUser, FaSpinner, FaUserPen } from "react-icons/fa6"
import { cn } from "../../shared/utils/cn"
import AvatarUpload from "./AvatarUpload"
import PageHeader from "../../shared/components/layout/PageHeader"

const SectionTitle = ({ children }: { children: string }) => (
    <h2 className="flex items-center gap-3 text-lg font-bold text-slate-900 mb-5">
        <span className="h-6 w-1.5 rounded-full bg-brand-gradient"></span>
        {children}
    </h2>
)

const UpdateInformation = () => {

    const { user, setUser } = useAuth()
    const [loading, setLoading] = useState(false)
    const [avatar, setAvatar] = useState<string>(user?.avatar_url ?? "")

    const onSubmit = (value: UserUpdateRequest) => {
        setLoading(true)
        const data: UserUpdateRequest = {
            ...value,
            avatar_url: avatar
        }
        updateUserApi(data).then(res => {
            setUser(res.result)
            toast.success("Cập nhật thông tin thành công")
        }).catch(err => {
            toast.error(err.response.data.message ?? err.message)
        }).finally(() => {
            setLoading(false)
        })
    }

    return (
        <main className="container mx-auto py-8 px-4">
            <section className="w-full max-w-5xl mx-auto">
                <PageHeader
                    icon={FaUserPen}
                    title="Thông tin cá nhân"
                    description="Cập nhật thông tin tài khoản và ảnh đại diện của bạn"
                />
                <Form
                    layout="vertical"
                    onFinish={onSubmit}
                    className="w-full"
                    initialValues={{
                        full_name: user?.full_name,
                        email: user?.email,
                        phone_number: user?.phone_number,
                        address: user?.address,
                        gender: user?.gender
                    }}
                >
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                        <div className="surface-card relative overflow-hidden p-6 lg:sticky lg:top-24">
                            <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-linear-to-br from-primary-50 to-violet-50"></div>
                            <div className="relative">
                                <p className="mb-4 text-sm font-semibold text-slate-700">Ảnh đại diện</p>
                                <AvatarUpload
                                    src={avatar}
                                    onChange={(e) => setAvatar(e as string)}
                                />
                                {(user?.full_name || user?.email) ? (
                                    <div className="mt-5 border-t border-slate-100 pt-5 text-center">
                                        <p className="font-bold text-slate-900 line-clamp-1">{user?.full_name}</p>
                                        <p className="mt-0.5 text-sm text-slate-500 line-clamp-1">{user?.email}</p>
                                    </div>
                                ) : null}
                            </div>
                        </div>
                        <div className="surface-card p-6 lg:col-span-2">
                            <SectionTitle>Thông tin cơ bản</SectionTitle>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-5">
                                <Form.Item
                                    label="Họ và tên"
                                    name="full_name"
                                    rules={[{ required: true, message: "Vui lòng nhập họ và tên" }]}
                                >
                                    <Input
                                        type="text"
                                        placeholder="Nhập họ và tên"
                                        prefix={<FaRegUser className="text-slate-400 mr-1"/>}
                                    />
                                </Form.Item>
                                <Form.Item
                                    label="Email"
                                    name="email"
                                >
                                    <Input
                                        type="email"
                                        disabled
                                        prefix={<FaRegEnvelope className="text-slate-400 mr-1"/>}
                                    />
                                </Form.Item>
                                <Form.Item
                                    label="Số điện thoại"
                                    name="phone_number"
                                    rules={[{ required: true, message: "Vui lòng nhập số điện thoại!" }]}
                                >
                                    <Input
                                        type="text"
                                        placeholder="Nhập số điện thoại"
                                        prefix={<FaPhone className="text-slate-400 mr-1"/>}
                                    />
                                </Form.Item>
                                <Form.Item
                                    label="Giới tính"
                                    name="gender"
                                >
                                    <Select
                                        options={[
                                            { label: "Nam", value: "MALE"},
                                            { label: "Nữ", value: "FEMALE"},
                                            { label: "Khác", value: "OTHER"}
                                        ]}
                                        placeholder="Chọn giới tính"
                                    />
                                </Form.Item>
                                <Form.Item
                                    label="Địa chỉ"
                                    name="address"
                                    className="md:col-span-2"
                                    rules={[{ required: true, message: "Vui lòng nhập địa chỉ!" }]}
                                >
                                    <Input
                                        type="text"
                                        placeholder="Nhập địa chỉ"
                                        prefix={<FaLocationDot className="text-slate-400 mr-1"/>}
                                    />
                                </Form.Item>
                            </div>
                            <div className="flex justify-end border-t border-slate-100 pt-5">
                                <button
                                    type="submit"
                                    className={cn(
                                        "inline-flex items-center justify-center gap-2 h-11 px-6 w-full sm:w-auto bg-brand-gradient rounded-xl text-white font-semibold shadow-glow hover:brightness-110 transition-all",
                                        loading && "opacity-50 cursor-progress"
                                    )}
                                    disabled={loading}
                                >
                                    {loading ? <FaSpinner className="animate-spin" /> : <FaFloppyDisk />}
                                    Lưu thay đổi
                                </button>
                            </div>
                        </div>
                    </div>
                </Form>
            </section>
        </main>
    )
}

export default UpdateInformation
