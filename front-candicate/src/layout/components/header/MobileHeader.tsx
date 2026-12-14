import { useState } from "react"
import { FaBars } from "react-icons/fa6"
import { Link, NavLink } from "react-router-dom"
import { cn } from "../../../shared/utils/cn"
import { NAVLINKS, USERDROPDOWNLINKS } from "./navLinks"
import { Drawer, Menu } from "antd"
import useAuth from "../../../shared/hooks/useAuth"
import useAuthModal from "../../../shared/hooks/useAuthModal"
import placeholder from "../../../assets/placeholder.webp"
import Logo from "../../../shared/components/brand/Logo"

const EMPLOYER_URL = import.meta.env.VITE_EMPLOYER_REGISTER_URL

const MobileHeader = () => {

    const [isOpenSidebar, setIsOpenSidebar] = useState(false)
    const { isAuthenticated, user } = useAuth()
    const { openModal } = useAuthModal()

    const openAuthModal = (variant : 'LOGIN' | 'REGISTER' | 'LOGOUT') => {
        setIsOpenSidebar(false)
        openModal(variant)
    }

    const linkClassName = ({isActive}: {isActive: boolean}) => cn(
        "font-medium !text-slate-700 hover:!text-primary",
        isActive ? "!text-primary" : ""
    )

    return (
        <header className="lg:hidden w-full">
            <div className="container mx-auto px-4 flex justify-between items-center h-16">
                <Logo />
                <button
                    className="flex items-center justify-center size-10 rounded-xl text-lg text-slate-700 bg-slate-100 hover:bg-primary-50 hover:text-primary transition-colors"
                    onClick={() => setIsOpenSidebar(true)}
                    aria-label="Mở menu"
                >
                    <FaBars />
                </button>
                <Drawer
                    title={<Logo />}
                    onClose={() => setIsOpenSidebar(false)}
                    open={isOpenSidebar}
                    width={320}
                >
                    {(isAuthenticated && !!user) ? (
                        <div className="flex items-center gap-3 p-3 mb-3 rounded-2xl bg-linear-to-br from-primary-50 to-violet-50">
                            <img
                                src={user?.avatar_url ?? placeholder}
                                alt="User avatar"
                                className="size-12 rounded-full object-cover ring-2 ring-white"
                            />
                            <div className="min-w-0">
                                <p className="text-slate-900 font-semibold truncate">{user?.full_name}</p>
                                <p className="text-xs text-slate-500 truncate">{user?.email}</p>
                            </div>
                        </div>
                    ) : null}
                    <Menu
                        mode="inline"
                        className="!border-none"
                        items={NAVLINKS.map(link => ({
                            key: link.id,
                            label: <NavLink to={link.path} className={linkClassName}>{link.label}</NavLink>,
                            children: link?.children?.map(({id, path, label, icon: Icon}) => ({
                                key: id,
                                icon: Icon ? <Icon /> : <></>,
                                label: <NavLink to={path} className={linkClassName}>{label}</NavLink>,
                            }))
                        }))}
                    />
                    {(isAuthenticated && !!user) ? (
                        <>
                            <Menu
                                mode="inline"
                                className="!border-none"
                                items={[
                                    {
                                        key: 'user',
                                        label: <span className="font-medium text-slate-700">Tài khoản của tôi</span>,
                                        children: USERDROPDOWNLINKS.map(({id, path, label, icon: Icon}) => ({
                                            key: id,
                                            icon: Icon ? <Icon /> : <></>,
                                            label: <NavLink to={path} className={linkClassName}>{label}</NavLink>,
                                        }))
                                    }
                                ]}
                            />
                            <button
                                onClick={() => openAuthModal('LOGOUT')}
                                className="w-full rounded-xl px-3 py-2.5 font-semibold bg-rose-50 text-rose-600 hover:bg-rose-100 mt-4 transition-colors"
                            >Đăng xuất</button>
                        </>
                    ) : (
                        <div className="flex flex-col gap-2 mt-4">
                            <button
                                onClick={() => openAuthModal('LOGIN')}
                                className="rounded-xl px-3 py-2.5 font-semibold border border-primary-200 text-primary bg-primary-50 hover:bg-primary-100 transition-colors"
                            >Đăng nhập</button>
                            <button
                                onClick={() => openAuthModal('REGISTER')}
                                className="rounded-xl px-3 py-2.5 font-semibold text-white bg-brand-gradient shadow-glow"
                            >Đăng ký</button>
                            <Link
                                to={EMPLOYER_URL}
                                className="rounded-xl px-3 py-2.5 font-semibold !text-white !bg-slate-900 text-center"
                            >Đăng tuyển & tìm hồ sơ</Link>
                        </div>
                    )}
                </Drawer>
            </div>
        </header>
    )
}

export default MobileHeader
