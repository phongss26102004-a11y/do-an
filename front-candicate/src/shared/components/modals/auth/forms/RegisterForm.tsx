import { Form, Input } from "antd"
import { FaRegEnvelope, FaShieldHalved, FaUser, FaUserPlus } from "react-icons/fa6"
import useAuthModal from "../../../../hooks/useAuthModal"
import { RegisterRequest } from "../../../../types/auth"
import { useState } from "react"
import { registerApi } from "../../../../apis/authApi"
import { toast } from "react-toastify"
import { cn } from "../../../../utils/cn"

const RegisterForm = () => {

    const { closeModal, openModal } = useAuthModal()
    const [loading, setLoading] = useState(false)

    const onSubmit = (value: RegisterRequest) => {
        setLoading(true)
        registerApi(value).then(res => {
            toast.success(res.message ?? "Đăng ký thành công")
            openModal('LOGIN')
        }).catch(err => {
            toast.error(err.response.data.message ?? err.message)
        }).finally(() => {
            setLoading(false)
            closeModal()
        })
    }

    return (
        <>
            <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-brand-gradient text-white text-xl shadow-glow">
                <FaUserPlus />
            </div>
            <h3 className="text-slate-900 font-bold text-2xl tracking-tight text-center mb-2">Chào mừng bạn đến với <span className="text-gradient">ViecMoi</span></h3>
            <p className="text-slate-500 text-center mb-6">Cùng xây dựng một hồ sơ nổi bật và nhận được các cơ hội sự nghiệp lý tưởng</p>
            <Form
                layout="vertical"
                onFinish={onSubmit}
                className="w-full"
            >
                <Form.Item
                    label="Họ và tên"
                    name="full_name"
                    rules={[
                        {
                            required: true,
                            message: "Vui lòng nhập họ và tên!"
                        }
                    ]}
                >
                    <Input
                        className="py-2.5"
                        placeholder="Nhập họ và tên"
                        autoComplete="name"
                        prefix={<FaUser className="text-slate-400 mr-1"/>}
                    />
                </Form.Item>
                <Form.Item
                    label="Email"
                    name="email"
                    rules={[
                        {
                            required: true,
                            message: "Vui lòng nhập email!"
                        }
                    ]}
                >
                    <Input
                        className="py-2.5"
                        type="email"
                        placeholder="Nhập email"
                        autoComplete="email"
                        prefix={<FaRegEnvelope className="text-slate-400 mr-1"/>}
                    />
                </Form.Item>
                <Form.Item
                    label="Mật khẩu"
                    name="password"
                    rules={[
                        {
                            required: true,
                            message: "Vui lòng nhập mật khẩu!"
                        }
                    ]}
                >
                    <Input.Password
                        className="py-2.5"
                        placeholder="Nhập mật khẩu"
                        autoComplete="current_password"
                        prefix={<FaShieldHalved className="text-slate-400 mr-1"/>}
                    />
                </Form.Item>
                <Form.Item
                    label="Xác nhận mật khẩu"
                    name="confirm_password"
                    rules={[
                        {
                            required: true,
                            message: "Vui lòng nhập mật khẩu xác nhận!"
                        }
                    ]}
                >
                    <Input.Password
                        className="py-2.5"
                        placeholder="Nhập lại mật khẩu"
                        autoComplete="new_password"
                        prefix={<FaShieldHalved className="text-slate-400 mr-1"/>}
                    />
                </Form.Item>
                <Form.Item>
                    <button
                        type="submit"
                        className={cn(
                            "bg-brand-gradient flex items-center justify-center rounded-xl text-white font-semibold text-base w-full h-12 shadow-glow hover:brightness-110 transition-all",
                            loading && "opacity-50 cursor-progress"
                        )}>
                            Đăng ký
                        </button>
                </Form.Item>
                <Form.Item>
                    <button
                        type="button"
                        onClick={closeModal}
                        className="bg-slate-100 hover:bg-slate-200 flex items-center justify-center rounded-xl text-slate-700 font-semibold text-base w-full h-12 transition-colors"
                    >
                        Hủy
                    </button>
                </Form.Item>
            </Form>
            <p className="text-slate-500 text-center">Bạn đã có tài khoản? <button type="button" onClick={() => openModal('LOGIN')} className="font-semibold text-primary hover:text-primary-700">Đăng nhập ngay</button></p>
        </>
    )
}

export default RegisterForm