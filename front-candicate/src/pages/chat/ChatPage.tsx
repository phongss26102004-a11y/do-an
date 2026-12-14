import React, { useState, useEffect, useRef } from 'react';
import { FaComments, FaPaperPlane, FaRegCommentDots, FaSpinner } from 'react-icons/fa6';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { Link, useParams } from 'react-router-dom';
import { cn } from '../../shared/utils/cn';

interface ChatMessage {
  senderId: number;
  receiverId: number;
  message: string;
  createdAt: string;
  isRead: boolean;
}

interface ChatPageProps {
  currentUserId?: number;
  otherUserId?: number;
  otherUserName?: string;
}

export const ChatPage: React.FC<ChatPageProps> = ({
  currentUserId = 1,
  otherUserId,
  otherUserName = 'Nhà tuyển dụng'
}) => {
  const params = useParams<{ receiverId: string }>();
  const resolvedOtherUserId = otherUserId ?? Number(params.receiverId ?? 0);
  const hasReceiver = resolvedOtherUserId > 0;
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const stompClient = useRef<any>(null);

  useQuery({
    queryKey: ['chat-history', currentUserId, resolvedOtherUserId],
    queryFn: async () => {
      const response = await axios.get<ChatMessage[]>(
        `http://localhost:8080/api/chat/history/${currentUserId}/${resolvedOtherUserId}`
      );
      setMessages(response.data);
      return response.data;
    },
    enabled: hasReceiver,
    refetchInterval: 5000
  });

  useEffect(() => {
    const ws = new WebSocket('ws://localhost:8080/ws/chat');

    ws.onopen = () => {
      if (stompClient.current) {
        stompClient.current.subscribe(`/user/${currentUserId}/queue/messages`,
          (msg: any) => {
            const body = JSON.parse(msg.body);
            setMessages(prev => [...prev, body]);
          }
        );
      }
    };

    ws.onclose = () => console.log('WebSocket disconnected');
    ws.onerror = (error) => console.error('WebSocket error:', error);

    stompClient.current = ws;

    return () => {
      stompClient.current?.close();
    };
  }, [currentUserId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim() || !hasReceiver) return;

    setLoading(true);
    try {
      const messageData = {
        senderId: currentUserId,
        receiverId: resolvedOtherUserId,
        message: inputMessage,
        createdAt: new Date().toISOString(),
        isRead: false
      };

      if (stompClient.current) {
        stompClient.current.send('/app/chat/send', {}, JSON.stringify(messageData));
      }

      setMessages(prev => [...prev, messageData]);
      setInputMessage('');
    } catch (error) {
      console.error('Failed to send message:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] bg-surface">
      {/* Header */}
      <div className="relative overflow-hidden bg-brand-gradient px-4 py-5 text-white sm:px-6">
        <div className="absolute inset-0 bg-grid-pattern opacity-60"></div>
        <div className="pointer-events-none absolute -right-12 -top-20 size-60 rounded-full bg-white/10 blur-2xl"></div>
        <div className="relative container mx-auto max-w-4xl flex items-center gap-4">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-xl ring-1 ring-white/25 backdrop-blur">
            <FaComments />
          </span>
          <div className="min-w-0">
            <h1 className="truncate text-xl font-bold tracking-tight text-white">
              {hasReceiver ? `Trò chuyện với ${otherUserName}` : 'Trò chuyện với nhà tuyển dụng'}
            </h1>
            <p className="text-sm text-indigo-100">Trao đổi trực tiếp về cơ hội việc làm</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-8 sm:px-6">
        <div className="container mx-auto max-w-4xl">
          {!hasReceiver ? (
            <div className="surface-card mx-auto max-w-2xl p-6 sm:p-8 text-center animate-fade-in-up">
              <span className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-primary-50 text-2xl text-primary">
                <FaRegCommentDots />
              </span>
              <h2 className="mb-2 text-lg font-bold text-slate-900">Chọn cuộc hội thoại để bắt đầu</h2>
              <p className="mb-6 text-sm text-slate-500">
                Bạn có thể mở chat bằng đường dẫn dạng{' '}
                <code className="rounded-md bg-slate-100 px-1.5 py-0.5 font-mono text-[13px] font-medium text-slate-700">/chat/:receiverId</code>.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link
                  to="/chat/2"
                  className="inline-flex h-11 items-center rounded-xl bg-brand-gradient px-5 font-semibold text-white shadow-glow transition-all hover:brightness-110"
                >
                  Chat nhà tuyển dụng #2
                </Link>
                <Link
                  to="/chat/3"
                  className="inline-flex h-11 items-center rounded-xl bg-slate-100 px-5 font-semibold text-slate-700 transition-colors hover:bg-slate-200"
                >
                  Chat nhà tuyển dụng #3
                </Link>
              </div>
            </div>
          ) : null}

          <div className="mt-4 space-y-4">
            {messages.map((msg, idx) => {
              const isMe = msg.senderId === currentUserId;
              return (
                <div key={idx} className={cn('flex', isMe ? 'justify-end' : 'justify-start')}>
                  <div
                    className={cn(
                      'max-w-[80%] sm:max-w-md px-4 py-2.5 rounded-2xl break-words',
                      isMe
                        ? 'bg-brand-gradient text-white rounded-br-md shadow-glow'
                        : 'bg-white text-slate-800 ring-1 ring-slate-200 rounded-bl-md shadow-card'
                    )}
                  >
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.message}</p>
                    <span className={cn('mt-1 block text-[11px]', isMe ? 'text-right text-white/70' : 'text-slate-400')}>
                      {new Date(msg.createdAt).toLocaleTimeString()}
                    </span>
                  </div>
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>
        </div>
      </div>

      {/* Composer */}
      <form onSubmit={handleSendMessage} className="border-t border-slate-200 bg-white px-4 py-4 sm:px-6">
        <div className="container mx-auto max-w-4xl flex gap-3">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder="Nhập tin nhắn..."
            className="h-12 min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-primary-400 focus:bg-white focus:ring-4 focus:ring-primary-100"
          />
          <button
            type="submit"
            disabled={loading || !inputMessage.trim() || !hasReceiver}
            className="inline-flex h-12 shrink-0 items-center gap-2 rounded-xl bg-brand-gradient px-5 font-semibold text-white shadow-glow transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none disabled:hover:brightness-100"
          >
            {loading ? <FaSpinner className="size-4 animate-spin" /> : <FaPaperPlane className="size-4" />}
            Gửi
          </button>
        </div>
      </form>
    </div>
  );
};

export default ChatPage;
