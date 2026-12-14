import { useForm } from "react-hook-form";
import { cn } from "../../../shared/utils/cn";
import { toast } from "react-toastify";
import { useState } from "react";
import { changePasswordApi } from "../../../shared/apis/userApi";
import { FaKey, FaLock, FaShieldHalved } from "react-icons/fa6";

export type UpdatePasswordRequest = {
    current_password: string
    new_password: string
    confirm_password: string
}

const labelClass = "block mb-1.5 text-sm font-medium text-slate-700"
const inputClass = "h-11 w-full rounded-xl bg-white pl-10 pr-3.5 text-sm text-slate-800 ring-1 ring-slate-200 placeholder:text-slate-400 transition-shadow hover:ring-slate-300 focus:outline-hidden focus:ring-2 focus:ring-primary/50"
const errorInputClass = "ring-rose-400 hover:ring-rose-400 focus:ring-rose-300"
const iconClass = "pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-slate-400"
const errorTextClass = "absolute left-0 top-full mt-1 text-xs font-medium text-rose-500"

export default function ChangePassword() {

    const { register, handleSubmit, reset, formState: { errors } } = useForm<UpdatePasswordRequest>()
    const [loading, setLoading] = useState(false)

    const handleReset = () => {
        reset({
            current_password: '',
            new_password: '',
            confirm_password: '',
        })
    }

    const onSubmit = (values: UpdatePasswordRequest) => {
        if(values.new_password !== values.confirm_password) {
            toast.error('Mật khẩu xác nhận không chính xác!')
            return
        }

        setLoading(true)

        changePasswordApi(values)
            .then((res) => {
                toast.success(res.message ?? "Đổi mật khẩu thành công!")
            }).catch((err) => {
                toast.error(err?.response?.data?.message || err?.message)
            }).finally(() => {
                setLoading(false)
                handleReset()
            })
    }

    return (
        <div className="w-full p-5 sm:p-8">
            <div className="mb-6 pb-5 border-b border-slate-100">
                <h2 className="text-xl font-bold tracking-tight text-slate-900">Thay đổi mật khẩu</h2>
                <p className="text-sm text-slate-500">Bảo vệ tài khoản của bạn bằng một mật khẩu mạnh</p>
            </div>
            <form onSubmit={handleSubmit(onSubmit)} className="max-w-xl">
                <div className="flex flex-col gap-7">
                    <div className="relative">
                        <label htmlFor="current_password" className={labelClass}>Mật khẩu hiện tại</label>
                        <div className="relative">
                            <FaLock className={iconClass} />
                            <input
                                id="current_password"
                                type="password"
                                autoComplete="current-password"
                                placeholder="Nhập mật khẩu hiện tại"
                                className={cn(
                                    inputClass,
                                    errors?.current_password && errorInputClass
                                )}
                                {...register("current_password", { required: true })}
                            />
                        </div>
                        {errors?.current_password && <span className={errorTextClass}>Vui lòng nhập mật khẩu hiện tại!</span>}
                    </div>
                    <div className="relative">
                        <label htmlFor="new_password" className={labelClass}>Mật khẩu mới</label>
                        <div className="relative">
                            <FaKey className={iconClass} />
                            <input
                                id="new_password"
                                type="password"
                                autoComplete="new-password"
                                placeholder="Nhập mật khẩu mới"
                                className={cn(
                                    inputClass,
                                    errors?.new_password && errorInputClass
                                )}
                                {...register("new_password", { required: true })}
                            />
                        </div>
                        {errors?.new_password && <span className={errorTextClass}>Vui lòng nhập mật khẩu mới!</span>}
                    </div>
                    <div className="relative">
                        <label htmlFor="confirm_password" className={labelClass}>Nhập lại mật khẩu</label>
                        <div className="relative">
                            <FaShieldHalved className={iconClass} />
                            <input
                                id="confirm_password"
                                type="password"
                                autoComplete="new-password"
                                placeholder="Nhập lại mật khẩu mới"
                                className={cn(
                                    inputClass,
                                    errors?.confirm_password && errorInputClass
                                )}
                                {...register("confirm_password", { required: true })}
                            />
                        </div>
                        {errors?.confirm_password && <span className={errorTextClass}>Vui lòng nhập lại mật khẩu mới!</span>}
                    </div>
                </div>
                <div className="mt-8 pt-5 flex gap-3 justify-end border-t border-slate-100">
                    <button
                        type="button"
                        className="h-11 px-5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold transition-colors"
                        onClick={handleReset}
                    >
                        Hủy
                    </button>
                    <button
                        type="submit"
                        className={cn(
                            "h-11 px-6 rounded-xl bg-brand-gradient text-white font-semibold shadow-glow hover:brightness-110 transition-all",
                            loading && "opacity-60 cursor-progress"
                        )}
                    >
                        {loading ? "Đang cập nhật..." : "Cập nhật"}
                    </button>
                </div>
            </form>
        </div>
    )
}
