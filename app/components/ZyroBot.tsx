'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BOT_FAQS, matchBotReply } from '../lib/botFaq';

interface ZyroBotProps {
  onBookCall: () => void;
}

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  showCta?: boolean;
}

const QUICK_CHIPS = BOT_FAQS.slice(0, 4);

export default function ZyroBot({ onBookCall }: ZyroBotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: "Hi! I'm Zyrodev's assistant. Ask about our services, timelines, tech stack, or book a call directly.",
      showCta: true,
    },
  ]);

  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen]);

  const sendQuery = (text: string, presetAnswer?: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };

    const replyText = presetAnswer || matchBotReply(trimmed).answer;
    const botMsg: ChatMessage = {
      id: `b-${Date.now() + 1}`,
      sender: 'bot',
      text: replyText,
      showCta: true,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendQuery(input);
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-label="Zyrodev Assistant"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="fixed inset-x-3 bottom-20 sm:static sm:mb-3 w-auto sm:w-[360px] h-[66dvh] sm:h-[470px] rounded-3xl bg-bone text-ink border border-ink/20 shadow-[0_24px_60px_rgba(11,11,12,0.28)] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-5 py-3.5 bg-ink text-bone flex items-center justify-between gap-3 select-none">
              <div className="flex items-center gap-2.5">
                <span className="px-2 py-0.5 rounded bg-coral text-ink font-mono text-[10px] font-bold">
                  ZD
                </span>
                <div>
                  <div className="text-sm font-bold leading-tight">Zyrodev Assistant</div>
                  <div className="font-mono text-[10px] text-bone/60">Instant FAQ · Always Online</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-full hover:bg-white/10 text-bone/80 hover:text-bone flex items-center justify-center text-xs transition-colors"
                aria-label="Close assistant"
              >
                ✕
              </button>
            </div>

            {/* Messages Area */}
            <div
              ref={listRef}
              data-lenis-prevent
              className="flex-1 overflow-y-auto p-4 space-y-3 bg-bone"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-ink text-bone rounded-br-sm'
                        : 'bg-bone-elevated text-ink border border-bone-border rounded-bl-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                  {msg.sender === 'bot' && msg.showCta && (
                    <button
                      type="button"
                      onClick={() => {
                        setIsOpen(false);
                        onBookCall();
                      }}
                      className="mt-1.5 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-coral hover:bg-coral-hover text-ink font-semibold text-[11px] transition-colors"
                    >
                      <span>Book a Call</span>
                      <span aria-hidden="true">→</span>
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Quick Chips */}
            <div className="px-3 py-2 border-t border-bone-border bg-bone-elevated/70 flex gap-1.5 overflow-x-auto hide-scrollbar">
              {QUICK_CHIPS.map((faq) => (
                <button
                  key={faq.id}
                  type="button"
                  onClick={() => sendQuery(faq.label, faq.answer)}
                  className="flex-none px-3 py-1.5 rounded-full bg-bone border border-bone-border hover:border-coral text-ink text-[11px] font-medium transition-colors"
                >
                  {faq.label}
                </button>
              ))}
            </div>

            {/* Input Bar */}
            <form
              onSubmit={handleSubmit}
              className="p-3 border-t border-bone-border bg-bone-elevated flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a question..."
                className="flex-1 bg-bone border border-bone-border rounded-full px-4 py-2 text-base sm:text-xs text-ink placeholder:text-ink-muted focus:outline-none focus:border-ink"
              />
              <button
                type="submit"
                className="px-4 py-2 min-h-[38px] rounded-full bg-coral hover:bg-coral-hover text-ink font-semibold text-xs transition-colors flex-none"
                aria-label="Send question"
              >
                Send
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-coral hover:bg-coral-hover text-ink shadow-[0_10px_28px_rgba(255,107,69,0.45)] flex items-center justify-center transition-transform duration-200 hover:scale-105 ml-auto"
        aria-label={isOpen ? 'Close Zyrodev assistant' : 'Open Zyrodev assistant'}
        aria-expanded={isOpen}
      >
        {isOpen ? (
          <span className="text-base font-bold">✕</span>
        ) : (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>
        )}
      </button>
    </div>
  );
}
