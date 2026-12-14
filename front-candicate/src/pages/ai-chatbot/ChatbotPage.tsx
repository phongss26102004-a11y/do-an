import React, { useState, useRef, useEffect } from 'react';
import { FaPaperPlane, FaRobot, FaSpinner, FaWandMagicSparkles } from 'react-icons/fa6';
import axios from 'axios';
import { cn } from '../../shared/utils/cn';

interface Message {
  role: 'user' | 'bot';
  content: string;
  timestamp: Date;
}

const QUICK_SUGGESTIONS = [
  'What jobs match my skills?',
  'How to write a better CV?',
  'Best career tips for me'
];

export const ChatbotPage: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'bot',
      content: 'Hi! 👋 I\'m your job portal assistant. Ask me anything about jobs, career advice, or finding the right position!',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      role: 'user',
      content: inputMessage,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setLoading(true);

    try {
      const response = await axios.post(
        'http://localhost:8080/api/chatbot/ask',
        {
          question: inputMessage,
          jobContext: 'Available jobs context from database'
        }
      );

      if (response.data.success) {
        setMessages(prev => [...prev, {
          role: 'bot',
          content: response.data.answer,
          timestamp: new Date()
        }]);
      }
    } catch (error) {
      setMessages(prev => [...prev, {
        role: 'bot',
        content: 'Sorry, I encountered an error. Please try again.',
        timestamp: new Date()
      }]);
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
            <FaRobot />
          </span>
          <div className="min-w-0">
            <h1 className="text-xl font-bold tracking-tight text-white">Trợ lý AI</h1>
            <p className="text-sm text-indigo-100 line-clamp-1">AI-powered job recommendations and career advice</p>
          </div>
          <span className="ml-auto hidden shrink-0 items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium ring-1 ring-white/20 sm:inline-flex">
            <span className="size-2 rounded-full bg-emerald-400"></span>
            Trực tuyến
          </span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-8 sm:px-6">
        <div className="container mx-auto max-w-4xl space-y-5">
          {messages.map((msg, idx) => {
            const isUser = msg.role === 'user';
            return (
              <div key={idx} className={cn('flex items-end gap-2.5 animate-fade-in-up', isUser ? 'justify-end' : 'justify-start')}>
                {!isUser && (
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-gradient text-sm text-white shadow-glow">
                    <FaRobot />
                  </span>
                )}
                <div
                  className={cn(
                    'max-w-[80%] sm:max-w-lg px-4 py-2.5 rounded-2xl break-words',
                    isUser
                      ? 'bg-brand-gradient text-white rounded-br-md shadow-glow'
                      : 'bg-white text-slate-800 ring-1 ring-slate-200 rounded-bl-md shadow-card'
                  )}
                >
                  <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">{msg.content}</p>
                  <span className={cn('mt-1 block text-[11px]', isUser ? 'text-right text-white/70' : 'text-slate-400')}>
                    {msg.timestamp.toLocaleTimeString()}
                  </span>
                </div>
              </div>
            );
          })}
          {loading && (
            <div className="flex items-end gap-2.5 justify-start">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-gradient text-sm text-white shadow-glow">
                <FaRobot />
              </span>
              <div className="rounded-2xl rounded-bl-md bg-white px-4 py-3.5 ring-1 ring-slate-200 shadow-card">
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

      {/* Composer */}
      <div className="border-t border-slate-200 bg-white px-4 py-4 sm:px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="mb-3 flex flex-wrap items-center gap-2 text-sm">
            <span className="inline-flex items-center gap-1.5 font-medium text-slate-500">
              <FaWandMagicSparkles className="text-accent" />
              Câu hỏi gợi ý:
            </span>
            {QUICK_SUGGESTIONS.map((suggestion, idx) => (
              <button
                key={idx}
                onClick={() => setInputMessage(suggestion)}
                className="rounded-full bg-primary-50 px-3 py-1 text-primary-700 ring-1 ring-primary-100 transition-colors hover:bg-primary-100 hover:ring-primary-200"
              >
                {suggestion}
              </button>
            ))}
          </div>
          <form onSubmit={handleSendMessage} className="flex gap-3">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Hỏi về việc làm, kỹ năng, lời khuyên nghề nghiệp..."
              className="h-12 min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-primary-400 focus:bg-white focus:ring-4 focus:ring-primary-100"
            />
            <button
              type="submit"
              disabled={loading || !inputMessage.trim()}
              aria-label="Gửi"
              className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-glow transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none disabled:hover:brightness-100"
            >
              {loading ? <FaSpinner className="size-4 animate-spin" /> : <FaPaperPlane className="size-4" />}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ChatbotPage;
