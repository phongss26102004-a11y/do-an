import { Popover } from "antd"
import { NAVLINKS } from "./navLinks"
import { Link, NavLink } from "react-router-dom"
import DropdownHeader from "./DropdownHeader"
import { cn } from "../../../shared/utils/cn"
import useAuthModal from "../../../shared/hooks/useAuthModal"
import useAuth from "../../../shared/hooks/useAuth"
import { FaAngleDown, FaArrowRight } from "react-icons/fa6"
import { ChatButton, NotificationBell } from "./NotificationBell"
import placeholder from "../../../assets/placeholder.webp"
import DropdownUser from "./DropdownUser"
import Logo from "../../../shared/components/brand/Logo"

const EMPLOYER_URL = import.meta.env.VITE_EMPLOYER_REGISTER_URL

const iconButton = "relative flex justify-center items-center size-10 rounded-full text-lg text-slate-600 bg-slate-100 hover:bg-primary-50 hover:text-primary transition-colors"

const DesktopHeader = () => {

    const { isAuthenticated, user } = useAuth()
    const { openModal } = useAuthModal()

    return (
        <header className="hidden lg:block w-full">
            <div className="container mx-auto px-4 flex justify-between items-center h-[72px]">
                <nav className="flex items-center gap-8">
                    <Logo />
                    <div className="flex items-center gap-1">
                        {NAVLINKS.map(link => (
                            <Popover
                                key={link.id}
                                placement="bottomLeft"
                                arrow={false}
                                content={link.children ? <DropdownHeader links={link.children}/> : null}>
                                <NavLink
                                    to={link.path}
                                    className={({isActive}) => cn(
                                        "group flex items-center gap-1.5 px-4 py-2 rounded-full text-[15px] font-medium text-slate-700 hover:text-primary hover:bg-primary-50 transition-colors",
                                        isActive && "text-primary bg-primary-50"
                                    )}
                                >
                                    {link.label}
                                    {link.children ? <FaAngleDown className="text-xs opacity-60 transition-transform group-hover:rotate-180"/> : null}
                                </NavLink>
                            </Popover>
                        ))}
                    </div>
                </nav>
                {(isAuthenticated && !!user) ? (
                    <nav className="flex items-center gap-3 text-md">
                        <Link
                            to={EMPLOYER_URL}
                            className="group mr-2 pr-5 border-r border-slate-200 flex flex-col items-end justify-center"
                        >
                            <p className="text-xs text-slate-400">Bạn là nhà tuyển dụng?</p>
                            <p className="text-sm font-semibold text-slate-800 group-hover:text-primary flex items-center gap-1.5 transition-colors">
                                Đăng tuyển ngay <FaArrowRight className="text-xs transition-transform group-hover:translate-x-0.5"/>
                            </p>
                        </Link>
                        <NotificationBell buttonClass={iconButton} />
                        <ChatButton buttonClass={iconButton} />
                        <Popover
                            placement="bottomRight"
                            arrow={false}
                            content={<DropdownUser user={user}/>}>
                            <div
                                className="flex items-center gap-1 rounded-full p-1 pr-3 bg-slate-100 hover:bg-primary-50 group cursor-pointer transition-colors"
                            >
                                <img
                                    src={user?.avatar_url ?? placeholder}
                                    alt="User avatar"
                                    className="size-9 rounded-full object-cover ring-2 ring-white"
                                />
                                <FaAngleDown className="text-slate-500 group-hover:text-primary ml-1 group-hover:rotate-180 transition-all"/>
                            </div>
                        </Popover>
                    </nav>
                ) : (
                    <nav className="flex items-center gap-2 text-md">
                        <button
                            onClick={() => openModal('LOGIN')}
                            className="rounded-full px-5 py-2.5 text-sm font-semibold text-slate-700 hover:text-primary hover:bg-primary-50 transition-colors"
                        >Đăng nhập</button>
                        <button
                            onClick={() => openModal('REGISTER')}
                            className="rounded-full px-5 py-2.5 text-sm font-semibold text-white bg-brand-gradient shadow-glow hover:brightness-110 transition-all"
                        >Đăng ký</button>
                        <Link
                            to={EMPLOYER_URL}
                            className="ml-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 transition-colors"
                        >Đăng tuyển & tìm hồ sơ</Link>
                    </nav>
                )}
            </div>
        </header>
    )
}

export default DesktopHeader
