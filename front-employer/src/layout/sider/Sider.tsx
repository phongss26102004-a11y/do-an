import useSider from "../../shared/hooks/useSider"
import { cn } from "../../shared/utils/cn"
import placeholder from "../../assets/images/placeholder.webp"
import SiderItem from "./SiderItem"
import { Link } from "react-router-dom"
import useSiderRoutes from "../../shared/hooks/useSiderRoutes"
import useAuth from "../../shared/hooks/useAuth"

export default function Sider() {

    const { isOpen, toggle } = useSider()
    const { routes } = useSiderRoutes()
    const { user } = useAuth()

    return (
        <>
            <aside className={cn(
                "group/sider fixed top-0 z-40 pt-16 h-full bg-white border-r border-slate-200/70 transition-all duration-300 overflow-hidden hover:w-72 hover:shadow-2xl hover:shadow-slate-900/10",
                isOpen ? 'w-72' : 'w-0 md:w-[72px] sider-collapsed'
            )}>
                <div className="relative flex flex-col h-full px-3 py-4 gap-1 w-72 overflow-y-auto overflow-x-hidden scrollbar-hide">
                    <Link
                        to="/account/settings"
                        className="flex items-center gap-3 p-1.5 mb-2 rounded-2xl hover:bg-slate-50 transition-colors"
                    >
                        <img
                            className="shrink-0 rounded-full object-cover size-9 ring-2 ring-primary-100"
                            src={user?.avatar_url || placeholder}
                            alt=""
                        />
                        <div className="min-w-0 sider-label">
                            <h5 className="font-semibold text-slate-900 truncate">{user?.full_name}</h5>
                            <p className="text-xs text-slate-500">Nhà tuyển dụng</p>
                        </div>
                    </Link>
                    {routes.map((item, index) => (
                        <SiderItem
                            key={index}
                            divider={item.divider}
                            label={item.label}
                            onClick={item.onClick}
                            icon={item.icon}
                            href={item.href}
                            active={item.active}
                        />
                    ))}
                </div>
            </aside>
            <button
                className={cn(
                    "fixed inset-0 z-30 bg-slate-900/30 backdrop-blur-[2px]",
                    isOpen ? 'block md:hidden' : 'hidden'
                )}
                onClick={toggle}
                aria-label="Close sidebar"
            ></button>
        </>
    )
}
