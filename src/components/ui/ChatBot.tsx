'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { MessageCircle, X, Send, Loader2, Bot, ChevronDown } from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────────────────────

interface Message {
  id: string;
  role: 'user' | 'bot';
  text: string;
  followUps?: string[];
  timestamp: Date;
}

// ─── Markdown-lite renderer ───────────────────────────────────────────────────
// Renders bold, bullet lists, tables and line breaks from bot responses.

function renderMarkdown(text: string): React.ReactNode[] {
  const lines = text.split('\n');
  const nodes: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Table (detect by | on both sides)
    if (line.trim().startsWith('|') && lines[i + 1]?.trim().startsWith('|---')) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        tableLines.push(lines[i]);
        i++;
      }
      const rows = tableLines.filter((l) => !l.trim().match(/^\|[-| ]+\|$/));
      nodes.push(
        <div key={`table-${i}`} className="overflow-x-auto my-1">
          <table className="text-xs w-full border-collapse">
            {rows.map((row, ri) => {
              const cells = row.split('|').filter((_, ci) => ci > 0 && ci < row.split('|').length - 1);
              const Tag = ri === 0 ? 'th' : 'td';
              return (
                <tr key={ri} className={ri === 0 ? 'bg-white/10' : ri % 2 === 0 ? 'bg-white/5' : ''}>
                  {cells.map((cell, ci) => (
                    <Tag
                      key={ci}
                      className="border border-white/20 px-2 py-1 text-left whitespace-nowrap"
                    >
                      {cell.trim()}
                    </Tag>
                  ))}
                </tr>
              );
            })}
          </table>
        </div>
      );
      continue;
    }

    // Bullet list
    if (line.trimStart().startsWith('•') || line.trimStart().match(/^[-*] /)) {
      const items: string[] = [];
      while (i < lines.length && (lines[i].trimStart().startsWith('•') || lines[i].trimStart().match(/^[-*] /))) {
        items.push(lines[i].replace(/^[\s•\-*]+/, ''));
        i++;
      }
      nodes.push(
        <ul key={`ul-${i}`} className="space-y-0.5 my-1 ml-2">
          {items.map((item, ii) => (
            <li key={ii} className="flex gap-1.5">
              <span className="text-neon-pink mt-0.5 shrink-0">•</span>
              <span>{inlineFormat(item)}</span>
            </li>
          ))}
        </ul>
      );
      continue;
    }

    // Numbered list
    if (line.trimStart().match(/^\d+\./)) {
      const items: string[] = [];
      while (i < lines.length && lines[i].trimStart().match(/^\d+\./)) {
        items.push(lines[i].replace(/^\s*\d+\.\s*/, ''));
        i++;
      }
      nodes.push(
        <ol key={`ol-${i}`} className="space-y-0.5 my-1 ml-2 list-none">
          {items.map((item, ii) => (
            <li key={ii} className="flex gap-1.5">
              <span className="text-gold shrink-0 font-bold">{ii + 1}.</span>
              <span>{inlineFormat(item)}</span>
            </li>
          ))}
        </ol>
      );
      continue;
    }

    // Heading (##)
    if (line.startsWith('## ')) {
      nodes.push(
        <p key={`h2-${i}`} className="font-heading font-bold text-gold text-sm mt-2 mb-0.5">
          {line.replace('## ', '')}
        </p>
      );
      i++;
      continue;
    }

    // Empty line = spacer
    if (line.trim() === '') {
      nodes.push(<div key={`br-${i}`} className="h-1" />);
      i++;
      continue;
    }

    // Normal paragraph
    nodes.push(
      <p key={`p-${i}`} className="leading-relaxed">
        {inlineFormat(line)}
      </p>
    );
    i++;
  }

  return nodes;
}

function inlineFormat(text: string): React.ReactNode {
  // Bold: **text**
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith('**') && part.endsWith('**') ? (
          <strong key={i} className="text-white font-semibold">
            {part.slice(2, -2)}
          </strong>
        ) : (
          // Inline code: *text*
          part.split(/(\*[^*]+\*)/g).map((p, j) =>
            p.startsWith('*') && p.endsWith('*') ? (
              <em key={j} className="text-gold italic">
                {p.slice(1, -1)}
              </em>
            ) : (
              p
            )
          )
        )
      )}
    </>
  );
}

// ─── Quick Reply Chips ────────────────────────────────────────────────────────

