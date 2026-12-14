import dayjs from "dayjs"
import { Profile } from "../../types/profile"
import { cn } from "../../utils/cn"
import { Link } from "react-router-dom"
import { FaPenToSquare, FaRegClock, FaRegIdBadge, FaTrash } from "react-icons/fa6"

type ProfileItemProps = {
    profile: Profile,
    className?: string
    onDelete?: (id: string) => void
}

const ProfileItem = ({
    profile,
    className,
    onDelete
}: ProfileItemProps) => {

    const TagsRender = () => {
        const tags = profile.tags?.split(",")?.map(_ => _.trim()).filter(Boolean)
        if (!tags?.length) return (
            <p className="text-[13px] italic text-slate-400">Chưa có từ khóa</p>
        )
        return (
            <div className="w-full flex flex-wrap gap-2 items-center">
                {tags.map((_, index) => (
                    <span
                        key={`${_}-${index}`}
                        className="inline-flex items-center rounded-lg bg-slate-100 px-2.5 py-1 text-[13px] font-medium text-slate-600 transition-colors group-hover:bg-primary-50 group-hover:text-primary-700"
                    >
                        {_}
                    </span>
                ))}
            </div>
        )
    }

    return (
        <div
            className={cn(
                "group relative flex flex-col gap-4 rounded-2xl bg-white p-5 ring-1 ring-slate-200/80 shadow-card hover:ring-primary-200 hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-300",
                className
            )}
        >
            <div className="flex items-start gap-3">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-lg text-primary transition-all duration-300 group-hover:bg-brand-gradient group-hover:text-white group-hover:shadow-glow">
                    <FaRegIdBadge />
                </span>
                <div className="min-w-0 flex-1">
                    <p className="text-md font-semibold text-slate-900 group-hover:text-primary transition-colors line-clamp-1">{profile.name}</p>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-500">
                        <FaRegClock className="shrink-0" />
                        Cập nhật lần cuối: {dayjs(profile.updated_at).format("DD/MM/YYYY")}
                    </p>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                    <Link
                        to={`/cap-nhat-ho-so/${profile.id}`}
                        className="flex size-9 items-center justify-center rounded-lg bg-slate-100 text-slate-500 transition-colors hover:bg-primary-50 hover:text-primary"
                        title="Chỉnh sửa hồ sơ"
                        aria-label="Chỉnh sửa hồ sơ"
                    >
                        <FaPenToSquare />
                    </Link>
                    <button
                        className="flex size-9 items-center justify-center rounded-lg bg-slate-100 text-slate-500 transition-colors hover:bg-rose-50 hover:text-rose-500"
                        onClick={() => onDelete?.(profile.id)}
                        title="Xóa hồ sơ"
                        aria-label="Xóa hồ sơ"
                    >
                        <FaTrash className="text-[13px]" />
                    </button>
                </div>
            </div>
            <div className="border-t border-slate-100 pt-4">
                <TagsRender />
            </div>
        </div>
    )
}

export default ProfileItem
