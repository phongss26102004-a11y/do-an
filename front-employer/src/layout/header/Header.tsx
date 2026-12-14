import { Link } from "react-router-dom";
import placeholder from "../../assets/images/placeholder.webp"
import { Popover } from "antd";
import { FaBars, FaAngleDown, FaPlus, FaMagnifyingGlass, FaXmark } from "react-icons/fa6";
import useSider from "../../shared/hooks/useSider";
import { IoHelpCircleOutline, IoLogOutOutline, IoSettingsOutline } from "react-icons/io5";
import useLogoutModal from "../../shared/hooks/useLogoutModal";
import useAuth from "../../shared/hooks/useAuth";
import Logo from "../../shared/components/brand/Logo";
import NotificationBell from "./NotificationBell";

const menuItem = 'flex items-center gap-3 px-3 py-2.5 rounded-xl text-[15px] font-medium transition-colors'

export default function Header() {

    const { isOpen, toggle } = useSider()
    const { open: openLogoutModal } = useLogoutModal()
    const { user } = useAuth()

    return (
        <header className="fixed top-0 h-16 flex justify-between items-center px-3 sm:px-4 w-full z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200/70">
            <div className="flex items-center gap-3">
                <button
                    className="flex items-center justify-center size-10 rounded-xl text-lg text-slate-600 hover:bg-slate-100 transition-colors"
                    onClick={toggle}
                    aria-label="Open sidebar"
                >
                    {isOpen ? <FaXmark/> : <FaBars/> }
                </button>
                <Logo />
            </div>
            <div className="flex items-center gap-2">
                <Link
                    to="/create-job"
                    className="hidden md:inline-flex items-center gap-2 h-10 px-4 rounded-xl bg-brand-gradient text-white! text-sm font-semibold shadow-glow hover:brightness-110 transition-all"
                >
                    <FaPlus />
                    <span>Đăng tin</span>
                </Link>
                <Link
                    to="/applicants"
                    className="hidden md:inline-flex items-center gap-2 h-10 px-4 rounded-xl text-sm font-semibold text-slate-700! bg-slate-100 hover:bg-slate-200 transition-colors"
                >
                    <FaMagnifyingGlass />
                    <span>Hồ sơ ứng tuyển</span>
                </Link>
                <NotificationBell />
                <Popover
                    placement="bottomRight"
                    arrow={false}
                    trigger="click"
                    content={(
                        <div className="flex w-64 flex-col gap-1">
                            <div className="flex items-center gap-3 p-3 mb-1 rounded-xl bg-linear-to-br from-primary-50 to-cyan-50">
                                <img
                                    className="size-10 rounded-full object-cover ring-2 ring-white"
                                    src={user?.avatar_url || placeholder}
                                    alt=""
                                />
                                <div className="min-w-0">
                                    <p className="font-semibold text-slate-900 truncate">{user?.full_name}</p>
                                    <p className="text-xs text-slate-500">Nhà tuyển dụng</p>
                                </div>
                            </div>
                            <Link to="/account/settings" className={`${menuItem} text-slate-700! hover:bg-slate-100`}>
                                <IoSettingsOutline className="text-lg" />
                                <span>Cài đặt tài khoản</span>
                            </Link>
                            <Link to="/help" className={`${menuItem} text-slate-700! hover:bg-slate-100`}>
                                <IoHelpCircleOutline className="text-lg" />
                                <span>Hỗ trợ</span>
                            </Link>
                            <div className="my-1 h-px bg-slate-100"></div>
                            <button className={`${menuItem} text-rose-600 hover:bg-rose-50`} onClick={openLogoutModal}>
                                <IoLogOutOutline className="text-lg" />
                                <span>Đăng xuất</span>
                            </button>
                        </div>
                    )}
                >
                    <button
                        className="flex items-center gap-1.5 rounded-full p-1 pr-2.5 bg-slate-100 hover:bg-primary-50 transition-colors group"
                        aria-label="Account popover"
                    >
                        <img
                            className="size-8 rounded-full object-cover ring-2 ring-white"
                            src={user?.avatar_url || placeholder}
                            alt=""
                        />
                        <FaAngleDown className="text-xs text-slate-500 group-hover:text-primary" />
                    </button>
                </Popover>
            </div>
        </header>
    )
}