const INITIAL_QUICK_REPLIES = [
  'What products do you sell?',
  'How does custom ordering work?',
  'Shipping & delivery info',
  'Basic crochet stitches',
  'Care instructions',
];

// ─── Chat Message Bubble ──────────────────────────────────────────────────────

function MessageBubble({ msg, onFollowUp }: { msg: Message; onFollowUp: (text: string) => void }) {
  const isBot = msg.role === 'bot';

  return (
    <div className={`flex gap-2 ${isBot ? 'justify-start' : 'justify-end'}`}>
      {isBot && (
        <div className="w-7 h-7 rounded-full bg-neon-pink/20 border border-neon-pink/40 flex items-center justify-center shrink-0 mt-0.5">
          <Bot className="w-3.5 h-3.5 text-neon-pink" />
        </div>
      )}
      <div className={`max-w-[80%] space-y-2 ${isBot ? '' : 'items-end flex flex-col'}`}>
        <div
          className={`rounded-2xl px-3.5 py-2.5 text-sm ${
            isBot
              ? 'bg-surface border border-border text-text-secondary rounded-tl-sm'
              : 'bg-neon-pink text-white rounded-tr-sm'
          }`}
        >
          {isBot ? (
            <div className="space-y-0.5 text-[13px]">{renderMarkdown(msg.text)}</div>
          ) : (
            <span>{msg.text}</span>
          )}
        </div>
        {/* Follow-up chips */}
        {isBot && msg.followUps && msg.followUps.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-1">
            {msg.followUps.map((fu) => (
              <button
                key={fu}
                onClick={() => onFollowUp(fu)}
                className="text-[11px] px-2.5 py-1 rounded-full border border-neon-pink/40 text-neon-pink bg-neon-pink/5 hover:bg-neon-pink/15 transition-colors cursor-pointer whitespace-nowrap"
              >
                {fu}
              </button>
            ))}
          </div>
        )}
        <p className={`text-[10px] text-text-muted ${isBot ? '' : 'text-right'}`}>
          {msg.timestamp.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
        </p>
      </div>
    </div>
  );
}

// ─── Typing Indicator ─────────────────────────────────────────────────────────

function TypingIndicator() {
  return (
    <div className="flex gap-2 justify-start">
      <div className="w-7 h-7 rounded-full bg-neon-pink/20 border border-neon-pink/40 flex items-center justify-center shrink-0">
        <Bot className="w-3.5 h-3.5 text-neon-pink" />
      </div>
      <div className="bg-surface border border-border rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-1">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-text-muted animate-bounce"
            style={{ animationDelay: `${i * 150}ms` }}
          />
        ))}
      </div>
    </div>
  );
}

