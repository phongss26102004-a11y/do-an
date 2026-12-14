import { FormEvent, useState } from "react"
import { toast } from "react-toastify"
import { FaKey, FaLock, FaShieldHalved } from "react-icons/fa6"
import PageHeader from "../../shared/components/layout/PageHeader"
import { changePasswordApi, ChangePasswordRequest } from "../../shared/apis/userApi"

const EMPTY: ChangePasswordRequest = { current_password: '', new_password: '', confirm_password: '' }

const FIELDS = [
    { name: 'current_password', label: 'Mật khẩu hiện tại', placeholder: 'Nhập mật khẩu hiện tại', icon: FaLock, autoComplete: 'current-password' },
    { name: 'new_password', label: 'Mật khẩu mới', placeholder: 'Nhập mật khẩu mới (ít nhất 6 ký tự)', icon: FaKey, autoComplete: 'new-password' },
    { name: 'confirm_password', label: 'Nhập lại mật khẩu mới', placeholder: 'Nhập lại mật khẩu mới', icon: FaShieldHalved, autoComplete: 'new-password' },
] as const

const ChangePassword = () => {

    const [values, setValues] = useState<ChangePasswordRequest>(EMPTY)
    const [loading, setLoading] = useState(false)

    const onSubmit = (e: FormEvent) => {
        e.preventDefault()
        if (!values.current_password || !values.new_password || !values.confirm_password) {
            toast.error('Vui lòng nhập đầy đủ thông tin!')
            return
        }
        if (values.new_password.length < 6) {
            toast.error('Mật khẩu mới phải có ít nhất 6 ký tự!')
            return
        }
        if (values.new_password !== values.confirm_password) {
            toast.error('Mật khẩu xác nhận không khớp!')
            return
        }
        setLoading(true)
        changePasswordApi(values)
            .then(() => {
                toast.success('Đổi mật khẩu thành công!')
                setValues(EMPTY)
            })
            .catch(() => { /* interceptor da hien thong bao loi */ })
            .finally(() => setLoading(false))
    }

    return (
        <main className="container mx-auto py-8 px-4">
            <section className="w-full max-w-2xl mx-auto">
                <PageHeader
                    icon={FaShieldHalved}
                    title="Đổi mật khẩu"
                    description="Bảo vệ tài khoản của bạn bằng một mật khẩu mạnh"
                />
                <form onSubmit={onSubmit} className="surface-card p-5 sm:p-8 flex flex-col gap-6">
                    {FIELDS.map(field => (
                        <div key={field.name}>
                            <label htmlFor={field.name} className="block mb-1.5 text-sm font-medium text-slate-700">{field.label}</label>
                            <div className="relative">
                                <field.icon className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-slate-400" />
                                <input
                                    id={field.name}
                                    type="password"
                                    autoComplete={field.autoComplete}
                                    placeholder={field.placeholder}
                                    value={values[field.name]}
                                    onChange={e => setValues(prev => ({ ...prev, [field.name]: e.target.value }))}
                                    className="h-11 w-full rounded-xl bg-white pl-10 pr-3.5 text-sm text-slate-800 ring-1 ring-slate-200 placeholder:text-slate-400 hover:ring-slate-300 focus:outline-none focus:ring-2 focus:ring-primary/50"
                                />
                            </div>
                        </div>
                    ))}
                    <div className="pt-2 flex gap-3 justify-end">
                        <button
                            type="button"
                            onClick={() => setValues(EMPTY)}
                            className="h-11 px-5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold transition-colors"
                        >
                            Hủy
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="h-11 px-6 rounded-xl bg-brand-gradient text-white font-semibold shadow-glow hover:brightness-110 transition-all disabled:opacity-60"
                        >
                            {loading ? 'Đang cập nhật...' : 'Cập nhật'}
                        </button>
                    </div>
                </form>
            </section>
        </main>
    )
}

export default ChangePassword
