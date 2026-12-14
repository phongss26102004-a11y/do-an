import React, { useState, useRef, useEffect } from 'react';
import { FaMessage, FaPaperPlane, FaXmark, FaMinus, FaChevronLeft, FaChevronRight, FaRegHand } from 'react-icons/fa6';
import { Client } from '@stomp/stompjs';
// @ts-ignore
import SockJS from 'sockjs-client';
import http from '../../utils/http';
import { cn } from '../../utils/cn';
import ReactMarkdown from 'react-markdown';
import useAuth from '../../hooks/useAuth';
import { toast } from 'react-toastify';

interface ChatMessage {
  senderId: string;
  receiverId: string;
  message: string;
  createdAt: string;
}

interface CandidateInfo {
  id: string;
  name: string;
  jobTitle: string;
}

export const CandidateChat: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState<CandidateInfo | null>(null);
  const [candidates, setCandidates] = useState<CandidateInfo[]>([]);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [stompClient, setStompClient] = useState<Client | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  // So tin chua doc theo tung ung vien
  const [unread, setUnread] = useState<Record<string, number>>({});
  // Ref de handler WebSocket luon doc duoc trang thai moi nhat
  const viewRef = useRef({ isOpen, isMinimized, selectedId: '' as string | undefined });
  viewRef.current = { isOpen, isMinimized, selectedId: selectedCandidate?.id };
  const candidatesRef = useRef<CandidateInfo[]>([]);
  candidatesRef.current = candidates;
  const totalUnread = Object.values(unread).reduce((a, b) => a + b, 0);

  useEffect(() => {
    if (isAuthenticated) {
      fetchCandidates();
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
    if (selectedCandidate && selectedCandidate.id && user) {
      fetchChatHistory();
    }
  }, [selectedCandidate, user]);

  // Dang xem cuoc tro chuyen nao thi xoa so tin chua doc cua cuoc do
  useEffect(() => {
    const id = selectedCandidate?.id;
    if (id && isOpen && !isMinimized) {
      setUnread(prev => (prev[id] ? { ...prev, [id]: 0 } : prev));
    }
  }, [selectedCandidate, isOpen, isMinimized]);

  const fetchCandidates = async () => {
    try {
      // Get all jobs for this employer first
      const jobsRes = await http.get('/job/all-jobs');
      const jobs = jobsRes.data?.result || [];
      
      const candidatesMap = new Map<string, CandidateInfo>();
      
      // For each job, get applicants
      for (const job of jobs) {
        try {
          const res = await http.get('/rds/profiles', {
            params: { job: job.id, page: 0, size: 50, sortBy: 'applicationDate', direction: 'desc' }
          });
          const profiles = res.data?.result?.profiles || [];
          profiles.forEach((app: any) => {
            const profile = app.profileResponse;
            const candidateUserId = profile?.author_id || profile?.id;
            if (profile && candidateUserId && !candidatesMap.has(candidateUserId)) {
              candidatesMap.set(candidateUserId, {
                id: candidateUserId,
                name: profile.fullname || profile.name || 'Ứng viên',
                jobTitle: job.title || 'Vị trí tuyển dụng'
              });
            }
          });
        } catch {
          // skip failed jobs
        }
      }
      
      setCandidates(Array.from(candidatesMap.values()));
    } catch (error) {
      console.error('Failed to fetch candidates', error);
    }
  };

  const fetchChatHistory = async () => {
    if (!selectedCandidate || !selectedCandidate.id || !user) return;
    try {
      const response = await http.get(`/chat/history/${user.id}/${selectedCandidate.id}`);
      setMessages(response.data || []);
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
            const name = candidatesRef.current.find(c => c.id === newMessage.senderId)?.name ?? 'Ứng viên';
            toast.info(`${name}: ${newMessage.message.slice(0, 80)}`, {
              onClick: () => {
                setIsOpen(true);
                setIsMinimized(false);
              },
            });
          }
        });
      },
      onStompError: (frame) => {
        console.error('Broker reported error: ' + frame.headers['message']);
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
    if (!input.trim() || !stompClient || !selectedCandidate || !user) return;

    const chatMessage = {
      senderId: user.id,
      receiverId: selectedCandidate.id,
      message: input,
    };
    
    console.log("SENDING MESSAGE FROM EMPLOYER:", chatMessage);

    stompClient.publish({
      destination: '/app/chat/send',
      body: JSON.stringify(chatMessage),
    });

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
        className="group fixed bottom-6 right-6 z-50 flex size-14 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-glow ring-4 ring-white/70 transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:brightness-110 active:scale-95"
        title="Trò chuyện với ứng viên"
        aria-label="Trò chuyện với ứng viên"
      >
        <FaMessage className="text-xl transition-transform duration-300 group-hover:-rotate-6" />
        {totalUnread > 0 && (
          <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-[11px] font-bold text-white ring-2 ring-white">{totalUnread}</span>
        )}
      </button>
    );
  }

  return (
    <div
      className={cn(
        "fixed bottom-6 right-6 z-50 flex w-[calc(100vw-3rem)] max-w-80 flex-col overflow-hidden rounded-2xl bg-white shadow-2xl shadow-slate-900/20 ring-1 ring-slate-200/80 transition-all duration-300 sm:max-w-96 sm:w-96 animate-fade-in-up",
        isMinimized ? "h-14" : "h-[520px] max-h-[calc(100svh-7rem)]"
      )}
    >
      {/* Header */}
      <div className="relative flex h-14 shrink-0 items-center justify-between overflow-hidden bg-brand-gradient px-3 text-white">
        <div className="pointer-events-none absolute -right-6 -top-10 size-28 rounded-full bg-white/10 blur-2xl"></div>
        <div className="relative flex min-w-0 items-center gap-2.5">
          {selectedCandidate && !isMinimized && (
            <button
              onClick={() => setSelectedCandidate(null)}
              className="flex size-8 shrink-0 items-center justify-center rounded-lg transition-colors hover:bg-white/15"
              aria-label="Quay lại danh sách"
            >
              <FaChevronLeft className="text-sm" />
            </button>
          )}
          <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-white/20 font-bold ring-1 ring-white/25">
            {selectedCandidate ? selectedCandidate.name.charAt(0).toUpperCase() : <FaMessage className="text-base" />}
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-semibold truncate max-w-[170px]">
              {selectedCandidate ? selectedCandidate.name : "Ứng viên"}
            </h3>
            {selectedCandidate ? (
              <p className="text-xs text-white/75 truncate max-w-[170px]">{selectedCandidate.jobTitle}</p>
            ) : (
              <p className="text-xs text-white/75 truncate max-w-[170px]">Trò chuyện với ứng viên</p>
            )}
          </div>
        </div>
        <div className="relative flex shrink-0 items-center gap-1">
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="flex size-8 items-center justify-center rounded-lg transition-colors hover:bg-white/15"
            aria-label={isMinimized ? "Mở rộng" : "Thu nhỏ"}
          >
            <FaMinus className="text-sm" />
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="flex size-8 items-center justify-center rounded-lg transition-colors hover:bg-white/15"
            aria-label="Đóng"
          >
            <FaXmark />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {selectedCandidate ? (
            <>
              {/* Chat Messages */}
              <div className="flex-1 overflow-y-auto p-4 bg-slate-50">
                <div className="flex flex-col gap-2.5">
                  {messages.length === 0 && (
                    <div className="flex flex-col items-center gap-2 py-10 text-center">
                      <span className="flex size-12 items-center justify-center rounded-2xl bg-primary-50 text-lg text-primary">
                        <FaRegHand />
                      </span>
                      <p className="text-sm font-medium text-slate-600">Hãy gửi lời chào đến {selectedCandidate.name}</p>
                    </div>
                  )}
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
                            "rounded-2xl px-3.5 py-2 text-sm leading-relaxed break-words [&_p]:m-0 [&_a]:underline",
                            isMe
                              ? "bg-brand-gradient text-white rounded-br-md shadow-sm shadow-primary/20"
                              : "bg-white text-slate-800 ring-1 ring-slate-200 rounded-bl-md shadow-sm"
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
                    className="h-10 min-w-0 flex-1 rounded-full bg-slate-100 px-4 text-sm text-slate-800 ring-1 ring-transparent placeholder:text-slate-400 transition-all focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-primary/40"
                  />
                  <button
                    type="submit"
                    disabled={!input.trim()}
                    className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-gradient text-white shadow-glow transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:bg-none disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none"
                    aria-label="Gửi tin nhắn"
                  >
                    <FaPaperPlane className="text-sm" />
                  </button>
                </form>
              </div>
            </>
          ) : (
            /* Candidate List */
            <div className="flex flex-1 flex-col overflow-y-auto bg-white">
              <div className="sticky top-0 z-10 border-b border-slate-100 bg-white/90 px-4 py-3 backdrop-blur">
                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Ứng viên đã ứng tuyển</h4>
              </div>
              {candidates.length > 0 ? (
                <div className="flex flex-col p-2">
                  {candidates.map((candidate) => (
                    <button
                      key={candidate.id}
                      onClick={() => setSelectedCandidate(candidate)}
                      className="group flex w-full items-center gap-3 rounded-xl p-2.5 transition-colors hover:bg-slate-50"
                    >
                      <div className="flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-linear-to-br from-primary-100 to-cyan-100 ring-2 ring-white">
                        <span className="text-primary-700 font-bold text-base">
                          {candidate.name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <div className="min-w-0 flex-1 text-left">
                        <h4 className="text-sm font-semibold text-slate-900 truncate group-hover:text-primary transition-colors">{candidate.name}</h4>
                        <p className="text-xs text-slate-500 truncate">
                          {unread[candidate.id] ? `${unread[candidate.id]} tin nhắn mới` : `Ứng tuyển: ${candidate.jobTitle}`}
                        </p>
                      </div>
                      <FaChevronRight className="shrink-0 text-xs text-slate-300 transition-all group-hover:translate-x-0.5 group-hover:text-primary" />
                    </button>
                  ))}
                </div>
              ) : (
                <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
                  <div className="mb-4 flex size-16 items-center justify-center rounded-2xl bg-primary-50 text-primary">
                    <FaMessage className="text-2xl" />
                  </div>
                  <p className="text-sm text-slate-500">Chưa có ứng viên nào ứng tuyển để bắt đầu trò chuyện.</p>
                </div>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default CandidateChat;
