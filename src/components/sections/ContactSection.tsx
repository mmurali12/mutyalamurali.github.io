"use client";

import React, { useState } from "react";
import { Check, Copy, Download, Mail } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [opening, setOpening] = useState(false);

  const copyText = async (text: string, onCopied: () => void) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopyFailed(false);
      onCopied();
    } catch {
      setCopyFailed(true);
    }
  };

  const handleCopyEmail = () =>
    copyText(portfolioData.contact.email, () => {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    });

  const handleCopyDraft = () => {
    const draft = `To: ${portfolioData.contact.email}\nFrom: ${formState.name} (${formState.email})\n\n${formState.message}`;
    return copyText(draft, () => {
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2500);
    });
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setOpening(true);
    setTimeout(() => setOpening(false), 3000);
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formState.name}`);
    const body = encodeURIComponent(
      `${formState.message}\n\nReply to: ${formState.email}`
    );
    window.location.href = `mailto:${portfolioData.contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="relative py-20 lg:py-28 px-6 sm:px-12 lg:px-20 bg-panel">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-6 space-y-6">
          <div className="flex items-center space-x-4">
            <span className="text-[11px] font-medium tracking-[0.35em] uppercase text-gold">
              08 / LET&apos;S CONNECT
            </span>
            <div className="w-20 h-[1px] bg-gradient-to-r from-gold/80 via-edge/40 to-transparent" />
          </div>

          <h2 className="font-display text-4xl sm:text-6xl uppercase tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-champagne to-bronze">
            Let&apos;s build something secure.
          </h2>

          <p className="text-sm sm:text-base font-light text-soft leading-relaxed">
            Open to Senior DevSecOps, Cloud Security, and AI-assisted security
            engineering conversations.
          </p>
          <p className="text-xs font-mono-tech tracking-wider text-muted">
            {portfolioData.contact.location} · {portfolioData.contact.phone}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={`mailto:${portfolioData.contact.email}`}
              className="inline-flex items-center gap-2 px-5 py-3 border border-emerald bg-emerald text-canvas hover:bg-emerald-bright hover:shadow-[0_0_24px_rgba(16,185,129,0.4)] text-xs font-semibold tracking-wider uppercase transition-all"
            >
              <Mail className="w-4 h-4" />
              {portfolioData.contact.email}
            </a>

            <button
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 px-4 py-3 border border-gold/45 hover:border-emerald hover:shadow-[0_0_16px_rgba(16,185,129,0.22)] text-xs font-mono-tech uppercase text-cream transition-all cursor-pointer"
            >
              {copiedEmail ? (
                <span className="inline-flex items-center gap-2 text-success">
                  <Check className="w-3.5 h-3.5" />
                  Copied
                </span>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copy Email
                </>
              )}
            </button>

            <a
              href={portfolioData.contact.resume}
              download="Mutyala-Murali-Resume.pdf"
              className="inline-flex items-center gap-2 px-4 py-3 border border-edge/50 hover:border-gold text-xs font-mono-tech uppercase text-champagne transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-gold" />
              Resume PDF
            </a>
          </div>
          {copyFailed && (
            <p role="alert" className="text-xs font-mono-tech text-danger">
              Couldn&apos;t access the clipboard. Please copy it manually: {portfolioData.contact.email}
            </p>
          )}
        </div>

        <form onSubmit={handleContactSubmit} className="gold-card lg:col-span-6 p-6 sm:p-8 space-y-4">
          <div>
            <label htmlFor="contact-name" className="block font-mono-tech text-[11px] uppercase tracking-[0.22em] text-muted mb-1.5">
              Name
            </label>
            <input
              required
              id="contact-name"
              name="name"
              autoComplete="name"
              type="text"
              value={formState.name}
              onChange={(e) => setFormState({ ...formState, name: e.target.value })}
              placeholder="Your name"
              className="w-full bg-surface border border-edge/40 px-4 py-2.5 text-sm text-ivory placeholder:text-bronze focus:outline-none focus:border-gold"
            />
          </div>
          <div>
            <label htmlFor="contact-email" className="block font-mono-tech text-[11px] uppercase tracking-[0.22em] text-muted mb-1.5">
              Email
            </label>
            <input
              required
              id="contact-email"
              name="email"
              autoComplete="email"
              type="email"
              value={formState.email}
              onChange={(e) => setFormState({ ...formState, email: e.target.value })}
              placeholder="you@company.com"
              className="w-full bg-surface border border-edge/40 px-4 py-2.5 text-sm text-ivory placeholder:text-bronze focus:outline-none focus:border-gold"
            />
          </div>
          <div>
            <label htmlFor="contact-message" className="block font-mono-tech text-[11px] uppercase tracking-[0.22em] text-muted mb-1.5">
              Message
            </label>
            <textarea
              required
              id="contact-message"
              name="message"
              rows={4}
              value={formState.message}
              onChange={(e) => setFormState({ ...formState, message: e.target.value })}
              placeholder="Tell me about your team or security challenge..."
              className="w-full bg-surface border border-edge/40 px-4 py-2.5 text-sm text-ivory placeholder:text-bronze focus:outline-none focus:border-gold"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 border border-emerald bg-emerald text-canvas hover:bg-emerald-bright hover:shadow-[0_0_24px_rgba(16,185,129,0.4)] text-[11px] font-semibold uppercase tracking-[0.26em] transition-all cursor-pointer"
          >
            {opening ? "Opening Email Client..." : "Send Message ↗"}
          </button>

          {formSubmitted && (
            <div className="p-3.5 border border-gold/40 bg-raised flex flex-wrap items-center justify-between gap-3 text-xs text-cream">
              <span>No desktop mail app? Copy your inquiry and paste it into webmail.</span>
              <button
                type="button"
                onClick={handleCopyDraft}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-gold/50 text-[11px] font-mono-tech uppercase text-champagne hover:bg-gold/15 cursor-pointer"
              >
                {copiedDraft ? (
                  <span className="inline-flex items-center gap-1.5 text-success">
                    <Check className="w-3 h-3" />
                    Draft Copied
                  </span>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    Copy Draft
                  </>
                )}
              </button>
            </div>
          )}
        </form>
      </div>

      <footer className="max-w-7xl mx-auto mt-20 pt-8 border-t border-edge/25 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono-tech uppercase tracking-[0.2em] text-muted">
        <div>
          © {new Date().getFullYear()} {portfolioData.brand.name}. All rights reserved.
        </div>
        <div className="flex items-center gap-6">
          <a
            href={portfolioData.contact.linkedin}
            target="_blank"
            rel="noreferrer"
            className="hover:text-gold transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${portfolioData.contact.email}`}
            className="hover:text-gold transition-colors"
          >
            Email
          </a>
        </div>
      </footer>
    </section>
  );
}
