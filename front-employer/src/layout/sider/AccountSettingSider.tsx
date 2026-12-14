import { useMemo, useState } from "react"
import { cn } from "../../shared/utils/cn"
import { FaBars, FaRegBuilding, FaXmark } from "react-icons/fa6"
import { Link, useLocation } from "react-router-dom"
import { IoLockClosedOutline, IoSettingsOutline } from "react-icons/io5"

export default function AccountSettingSider() {

    const [open, setOpen] = useState(false)
    const { pathname } = useLocation()

    const routes = useMemo(() => [
        {
            label: 'Thông tin cá nhân',
            icon: IoSettingsOutline,
            href: '/account/settings',
            active: pathname === '/account/settings'
        },
        {
            label: 'Đổi mật khẩu',
            icon: IoLockClosedOutline,
            href: '/account/settings/password',
            active: pathname === '/account/settings/password'
        },
        // {
        //     label: 'Giấy phép đăng ký doanh nghiệp',
        //     icon: IoReaderOutline,
        //     href: '/account/settings/company-license',
        //     active: pathname === '/account/settings/company-license'
        // },
        {
            label: 'Thông tin công ty',
            icon: FaRegBuilding,
            href: '/account/settings/company',
            active: pathname === '/account/settings/company'
        },
    ], [pathname])

    return (
        <div className={cn(
            "absolute h-full z-20 bg-slate-50/80 border-r border-slate-200/70 transition-all duration-300 overflow-x-hidden",
            open ? 'w-72 shadow-xl lg:shadow-none' : 'w-12 lg:w-72'
        )}>
            <div className="w-72 flex flex-col gap-1 p-1.5 lg:p-3">
                <button
                    className="flex items-center justify-center size-9 rounded-lg text-slate-600 hover:bg-white lg:hidden"
                    onClick={() => setOpen(prev => !prev)}
                    aria-label="Toggle menu"
                >
                    {open ? <FaXmark size={18}/> : <FaBars size={18}/> }
                </button>
                <p className="hidden lg:block px-3 pt-1 pb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">Tài khoản</p>
                {routes.map(({ href, label, icon: Icon, active }) => (
                    <Link
                        key={href}
                        to={href}
                        className={cn(
                            "flex items-center gap-4 px-2 lg:px-3 py-2.5 rounded-xl font-medium whitespace-nowrap transition-colors",
                            active
                                ? "bg-white text-primary-700! shadow-sm ring-1 ring-slate-200/80"
                                : "text-slate-600! hover:bg-white hover:text-slate-900!"
                        )}
                    >
                        {Icon ? <Icon size={20} className={cn("shrink-0", active && "text-primary")}/> : null}
                        {label}
                    </Link>
                ))}
            </div>
        </div>
    )
}
