import { Input, Form } from "antd"
import { FaRegEnvelope, FaRightToBracket, FaShieldHalved } from "react-icons/fa6"
import useAuthModal from "../../../../hooks/useAuthModal"
import { AuthenticatedRequest } from "../../../../types/auth"
import useAuth from "../../../../hooks/useAuth"
import { loginApi } from "../../../../apis/authApi"
import { toast } from "react-toastify"
import { useState } from "react"
import { cn } from "../../../../utils/cn"

const LoginForm = () => {

    const { closeModal, openModal } = useAuthModal()
    const { login } = useAuth()
    const [loading, setLoading] = useState(false)

    const onSubmit = (value: AuthenticatedRequest) => {
        setLoading(true)
        loginApi(value).then(res => {
            login(res.result.accessToken, res.result.user)
            toast.success("Đăng nhập thành công")
        }).catch(err => {
            toast.error(err.response.data.message ?? err.message)
        }).finally(() => {
            closeModal()
            setLoading(false)
        })
    }

    return (
        <>
            <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-brand-gradient text-white text-xl shadow-glow">
                <FaRightToBracket />
            </div>
            <h3 className="text-slate-900 font-bold text-2xl tracking-tight text-center mb-2">Chào mừng bạn đã quay trở lại</h3>
            <p className="text-slate-500 text-center mb-6">Cùng xây dựng một hồ sơ nổi bật và nhận được các cơ hội sự nghiệp lý tưởng</p>
            <Form
                layout="vertical"
                onFinish={onSubmit}
                className="w-full"
            >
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
                        autoComplete="password"
                        prefix={<FaShieldHalved className="text-slate-400 mr-1"/>}
                    />
                </Form.Item>
                <Form.Item>
                    <button
                        type="submit"
                        className={cn(
                            "bg-brand-gradient flex items-center justify-center rounded-xl text-white font-semibold text-base w-full h-12 shadow-glow hover:brightness-110 transition-all",
                            loading && "opacity-50 cursor-progress"
                        )}
                        disabled={loading}
                    >
                        Đăng nhập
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
            <p className="text-slate-500 text-center">Bạn chưa có tài khoản? <button type="button" onClick={() => openModal('REGISTER')} className="font-semibold text-primary hover:text-primary-700">Đăng ký ngay</button></p>
        </>
    )
}

export default LoginForm