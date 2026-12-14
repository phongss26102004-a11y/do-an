import { FaArrowRightFromBracket } from "react-icons/fa6"
import useAuthModal from "../../../shared/hooks/useAuthModal"
import { User } from "../../../shared/types/user"
import DropdownItem from "./DropdownItem"
import { USERDROPDOWNLINKS } from "./navLinks"
import placeholder from "../../../assets/placeholder.webp"

const DropdownUser = ({
    user
}: {
    user: User
}) => {

    const { openModal } = useAuthModal()

    return (
        <div className="flex flex-col gap-1 min-w-80 max-h-[28rem] overflow-y-auto">
            <div className="flex items-center gap-3 p-3 mb-1 rounded-xl bg-linear-to-br from-primary-50 to-violet-50">
                <img
                    src={user?.avatar_url ?? placeholder}
                    alt="User avatar"
                    className="size-12 rounded-full object-cover ring-2 ring-white shadow-sm"
                />
                <div className="min-w-0">
                    <p className="text-md text-slate-900 font-semibold truncate">{user?.full_name}</p>
                    <p className="text-xs text-slate-500">Mã ứng viên: <span className="font-medium text-primary">{user?.id}</span></p>
                    <p className="text-xs text-slate-500 truncate">{user?.email}</p>
                </div>
            </div>
            {USERDROPDOWNLINKS.map((link) => (
                <DropdownItem
                    key={link.id}
                    {...link}
                />
            ))}
            <div className="my-1 h-px bg-slate-100"></div>
            <button
                className="group flex items-center gap-3 px-3 py-2.5 rounded-xl text-md transition-colors hover:bg-rose-50 text-rose-600 font-medium"
                onClick={() => openModal('LOGOUT')}
            >
                <span className="flex items-center justify-center size-9 rounded-lg bg-rose-50 group-hover:bg-white transition-colors">
                    <FaArrowRightFromBracket className="text-base"/>
                </span>
                Đăng xuất
            </button>
        </div>
    )
}

export default DropdownUser
