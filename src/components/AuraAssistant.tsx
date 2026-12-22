"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { RotateCcw, Send, Sparkles, X } from "lucide-react";
import { WELCOME, getReply } from "@/lib/aura";
import type { AuraLink, AuraReply } from "@/lib/aura";

interface AuraAssistantProps {
  open: boolean;
  onClose: () => void;
}

interface Message extends AuraReply {
  id: number;
  role: "assistant" | "user";
}

const REPLY_DELAY_MS = 450;
const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

const welcomeMessage = (): Message => ({ id: 0, role: "assistant", ...WELCOME });

const chipClass =
  "text-left text-xs px-3 py-1.5 border border-edge/35 bg-card hover:border-gold text-fog hover:text-ivory transition-colors cursor-pointer";

export function AuraAssistant({ open, onClose }: AuraAssistantProps) {
  const [messages, setMessages] = useState<Message[]>(() => [welcomeMessage()]);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);

  const nextId = useRef(1);
  const replyTimer = useRef<number | undefined>(undefined);
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  const titleId = useId();

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => () => window.clearTimeout(replyTimer.current), []);

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    inputRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onCloseRef.current();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (!dialogRef.current.contains(active)) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [open]);

  useEffect(() => {
    if (open) endRef.current?.scrollIntoView({ block: "end" });
  }, [open, messages, pending]);

  if (!open) return null;

  const send = (raw: string) => {
    const text = raw.trim();
    if (!text || pending) return;

    setMessages((prev) => [...prev, { id: nextId.current++, role: "user", text }]);
    setInput("");
    setPending(true);
    replyTimer.current = window.setTimeout(() => {
      setMessages((prev) => [...prev, { id: nextId.current++, role: "assistant", ...getReply(text) }]);
      setPending(false);
    }, REPLY_DELAY_MS);
  };

  const reset = () => {
    window.clearTimeout(replyTimer.current);
    nextId.current = 1;
    setPending(false);
    setInput("");
    setMessages([welcomeMessage()]);
    inputRef.current?.focus();
  };

  const handleLink = (event: MouseEvent<HTMLAnchorElement>, link: AuraLink) => {
    if (!link.href.startsWith("#")) return;
    event.preventDefault();
    onClose();
    requestAnimationFrame(() => document.getElementById(link.href.slice(1))?.scrollIntoView());
  };

  const last = messages[messages.length - 1];
  const followUps = !pending && last.role === "assistant" ? last.followUps : undefined;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="w-full max-w-md bg-surface border-l border-edge/40 h-full flex flex-col shadow-2xl"
      >
        <div className="p-5 border-b border-edge/25 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 border border-gold/50 bg-gold/10 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-gold" />
            </span>
            <div>
              <h2 id={titleId} className="text-sm font-semibold tracking-wider text-ivory">
                AURA
              </h2>
              <div className="text-[11px] font-mono-tech tracking-[0.18em] text-muted">
                PORTFOLIO &amp; ARCHITECTURE GUIDE
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={reset}
              disabled={messages.length === 1 && !pending}
              className="p-2 hover:bg-raised text-muted hover:text-ivory transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-default"
              aria-label="Start a new conversation"
              title="New conversation"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 hover:bg-raised text-muted hover:text-ivory transition-colors cursor-pointer"
              aria-label="Close AURA"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          role="log"
          aria-live="polite"
          aria-label="Conversation with AURA"
          tabIndex={0}
          className="flex-1 overflow-y-auto p-5 space-y-4 focus-visible:outline-none"
        >
          {messages.map((message) => (
            <div key={message.id} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[88%] px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                  message.role === "user"
                    ? "bg-emerald text-canvas font-medium"
                    : "bg-card border border-edge/30 text-cream"
                }`}
              >
                {message.text}
                {message.links && message.links.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2 whitespace-normal">
                    {message.links.map((link) => {
                      const external = /^https?:/.test(link.href);
                      return (
                        <a
                          key={link.href}
                          href={link.href}
                          download={link.download}
                          target={external ? "_blank" : undefined}
                          rel={external ? "noopener noreferrer" : undefined}
                          onClick={(event) => handleLink(event, link)}
                          className="inline-flex items-center px-2.5 py-1 border border-gold/40 bg-gold/10 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-champagne hover:border-emerald hover:text-emerald-bright transition-colors"
                        >
                          {link.label}
                        </a>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          ))}

          {pending && (
            <div className="flex justify-start">
              <div className="px-4 py-3 bg-card border border-edge/30 flex items-center gap-1.5" aria-hidden="true">
                <span className="w-1.5 h-1.5 rounded-full bg-muted motion-safe:animate-pulse" />
                <span className="w-1.5 h-1.5 rounded-full bg-muted motion-safe:animate-pulse [animation-delay:150ms]" />
                <span className="w-1.5 h-1.5 rounded-full bg-muted motion-safe:animate-pulse [animation-delay:300ms]" />
              </div>
              <span className="sr-only">AURA is typing</span>
            </div>
          )}

          {followUps && followUps.length > 0 && (
            <div className="pt-1 flex flex-wrap gap-2">
              {followUps.map((question) => (
                <button key={question} type="button" onClick={() => send(question)} className={chipClass}>
                  {question}
                </button>
              ))}
            </div>
          )}
          <div ref={endRef} />
        </div>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            send(input);
          }}
          className="p-4 border-t border-edge/25"
        >
          <div className="flex items-center gap-2">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              maxLength={300}
              autoComplete="off"
              aria-label="Ask AURA a question"
              placeholder="Ask about experience, projects, tools..."
              className="flex-1 bg-card border border-edge/35 px-4 py-2.5 text-sm text-ivory placeholder:text-bronze focus:outline-none focus:border-gold"
            />
            <button
              type="submit"
              disabled={pending || !input.trim()}
              className="p-2.5 bg-emerald text-canvas hover:bg-emerald-bright hover:shadow-[0_0_16px_rgba(16,185,129,0.4)] transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:shadow-none"
              aria-label="Send"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
          <p className="mt-2 text-[11px] text-muted">
            AURA answers only from this portfolio&apos;s content. For anything else, email Murali directly.
          </p>
        </form>
      </div>
    </div>
  );
}
