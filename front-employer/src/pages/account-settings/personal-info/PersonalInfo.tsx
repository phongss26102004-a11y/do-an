import { useForm } from "react-hook-form"
import { cn } from "../../../shared/utils/cn"
import AvatarUpload from "./AvatarUpload"
import { useState } from "react"
import placeholder from "../../../assets/images/placeholder.webp"
import useAuth from "../../../shared/hooks/useAuth"
import { UserUpdateRequest } from "../../../shared/types/user"
import { updateApi } from "../../../shared/apis/userApi"
import { toast } from "react-toastify"
import { FaChevronDown, FaLock } from "react-icons/fa6"

const labelClass = "block mb-1.5 text-sm font-medium text-slate-700"
const inputClass = "h-11 w-full rounded-xl bg-white px-3.5 text-sm text-slate-800 ring-1 ring-slate-200 placeholder:text-slate-400 transition-shadow hover:ring-slate-300 focus:outline-hidden focus:ring-2 focus:ring-primary/50 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500 disabled:hover:ring-slate-200"
const errorInputClass = "ring-rose-400 hover:ring-rose-400 focus:ring-rose-300"
const errorTextClass = "absolute left-0 top-full mt-1 w-full text-xs font-medium text-rose-500"

export default function PersonalInfo() {

    const [loading, setLoading] = useState(false)
    const { user, update } = useAuth()
    const { register, handleSubmit, reset, formState: { errors } } = useForm({
        defaultValues: {
            company_name: user?.company_name,
            full_name: user?.full_name,
            gender: user?.gender,
            phone_number: user?.phone_number,
            address: user?.address,
        }
    })
    const [avatar, setAvatar] = useState<any>(user?.avatar_url ?? '')

    const handleReset = () => {
        reset({
            company_name: user?.company_name,
            full_name: user?.full_name,
            gender: user?.gender,
            phone_number: user?.phone_number,
            address: user?.address,
        })
    }

    const onSubmit = (values: any) => {

        setLoading(true)

        const data: UserUpdateRequest = {
            ...values,
            avatar_url: avatar,
        }

        updateApi(data)
            .then((res) => {
                toast.success(res.message ?? "Cập nhật thông tin thành công!")
                update(res.result)
            }).catch((err) => {
                toast.error(err?.response?.data?.message || err?.message)
            }).finally(() => {
                setLoading(false)
            })

    }

    return (
        <div className="w-full p-5 sm:p-8">
            <div className="mb-6 pb-5 border-b border-slate-100">
                <h2 className="text-xl font-bold tracking-tight text-slate-900">Thông tin cá nhân</h2>
                <p className="text-sm text-slate-500">Cập nhật thông tin cá nhân và ảnh đại diện của bạn</p>
            </div>
            <div className="mb-8">
                <p className={labelClass}>Ảnh đại diện</p>
                <div className="rounded-2xl bg-slate-50/80 p-4 ring-1 ring-slate-100">
                    <AvatarUpload src={avatar || placeholder} onChange={setAvatar}/>
                </div>
            </div>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-7">
                    <div className="relative">
                        <label htmlFor="email" className={labelClass}>Email</label>
                        <div className="relative">
                            <input
                                id="email"
                                type="email"
                                autoComplete="email"
                                value={user?.email}
                                disabled
                                className={cn(inputClass, 'pr-10')}
                            />
                            <FaLock className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-400" />
                        </div>
                    </div>
                    <div className="relative">
                        <label
                            htmlFor="company_name"
                            className={labelClass}
                        >Tên công ty</label>
                        <input
                            id="company_name"
                            type="text"
                            autoComplete="name"
                            placeholder="Nhập tên công ty"
                            className={cn(
                                inputClass,
                                errors?.company_name && errorInputClass
                            )}
                            {...register("company_name", { required: 'Vui lòng nhập tên công ty!' })}
                        />
                        {errors?.company_name && <span className={errorTextClass}>{errors?.company_name.message as string}</span>}
                    </div>
                    <div className="relative">
                        <label
                            htmlFor="full_name"
                            className={labelClass}
                        >Họ và tên</label>
                        <input
                            id="full_name"
                            type="text"
                            autoComplete="name"
                            placeholder="Nhập họ và tên"
                            className={cn(
                                inputClass,
                                errors?.full_name && errorInputClass
                            )}
                            {...register("full_name", { required: 'Vui lòng nhập họ và tên!' })}
                        />
                        {errors?.full_name && <span className={errorTextClass}>{errors?.full_name.message as string}</span>}
                    </div>
                    <div className="relative">
                        <label
                            htmlFor="gender"
                            className={labelClass}
                        >Giới tính</label>
                        <div className="relative">
                            <select
                                id="gender"
                                className={cn(inputClass, "appearance-none pr-10 cursor-pointer")}
                                {...register('gender')}
                            >
                                <option value="MALE">Nam</option>
                                <option value="FEMALE">Nữ</option>
                                <option value="OTHER">Khác</option>
                            </select>
                            <FaChevronDown className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-400" />
                        </div>
                    </div>
                    <div className="relative">
                        <label
                            htmlFor="phone_number"
                            className={labelClass}
                        >Số điện thoại</label>
                        <input
                            id="phone_number"
                            type="tel"
                            autoComplete="tel"
                            placeholder="Nhập số điện thoại"
                            className={cn(
                                inputClass,
                                errors?.phone_number && errorInputClass
                            )}
                            {...register("phone_number", { required: 'Vui lòng nhập số điện thoại!' })}
                        />
                        {errors?.phone_number && <span className={errorTextClass}>{errors?.phone_number.message as string}</span>}
                    </div>
                    <div className="relative">
                        <label
                            htmlFor="address"
                            className={labelClass}
                        >Địa chỉ</label>
                        <input
                            id="address"
                            type="text"
                            autoComplete="address"
                            placeholder="Nhập địa chỉ"
                            className={cn(
                                inputClass,
                                errors?.address && errorInputClass
                            )}
                            {...register("address", { required: 'Vui lòng nhập địa chỉ!' })}
                        />
                        {errors?.address && <span className={errorTextClass}>{errors?.address.message as string}</span>}
                    </div>
                </div>
                <div className="mt-8 pt-5 flex gap-3 w-full justify-end border-t border-slate-100">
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
                            loading && 'opacity-60 cursor-progress',
                        )}>
                            {loading ? "Đang cập nhật..." : "Cập nhật"}
                        </button>
                </div>
            </form>
        </div>
    )
}
