import { Modal } from "antd"
import useAuthModal from "../../../hooks/useAuthModal"
import LoginForm from "./forms/LoginForm"
import RegisterForm from "./forms/RegisterForm"
import useAuth from "../../../hooks/useAuth"
import { useNavigate } from "react-router-dom"

const AuthModal = () => {

    const { logout } = useAuth()
    const { open, variant, closeModal } = useAuthModal()
    const navigate = useNavigate()

    const handleLogout = () => {
        navigate('/')
        logout()
        closeModal()
    }

    return (
        <Modal
            open={open}
            onCancel={closeModal}
            centered
            width={variant === 'LOGOUT' ? 420 : 480}
            title={variant === 'LOGOUT' ? 'Đăng xuất' : null}
            footer={variant === 'LOGOUT' ? [
                <button
                    key="back"
                    className="px-5 h-10 bg-slate-100 hover:bg-slate-200 mr-2 rounded-xl font-semibold text-slate-700 transition-colors"
                    onClick={closeModal}
                >Hủy</button>,
                <button
                    key="submit"
                    className="px-5 h-10 bg-rose-500 hover:bg-rose-600 rounded-xl font-semibold text-white transition-colors"
                    onClick={handleLogout}
                >Đăng xuất</button>
            ] : null}
        >
            {variant === 'LOGIN' ? <LoginForm/> : null}
            {variant === 'REGISTER' ? <RegisterForm/> : null}
            {variant === 'LOGOUT' ? <p className="text-slate-600 text-md py-2">Bạn có chắc chắn muốn đăng xuất khỏi tài khoản?</p> : null}
        </Modal>
    )
}

export default AuthModal