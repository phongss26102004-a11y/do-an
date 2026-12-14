import { NavLink } from "react-router-dom"
import { NavLinkType } from "./navLinks"
import { cn } from "../../../shared/utils/cn"

type DropdownItemPropsType = Omit<NavLinkType, 'id' | 'children'>

const DropdownItem = ({label, path, icon: Icon}: DropdownItemPropsType) => {

    return (
        <NavLink to={path} className={({isActive}) => cn(
            "group flex items-center gap-3 px-3 py-2.5 rounded-xl text-md font-medium transition-colors text-slate-700! hover:bg-primary-50 hover:text-primary!",
            isActive && "bg-primary-50 text-primary!"
        )}>
            {Icon ? (
                <span className="flex items-center justify-center size-9 shrink-0 rounded-lg bg-slate-100 text-slate-500 group-hover:bg-white group-hover:text-primary transition-colors">
                    <Icon className="text-base"/>
                </span>
            ) : null}
            {label}
        </NavLink>
    )
}

export default DropdownItem
