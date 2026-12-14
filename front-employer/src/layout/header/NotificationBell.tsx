import { Popover } from "antd"
import { Link } from "react-router-dom"
import { useQuery } from "@tanstack/react-query"
import dayjs from "dayjs"
import { FaRegBell, FaUserPlus } from "react-icons/fa6"
import { getProfiles } from "../../shared/apis/applicantApi"

// Chuong thong bao: cac ho so ung tuyen moi nhat vao tin cua nha tuyen dung (chua xem = moi)
export default function NotificationBell() {

    const { data } = useQuery({
        queryKey: ['employer-notifications'],
        queryFn: () => getProfiles({ job: '', page: 0, size: 10, sortBy: 'applicationDate', direction: 'desc' }),
        refetchInterval: 60_000,
        retry: 0,
    })

    const items = data?.result.profiles ?? []
    const unviewed = items.filter(item => !item.recruitmentDetailsResponse.viewed).length

    const content = (
        <div className="w-80">
            <div className="flex items-center justify-between px-1 pb-2 border-b border-slate-100">
                <p className="font-semibold text-slate-900">Thông báo</p>
                <Link to="/applicants" className="text-xs font-medium text-primary! hover:underline">Xem tất cả</Link>
            </div>
            {items.length === 0 ? (
                <div className="flex flex-col items-center gap-2 py-6 text-center">
                    <span className="flex size-12 items-center justify-center rounded-2xl bg-primary-50 text-xl text-primary"><FaRegBell /></span>
                    <p className="font-medium text-slate-700">Không có thông báo</p>
                    <p className="text-xs text-slate-400">Hồ sơ ứng tuyển mới sẽ xuất hiện tại đây</p>
                </div>
            ) : (
                <ul className="max-h-80 overflow-y-auto py-1">
                    {items.map(item => {
                        const rd = item.recruitmentDetailsResponse
                        const profile = item.profileResponse
                        return (
                            <li key={rd.id}>
                                <Link
                                    to={profile ? `/profile/${profile.id}` : '/applicants'}
                                    className="flex gap-3 rounded-lg px-2 py-2.5 text-sm text-slate-700! hover:bg-slate-50"
                                >
                                    <span className="mt-0.5 shrink-0 text-primary"><FaUserPlus /></span>
                                    <span className="min-w-0 flex-1">
                                        <span className="line-clamp-2"><b>{profile?.fullname || 'Ứng viên'}</b> đã nộp hồ sơ{profile?.position ? ` (${profile.position})` : ''}.</span>
                                        <span className="text-xs text-slate-400">{dayjs(rd.application_date).format('DD/MM/YYYY')}</span>
                                    </span>
                                    {!rd.viewed ? <span className="mt-1.5 size-2 shrink-0 rounded-full bg-rose-500"></span> : null}
                                </Link>
                            </li>
                        )
                    })}
                </ul>
            )}
        </div>
    )

    return (
        <Popover placement="bottomRight" arrow={false} trigger="click" content={content}>
            <button
                className="relative flex items-center justify-center size-10 rounded-full text-lg text-slate-600 bg-slate-100 hover:bg-primary-50 hover:text-primary transition-colors"
                aria-label="Open notification"
            >
                <FaRegBell />
                {unviewed > 0 ? (
                    <span className="absolute -top-0.5 -right-0.5 min-w-5 h-5 px-1 flex items-center justify-center rounded-full bg-rose-500 text-[11px] font-bold text-white ring-2 ring-white">{unviewed}</span>
                ) : null}
            </button>
        </Popover>
    )
}
