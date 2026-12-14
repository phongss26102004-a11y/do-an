// Su kien noi giua nut tin nhan tren header va khung chat voi nha tuyen dung
export const OPEN_CHAT_EVENT = 'open-employer-chat'
export const CHAT_UNREAD_EVENT = 'employer-chat-unread'

export const openEmployerChat = () => window.dispatchEvent(new Event(OPEN_CHAT_EVENT))

export const emitChatUnread = (count: number) =>
    window.dispatchEvent(new CustomEvent<number>(CHAT_UNREAD_EVENT, { detail: count }))