// ─── Main ChatBot Component ───────────────────────────────────────────────────

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hasUnread, setHasUnread] = useState(false);
  const [showScrollBtn, setShowScrollBtn] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Initial greeting on first open
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([
        {
          id: 'welcome',
          role: 'bot',
          text: "Namaste! 🧶 I'm Yara, your Yarn-o-Cide crochet companion. I can help with our products, custom orders, shipping, and all things crochet. What would you like to know?",
          followUps: INITIAL_QUICK_REPLIES,
          timestamp: new Date(),
        },
      ]);
    }
    if (isOpen) {
      setHasUnread(false);
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen, messages.length]);

  // Scroll to bottom when messages change
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading, isOpen]);

  const handleScroll = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const distFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    setShowScrollBtn(distFromBottom > 120);
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const sendMessage = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || isLoading) return;

      const userMsg: Message = {
        id: `user-${Date.now()}`,
        role: 'user',
        text: trimmed,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, userMsg]);
      setInput('');
      setIsLoading(true);

      try {
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: trimmed }),
        });

        if (!res.ok) throw new Error('Request failed');

        const data: { response: string; followUps: string[] } = await res.json();

        const botMsg: Message = {
          id: `bot-${Date.now()}`,
          role: 'bot',
          text: data.response,
          followUps: data.followUps,
          timestamp: new Date(),
        };

        setMessages((prev) => [...prev, botMsg]);

        if (!isOpen) setHasUnread(true);
      } catch {
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            role: 'bot',
            text: "Oops! I'm having a small hiccup 😅 Please try again in a moment.",
            timestamp: new Date(),
          },
        ]);
      } finally {
        setIsLoading(false);
      }
    },
    [isLoading, isOpen]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleFollowUp = (text: string) => {
    sendMessage(text);
  };

  return (
    <>
      {/* ── Chat Window ─────────────────────────────────────────────────── */}
      {isOpen && (
        <div
          className="fixed bottom-20 right-4 sm:right-6 z-[80] w-[min(92vw,380px)] flex flex-col rounded-2xl overflow-hidden shadow-2xl border border-border"
          style={{ height: 'min(600px, 80dvh)' }}
          role="dialog"
          aria-label="Yara — Yarn-o-Cide chat assistant"
        >
          {/* Header */}
          <div className="flex items-center gap-3 px-4 py-3 bg-obsidian-light border-b border-border shrink-0">
            <div className="w-9 h-9 rounded-full bg-neon-pink/20 border-2 border-neon-pink/60 flex items-center justify-center">
              <Bot className="w-4.5 h-4.5 text-neon-pink" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-heading font-bold text-sm text-white leading-tight">Yara</p>
              <p className="text-[11px] text-text-muted truncate">Yarn-o-Cide AI · Crochet Expert</p>
            </div>
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
              <span className="text-[11px] text-success mr-2">Online</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
              className="p-1 rounded-lg hover:bg-white/10 transition-colors text-text-muted hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div
            ref={scrollContainerRef}
            onScroll={handleScroll}
            className="flex-1 overflow-y-auto px-3 py-3 space-y-3 bg-obsidian scroll-smooth"
            style={{ overscrollBehavior: 'contain' }}
          >
            {messages.map((msg) => (
              <MessageBubble key={msg.id} msg={msg} onFollowUp={handleFollowUp} />
            ))}
            {isLoading && <TypingIndicator />}
            <div ref={messagesEndRef} />
          </div>

          {/* Scroll-to-bottom button */}
          {showScrollBtn && (
            <button
              onClick={scrollToBottom}
              aria-label="Scroll to latest messages"
              className="absolute bottom-20 right-3 w-7 h-7 rounded-full bg-surface border border-border text-text-muted hover:text-white flex items-center justify-center shadow-md transition-colors"
            >
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
          )}

          {/* Input area */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 px-3 py-2.5 bg-obsidian-light border-t border-border shrink-0"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me anything..."
              maxLength={500}
              disabled={isLoading}
              className="flex-1 bg-surface border border-border rounded-xl px-3 py-2 text-sm text-white placeholder-text-muted outline-none focus:border-neon-pink/60 transition-colors disabled:opacity-50"
              aria-label="Type your message"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              aria-label="Send message"
              className="w-9 h-9 rounded-xl bg-neon-pink hover:bg-neon-pink-dark disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center justify-center shrink-0"
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 text-white animate-spin" />
              ) : (
                <Send className="w-4 h-4 text-white" />
              )}
            </button>
          </form>

          {/* Footer note */}
          <div className="px-3 py-1.5 bg-obsidian-light border-t border-border/50 shrink-0">
            <p className="text-center text-[10px] text-text-muted">
              Yara knows products, FAQ & crochet 🧶 Powered by Yarn-o-Cide
            </p>
          </div>
        </div>
      )}

      {/* ── Toggle Button ────────────────────────────────────────────────── */}
      <button
        onClick={() => setIsOpen((o) => !o)}
        aria-label={isOpen ? 'Close chat' : 'Open chat with Yara'}
        className={`fixed bottom-4 right-4 sm:right-6 z-[80] w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 ${
          isOpen
            ? 'bg-surface border border-border text-text-secondary hover:text-white'
            : 'bg-neon-pink hover:bg-neon-pink-dark text-white'
        }`}
        style={
          isOpen
            ? {}
            : {
                boxShadow: '0 0 20px rgba(255,0,127,0.35), 0 4px 16px rgba(0,0,0,0.4)',
              }
        }
      >
        {isOpen ? (
          <X className="w-5 h-5" />
        ) : (
          <MessageCircle className="w-6 h-6" />
        )}
        {/* Unread badge */}
        {!isOpen && hasUnread && (
          <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-gold border-2 border-obsidian text-[9px] text-obsidian font-bold flex items-center justify-center">
            1
          </span>
        )}
        {/* Pulse ring (when closed) */}
        {!isOpen && (
          <span className="absolute inset-0 rounded-full animate-ping bg-neon-pink/30 pointer-events-none" />
        )}
      </button>
    </>
  );
}
