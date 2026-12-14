import { Form, Input } from "antd";
import { AuthenticatedRequest } from "../../../shared/types/auth";
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { loginApi } from "../../../shared/apis/authApi";
import useAuth from "../../../shared/hooks/useAuth";
import { toast } from "react-toastify";
import { cn } from "../../../shared/utils/cn";
import { FaRegEnvelope, FaShieldHalved } from "react-icons/fa6";

export default function Login() {

    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const {login} = useAuth()

    useEffect(() => {
        document.title = 'Đăng nhập'
    }, [])

    const onSubmit = (data: AuthenticatedRequest) => {
        
        setLoading(true)

        loginApi(data).then((res) => {
            login(res.result.accessToken, res.result.user)
            navigate('/')
            toast.success("Đăng nhập thành công")
        }).catch((err) => {
            console.log(err)
            toast.error(err?.response?.data?.message || err?.message)
        }).finally(() => setLoading(false))

    }

    return (
        <div className="py-10 animate-fade-in-up">
            <h1 className="font-bold tracking-tight text-slate-900 text-3xl sm:text-4xl mb-2">Chào mừng bạn đã quay trở lại</h1>
            <p className="text-slate-500 mb-8">Đăng nhập để tiếp tục quản lý tuyển dụng của bạn</p>
            <Form
                layout="vertical"
                onFinish={onSubmit}
                autoComplete="off"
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
                        prefix={<FaRegEnvelope className="text-slate-400 mr-1"/>}
                        placeholder="Nhập email"/>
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
                        prefix={<FaShieldHalved className="text-slate-400 mr-1"/>}
                        placeholder="Nhập mật khẩu"
                        autoComplete="off"
                    />
                </Form.Item>
                <Form.Item>
                    <button
                        type="submit"
                        className={cn(
                            "bg-brand-gradient flex items-center justify-center rounded-xl text-white font-semibold text-base w-full h-12 shadow-glow hover:brightness-110 transition-all",
                            loading && "opacity-50 cursor-progress"
                        )}
                    >
                        {loading ? "Đang đăng nhập..." : "Đăng nhập"}
                    </button>
                </Form.Item>
            </Form>
            <p className="text-center text-slate-500">Bạn chưa có tài khoản? <Link to="/register" className="font-semibold text-primary! hover:text-primary-700!">Đăng ký ngay</Link></p>
        </div>
    )
}