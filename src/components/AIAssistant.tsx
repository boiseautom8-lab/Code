"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

type Message = { role: "user" | "assistant"; content: string };

/**
 * « Conseiller boutique » — assistant IA discret (bouton flottant),
 * branché sur /api/chat (API Anthropic). Désactivable via
 * ENABLE_AI_ASSISTANT dans CONFIG.ts.
 */
export default function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages, loading, open]);

  async function send() {
    const text = input.trim();
    if (!text || loading) return;
    const next: Message[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.slice(-12) }),
      });
      const data = await res.json();
      setMessages((cur) => [
        ...cur,
        {
          role: "assistant",
          content:
            res.ok && data.reply
              ? data.reply
              : "Je suis momentanément indisponible — appelez-nous directement en boutique, nous serons ravis de vous conseiller.",
        },
      ]);
    } catch {
      setMessages((cur) => [
        ...cur,
        {
          role: "assistant",
          content:
            "Je suis momentanément indisponible — appelez-nous directement en boutique.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* Bouton flottant */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Fermer le conseiller" : "Ouvrir le conseiller boutique"}
        className={`fixed bottom-5 right-5 z-[60] flex items-center gap-2 rounded-full px-5 py-3.5 text-sm font-medium shadow-lg backdrop-blur transition-all duration-300 ${
          open
            ? "bg-ink text-porcelain"
            : "bg-grenat text-porcelain hover:bg-grenat-deep"
        }`}
      >
        <span
          className={`block h-2 w-2 rounded-full ${open ? "bg-laiton" : "bg-porcelain/80"} ${loading ? "animate-pulse" : ""}`}
        />
        {open ? "Fermer" : "Conseiller boutique"}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-20 right-4 z-[60] flex max-h-[70svh] w-[min(92vw,380px)] flex-col overflow-hidden rounded-3xl border border-ink/10 bg-porcelain shadow-2xl shadow-ink/20"
            role="dialog"
            aria-label="Conseiller boutique"
          >
            <div className="border-b border-ink/10 bg-ink px-5 py-4 text-porcelain">
              <p className="font-display text-lg">Conseiller boutique</p>
              <p className="text-xs text-porcelain/60">
                Posez-nous vos questions sur la collection
              </p>
            </div>

            <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4" data-lenis-prevent>
              {messages.length === 0 && (
                <div className="rounded-2xl rounded-tl-md bg-sable px-4 py-3 text-sm leading-relaxed text-ink/80">
                  Bonjour ! Je connais chaque pièce de l&apos;atelier. Cherchez-vous
                  un sac, un cadeau, un cuir en particulier ?
                </div>
              )}
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    m.role === "user"
                      ? "ml-auto rounded-tr-md bg-grenat text-porcelain"
                      : "rounded-tl-md bg-sable text-ink/80"
                  }`}
                >
                  {m.content}
                </div>
              ))}
              {loading && (
                <div className="flex w-14 items-center justify-center gap-1 rounded-2xl rounded-tl-md bg-sable px-4 py-3.5">
                  {[0, 1, 2].map((d) => (
                    <span
                      key={d}
                      className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink/40"
                      style={{ animationDelay: `${d * 0.12}s` }}
                    />
                  ))}
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send();
              }}
              className="flex items-center gap-2 border-t border-ink/10 p-3"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Votre question…"
                aria-label="Votre question"
                className="min-w-0 flex-1 rounded-full border border-ink/15 bg-white/60 px-4 py-2.5 text-sm outline-none transition-colors focus:border-grenat"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="rounded-full bg-ink px-4 py-2.5 text-sm text-porcelain transition-colors hover:bg-grenat disabled:opacity-40"
              >
                Envoyer
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
