import { useEffect, useMemo, useState } from "react"
import { Popover } from "antd"
import { Link } from "react-router-dom"
import { useQuery } from "@tanstack/react-query"
import { FaCircleCheck, FaCircleXmark, FaEye, FaRegBell, FaRegComments } from "react-icons/fa6"
import { getAppliedJobs } from "../../../shared/apis/applyApi"
import { CHAT_UNREAD_EVENT, openEmployerChat } from "../../../shared/utils/chatEvents"

const SEEN_KEY = 'jpt_seen_notifications'

const readSeen = (): string[] => {
    try { return JSON.parse(localStorage.getItem(SEEN_KEY) || '[]') } catch { return [] }
}

type Props = { buttonClass: string }

// Chuong thong bao: lay tu trang thai cac don ung tuyen (NTD da xem / chap nhan / tu choi)
export const NotificationBell = ({ buttonClass }: Props) => {

    const [seen, setSeen] = useState<string[]>(readSeen)
    const { data } = useQuery({
        queryKey: ['notifications'],
        queryFn: () => getAppliedJobs({ page: 0, size: 20, sortBy: 'applicationDate', direction: 'desc' }),
        refetchInterval: 60_000,
        retry: 0,
    })

    const notifications = useMemo(() => (data?.result.appliedJobs ?? [])
        .filter(item => item.recruitmentDetails.status !== 0 || item.recruitmentDetails.viewed)
        .map(item => {
            const rd = item.recruitmentDetails
            const title = item.job?.title ?? 'công việc'
            const key = `${rd.id}:${rd.status}:${rd.viewed}`
            if (rd.status === 1) return { key, icon: <FaCircleCheck className="text-emerald-500" />, text: <>Hồ sơ ứng tuyển <b>{title}</b> đã được nhà tuyển dụng chấp nhận.</> }
            if (rd.status === 2) return { key, icon: <FaCircleXmark className="text-rose-500" />, text: <>Hồ sơ ứng tuyển <b>{title}</b> chưa phù hợp{rd.feedback ? `: ${rd.feedback}` : '.'}</> }
            return { key, icon: <FaEye className="text-sky-500" />, text: <>Nhà tuyển dụng đã xem hồ sơ ứng tuyển <b>{title}</b>.</> }
        }), [data])

    const unread = notifications.filter(n => !seen.includes(n.key)).length

    const markAllSeen = () => {
        const keys = notifications.map(n => n.key)
        localStorage.setItem(SEEN_KEY, JSON.stringify(keys))
        setSeen(keys)
    }

    const content = (
        <div className="w-80">
            <div className="flex items-center justify-between px-1 pb-2 border-b border-slate-100">
                <p className="font-semibold text-slate-900">Thông báo</p>
                <Link to="/viec-lam-da-ung-tuyen" className="text-xs font-medium text-primary hover:underline">Xem tất cả</Link>
            </div>
            {notifications.length === 0 ? (
                <p className="py-6 text-center text-sm text-slate-500">Chưa có thông báo nào.</p>
            ) : (
                <ul className="max-h-80 overflow-y-auto py-1">
                    {notifications.map(n => (
                        <li key={n.key}>
                            <Link
                                to="/viec-lam-da-ung-tuyen"
                                className="flex gap-3 rounded-lg px-2 py-2.5 text-sm text-slate-700 hover:bg-slate-50"
                            >
                                <span className="mt-0.5 shrink-0">{n.icon}</span>
                                <span className="line-clamp-3">{n.text}</span>
                                {!seen.includes(n.key) ? <span className="mt-1.5 size-2 shrink-0 rounded-full bg-rose-500"></span> : null}
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )

    return (
        <Popover
            placement="bottomRight"
            trigger="click"
            arrow={false}
            content={content}
            onOpenChange={(open) => { if (!open) markAllSeen() }}
        >
            <button className={buttonClass} aria-label="Thông báo">
                <FaRegBell />
                {unread > 0 ? (
                    <span className="absolute -top-0.5 -right-0.5 min-w-5 h-5 px-1 flex items-center justify-center rounded-full bg-rose-500 text-[11px] font-bold text-white ring-2 ring-white">{unread}</span>
                ) : null}
            </button>
        </Popover>
    )
}

// Nut tin nhan: mo khung chat voi nha tuyen dung, hien so tin chua doc
export const ChatButton = ({ buttonClass }: Props) => {

    const [unread, setUnread] = useState(0)

    useEffect(() => {
        const handler = (e: Event) => setUnread((e as CustomEvent<number>).detail)
        window.addEventListener(CHAT_UNREAD_EVENT, handler)
        return () => window.removeEventListener(CHAT_UNREAD_EVENT, handler)
    }, [])

    return (
        <button className={buttonClass} aria-label="Tin nhắn" onClick={openEmployerChat}>
            <FaRegComments />
            {unread > 0 ? (
                <span className="absolute -top-0.5 -right-0.5 min-w-5 h-5 px-1 flex items-center justify-center rounded-full bg-rose-500 text-[11px] font-bold text-white ring-2 ring-white">{unread}</span>
            ) : null}
        </button>
    )
}
