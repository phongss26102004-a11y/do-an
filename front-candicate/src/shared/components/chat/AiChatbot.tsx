import React, { useState, useRef, useEffect } from 'react';
import { FaRobot, FaPaperPlane, FaXmark, FaMinus } from 'react-icons/fa6';
import http from '../../utils/http';
import { cn } from '../../utils/cn';
import ReactMarkdown from 'react-markdown';

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

export const AiChatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Xin chào! Tôi là trợ lý AI. Tôi có thể giúp gì cho bạn về việc làm và nghề nghiệp?',
      isBot: true,
      timestamp: new Date(),
    },
  ]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen && !isMinimized) {
      scrollToBottom();
    }
  }, [messages, isOpen, isMinimized]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      isBot: false,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const response = await http.post('/chatbot/ask', {
        question: input,
      });

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: response.data.answer,
        isBot: true,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: 'Rất tiếc, đã có lỗi xảy ra khi kết nối với AI. Vui lòng thử lại sau.',
        isBot: true,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 flex size-14 items-center justify-center rounded-full bg-brand-gradient text-white shadow-glow ring-4 ring-white/70 transition-all duration-300 hover:scale-105 hover:brightness-110 active:scale-95"
        title="Trò chuyện với AI"
        aria-label="Trò chuyện với AI"
      >
        <FaRobot className="text-2xl" />
        <span className="absolute -top-0.5 -right-0.5 flex size-4">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex size-4 rounded-full bg-emerald-500 ring-2 ring-white"></span>
        </span>
      </button>
    );
  }

  return (
    <div
      className={cn(
        "fixed bottom-6 right-6 z-[60] flex w-[calc(100vw-3rem)] max-w-96 flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200/80 shadow-2xl shadow-indigo-950/20 transition-all duration-300 animate-fade-in-up",
        isMinimized ? "h-16" : "h-[min(520px,calc(100svh-3rem))]"
      )}
    >
      {/* Header */}
      <div className="relative flex h-16 shrink-0 items-center justify-between overflow-hidden bg-brand-gradient px-4 text-white">
        <div className="pointer-events-none absolute -right-8 -top-10 size-32 rounded-full bg-white/10 blur-2xl"></div>
        <div className="relative flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/25">
            <FaRobot className="text-lg" />
          </div>
          <div>
            <h3 className="text-sm font-semibold leading-tight">AI Assistant</h3>
            <div className="mt-0.5 flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-emerald-400"></span>
              <span className="text-[11px] text-white/80">Trực tuyến</span>
            </div>
          </div>
        </div>
        <div className="relative flex items-center gap-1">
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
          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto bg-slate-50 p-4 scrollbar-hide">
            <div className="flex flex-col gap-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    "flex flex-col gap-1 max-w-[85%]",
                    msg.isBot ? "self-start" : "self-end items-end"
                  )}
                >
                  <div
                    className={cn(
                      "rounded-2xl px-4 py-2.5 text-sm leading-relaxed break-words markdown-content",
                      msg.isBot
                        ? "bg-white text-slate-800 ring-1 ring-slate-200 shadow-card rounded-tl-md"
                        : "bg-brand-gradient text-white shadow-glow rounded-tr-md"
                    )}
                  >
                    <ReactMarkdown>{msg.text}</ReactMarkdown>
                  </div>
                  <span className="px-1 text-[10px] text-slate-400">
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              ))}
              {loading && (
                <div className="self-start flex flex-col gap-1">
                  <div className="rounded-2xl rounded-tl-md bg-white px-4 py-3.5 ring-1 ring-slate-200 shadow-card">
                    <div className="flex gap-1">
                      <span className="size-1.5 animate-bounce rounded-full bg-primary-300"></span>
                      <span className="size-1.5 animate-bounce rounded-full bg-primary-400 [animation-delay:0.2s]"></span>
                      <span className="size-1.5 animate-bounce rounded-full bg-primary-500 [animation-delay:0.4s]"></span>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Input Area */}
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
                className="h-10 min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-primary-400 focus:bg-white focus:ring-4 focus:ring-primary-100"
              />
              <button
                type="submit"
                disabled={!input.trim() || loading}
                aria-label="Gửi"
                className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-glow transition-all hover:brightness-110 active:scale-95 disabled:bg-none disabled:bg-slate-300 disabled:shadow-none"
              >
                <FaPaperPlane className="text-sm" />
              </button>
            </form>
          </div>
        </>
      )}
    </div>
  );
};

export default AiChatbot;
