import React, { useState, useRef, useEffect, useMemo } from 'react';
import { FaMessage, FaPaperPlane, FaXmark, FaMinus, FaChevronLeft } from 'react-icons/fa6';
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';
import http from '../../utils/http';
import { cn } from '../../utils/cn';
import ReactMarkdown from 'react-markdown';
import useAuth from '../../hooks/useAuth';
import { getAppliedJobs } from '../../apis/applyApi';
import { AppliedJobResponse } from '../../types/recruitmentDetails';
import { toast } from 'react-toastify';
import { OPEN_CHAT_EVENT, emitChatUnread } from '../../utils/chatEvents';

interface ChatMessage {
  senderId: string;
  receiverId: string;
  message: string;
  createdAt: string;
}

export const EmployerChat: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [selectedEmployer, setSelectedEmployer] = useState<{id: string, name: string, logo: string} | null>(null);
  const [appliedJobs, setAppliedJobs] = useState<AppliedJobResponse[]>([]);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [stompClient, setStompClient] = useState<Client | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  // So tin chua doc theo tung nha tuyen dung
  const [unread, setUnread] = useState<Record<string, number>>({});
  // Ref de handler WebSocket luon doc duoc trang thai moi nhat
  const viewRef = useRef({ isOpen, isMinimized, selectedId: '' as string | undefined });
  viewRef.current = { isOpen, isMinimized, selectedId: selectedEmployer?.id };
  const employersRef = useRef<{ id: string; name: string }[]>([]);

  // Filter unique employers from applied jobs
  const uniqueEmployers = useMemo(() => {
    const employersMap = new Map();
    appliedJobs.forEach(app => {
      const company = app.job?.company;
      const authorId = (app.job as any)?.author_id;
      if (company && authorId && !employersMap.has(authorId)) {
        employersMap.set(authorId, {
          id: authorId,
          name: company.name,
          logo: company.logo_url
        });
      }
    });
    return Array.from(employersMap.values());
  }, [appliedJobs]);
  employersRef.current = uniqueEmployers;

  const totalUnread = Object.values(unread).reduce((a, b) => a + b, 0);
  useEffect(() => {
    emitChatUnread(totalUnread);
  }, [totalUnread]);

  // Nut tin nhan tren header mo khung chat
  useEffect(() => {
    const open = () => {
      setIsOpen(true);
      setIsMinimized(false);
    };
    window.addEventListener(OPEN_CHAT_EVENT, open);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, open);
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      fetchAppliedJobs();
    }
  }, [isAuthenticated, isOpen]);

  // Ket noi WebSocket ngay khi dang nhap de nhan thong bao tin nhan moi
  useEffect(() => {
    if (!isAuthenticated || !user?.id) return;
    const client = connectWebSocket(user.id);
    return () => {
      client.deactivate();
    };
  }, [isAuthenticated, user?.id]);

  useEffect(() => {
    if (selectedEmployer && selectedEmployer.id && user) {
      fetchChatHistory();
    }
  }, [selectedEmployer, user]);

  // Dang xem cuoc tro chuyen nao thi xoa so tin chua doc cua cuoc do
  useEffect(() => {
    const id = selectedEmployer?.id;
    if (id && isOpen && !isMinimized) {
      setUnread(prev => (prev[id] ? { ...prev, [id]: 0 } : prev));
    }
  }, [selectedEmployer, isOpen, isMinimized]);

  const fetchAppliedJobs = async () => {
    try {
      const data = await getAppliedJobs({
        page: 0,
        size: 50,
        sortBy: 'applicationDate',
        direction: 'desc'
      });
      setAppliedJobs(data.result.appliedJobs);
    } catch (error) {
      console.error('Failed to fetch applied jobs', error);
    }
  };

  const fetchChatHistory = async () => {
    if (!selectedEmployer || !selectedEmployer.id || !user) return;
    try {
      const response = await http.get(`/chat/history/${user.id}/${selectedEmployer.id}`);
      setMessages(response.data);
      scrollToBottom();
    } catch (error) {
      console.error('Failed to fetch chat history', error);
    }
  };

  const connectWebSocket = (userId: string) => {
    const client = new Client({
      webSocketFactory: () => new SockJS(`${import.meta.env.VITE_API_URL}/ws`),
      reconnectDelay: 5000,
      onConnect: () => {
        // Moi tin den kenh nay deu la tin nguoi khac gui cho minh
        client.subscribe(`/topic/messages/${userId}`, (message) => {
          const newMessage: ChatMessage = JSON.parse(message.body);
          const view = viewRef.current;
          const isViewing = view.isOpen && !view.isMinimized && view.selectedId === newMessage.senderId;
          if (view.selectedId === newMessage.senderId) {
            setMessages((prev) => [...prev, newMessage]);
          }
          if (!isViewing) {
            setUnread(prev => ({ ...prev, [newMessage.senderId]: (prev[newMessage.senderId] || 0) + 1 }));
            const name = employersRef.current.find(e => e.id === newMessage.senderId)?.name ?? 'Nhà tuyển dụng';
            toast.info(`${name}: ${newMessage.message.slice(0, 80)}`, {
              onClick: () => window.dispatchEvent(new Event(OPEN_CHAT_EVENT)),
            });
          }
        });
      },
      onStompError: (frame) => {
        console.error('Broker reported error: ' + frame.headers['message']);
        console.error('Additional details: ' + frame.body);
      },
    });

    client.activate();
    setStompClient(client);
    return client;
  };

  const scrollToBottom = () => {
    setTimeout(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!input.trim() || !stompClient || !selectedEmployer || !user) return;

    const chatMessage = {
      senderId: user.id,
      receiverId: selectedEmployer.id,
      message: input,
    };

    stompClient.publish({
      destination: '/app/chat/send',
      body: JSON.stringify(chatMessage),
    });

    // Optimistically add message
    const optimisticMessage: ChatMessage = {
      ...chatMessage,
      createdAt: new Date().toISOString()
    };
    setMessages(prev => [...prev, optimisticMessage]);
    setInput('');
  };

  if (!isAuthenticated) return null;

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-24 z-50 flex size-14 items-center justify-center rounded-full bg-linear-to-br from-emerald-500 to-teal-600 text-white shadow-[0_10px_30px_-10px_rgb(5_150_105_/_0.6)] ring-4 ring-white/70 transition-all duration-300 hover:scale-105 hover:brightness-110 active:scale-95"
        title="Trò chuyện với nhà tuyển dụng"
        aria-label="Trò chuyện với nhà tuyển dụng"
      >
        <FaMessage className="text-xl" />
        {totalUnread > 0 && (
          <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-[11px] font-bold text-white ring-2 ring-white">{totalUnread}</span>
        )}
      </button>
    );
  }

  return (
    <div
      className={cn(
        "fixed bottom-6 right-6 sm:right-24 z-50 flex w-[calc(100vw-3rem)] max-w-96 flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200/80 shadow-2xl shadow-emerald-950/15 transition-all duration-300 animate-fade-in-up",
        isMinimized ? "h-16" : "h-[min(520px,calc(100svh-3rem))]"
      )}
    >
      {/* Header */}
      <div className="relative flex h-16 shrink-0 items-center justify-between overflow-hidden bg-linear-to-br from-emerald-500 to-teal-600 px-4 text-white">
        <div className="pointer-events-none absolute -right-8 -top-10 size-32 rounded-full bg-white/10 blur-2xl"></div>
        <div className="relative flex min-w-0 items-center gap-3">
          {selectedEmployer && !isMinimized && (
            <button
              onClick={() => setSelectedEmployer(null)}
              className="flex size-8 shrink-0 items-center justify-center rounded-lg text-white/90 transition-colors hover:bg-white/15 hover:text-white"
              aria-label="Quay lại"
            >
              <FaChevronLeft />
            </button>
          )}
          <div className={cn(
            "flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-xl ring-1",
            selectedEmployer ? "bg-white p-1 ring-white/60" : "bg-white/15 ring-white/25"
          )}>
            {selectedEmployer ? (
                <img src={selectedEmployer.logo} alt="" className="size-full object-contain" />
            ) : (
                <FaMessage className="text-lg" />
            )}
          </div>
          <div className="min-w-0">
            <h3 className="truncate max-w-[180px] text-sm font-semibold leading-tight">
              {selectedEmployer ? selectedEmployer.name : "Nhà tuyển dụng"}
            </h3>
            <p className="mt-0.5 text-[11px] text-white/80">Trò chuyện trực tiếp</p>
          </div>
        </div>
        <div className="relative flex shrink-0 items-center gap-1">
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="flex size-8 items-center justify-center rounded-lg text-white/90 transition-colors hover:bg-white/15 hover:text-white"
            aria-label="Thu nhỏ"
          >
            <FaMinus />
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="flex size-8 items-center justify-center rounded-lg text-white/90 transition-colors hover:bg-white/15 hover:text-white"
            aria-label="Đóng"
          >
            <FaXmark />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {selectedEmployer ? (
            <>
              {/* Chat Messages */}
              <div className="flex-1 overflow-y-auto bg-slate-50 p-4 scrollbar-hide">
                <div className="flex flex-col gap-3">
                  {messages.map((msg, index) => {
                    const isMe = msg.senderId === user?.id;
                    return (
                      <div
                        key={index}
                        className={cn(
                          "flex flex-col gap-1 max-w-[80%]",
                          isMe ? "self-end items-end" : "self-start items-start"
                        )}
                      >
                        <div
                          className={cn(
                            "rounded-2xl px-3.5 py-2 text-sm leading-relaxed break-words markdown-content",
                            isMe
                              ? "bg-linear-to-br from-emerald-500 to-teal-600 text-white rounded-tr-md shadow-[0_8px_20px_-10px_rgb(5_150_105_/_0.6)]"
                              : "bg-white text-slate-800 ring-1 ring-slate-200 shadow-card rounded-tl-md"
                          )}
                        >
                          <ReactMarkdown>{msg.message}</ReactMarkdown>
                        </div>
                      </div>
                    );
                  })}
                  <div ref={messagesEndRef} />
                </div>
              </div>

              {/* Chat Input */}
              <div className="shrink-0 border-t border-slate-100 bg-white p-3">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSend();
                  }}
                  className="flex items-center gap-2"
                >
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Nhập tin nhắn..."
                    className="h-10 min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-emerald-400 focus:bg-white focus:ring-4 focus:ring-emerald-100"
                  />
                  <button
                    type="submit"
                    disabled={!input.trim()}
                    aria-label="Gửi"
                    className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-emerald-500 to-teal-600 text-white transition-all hover:brightness-110 active:scale-95 disabled:bg-none disabled:bg-slate-300"
                  >
                    <FaPaperPlane className="text-sm" />
                  </button>
                </form>
              </div>
            </>
          ) : (
            /* Employer List */
            <div className="flex flex-1 flex-col overflow-y-auto bg-white">
              <div className="px-4 pt-4 pb-2">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Tin nhắn gần đây</h4>
              </div>
              {uniqueEmployers.length > 0 ? (
                <div className="px-2 pb-2">
                  {uniqueEmployers.map((emp) => (
                    <button
                      key={emp.id}
                      onClick={() => setSelectedEmployer(emp)}
                      className="group flex w-full items-center gap-3 rounded-xl p-2.5 text-left transition-colors hover:bg-emerald-50/70"
                    >
                      <div className="size-12 shrink-0 overflow-hidden rounded-xl bg-white p-1 ring-1 ring-slate-200">
                        <img src={emp.logo} alt={emp.name} className="size-full object-contain" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h4 className="truncate text-sm font-semibold text-slate-900 group-hover:text-emerald-700">{emp.name}</h4>
                        <p className="truncate text-xs text-slate-500">
                          {unread[emp.id] ? `${unread[emp.id]} tin nhắn mới` : 'Nhấp để bắt đầu trò chuyện'}
                        </p>
                      </div>
                      {unread[emp.id] ? (
                        <span className="flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-rose-500 px-1 text-[11px] font-bold text-white">{unread[emp.id]}</span>
                      ) : null}
                      <FaChevronLeft className="shrink-0 rotate-180 text-xs text-slate-300 transition-colors group-hover:text-emerald-500" />
                    </button>
                  ))}
                </div>
              ) : (
                <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
                  <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-emerald-50 text-2xl text-emerald-500">
                    <FaMessage />
                  </div>
                  <p className="text-sm text-slate-500">Bạn chưa ứng tuyển công việc nào để có thể chat với nhà tuyển dụng.</p>
                </div>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default EmployerChat;
