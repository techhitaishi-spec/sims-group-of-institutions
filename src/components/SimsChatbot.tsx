import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  MessageSquareText,
  RotateCcw,
  Send,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { SIMS_CONTACT } from "../data/simsData";
import type { ModalKind } from "./Navbar";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  isError?: boolean;
  actionButton?: {
    label: string;
    modal: ModalKind;
  };
}

interface SimsChatbotProps {
  onOpenModal: (kind: ModalKind, context?: string) => void;
}

const QUICK_ACTIONS: Array<{
  label: string;
  prompt: string;
  actionButton?: { label: string; modal: ModalKind };
}> = [
  {
    label: "Explore Programs",
    prompt: "What academic programs and institutions are offered at SIMS Group of Institutions?",
    actionButton: { label: "Open Program Directory", modal: "programs" },
  },
  {
    label: "Admissions Process",
    prompt: "Explain the 5-step admissions process for 2026–27 at SIMS Group of Institutions.",
    actionButton: { label: "Apply for Admissions", modal: "admissions" },
  },
  {
    label: "Eligibility & Fees",
    prompt: "What are the eligibility criteria and fee details for SIMS programs?",
    actionButton: { label: "Enquire for Fee Schedule", modal: "admissions" },
  },
  {
    label: "Scholarships",
    prompt: "Are merit scholarships available at SIMS Group of Institutions?",
  },
  {
    label: "Campus Tour",
    prompt: "Tell me about the SIMS Guntur campus facilities, labs, hostels, and hospital training.",
    actionButton: { label: "Launch Virtual Campus Tour", modal: "tour" },
  },
  {
    label: "Contact Us",
    prompt: "What is the official address, phone number, and email for SIMS Admissions Office?",
  },
];

/** Friendly 3D-shaded animated healthcare assistant character (SVG + Motion) */
function HealthcareAssistantCharacter({
  size = "large",
  isThinking = false,
}: {
  size?: "small" | "large";
  isThinking?: boolean;
}) {
  const dims = size === "small" ? "h-10 w-10" : "h-28 w-28";

  return (
    <motion.div
      animate={{ y: [0, -5, 0] }}
      transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      className={`relative select-none ${dims}`}
    >
      <svg
        viewBox="0 0 160 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full drop-shadow-[0_10px_18px_rgba(6,24,14,0.38)]"
      >
        <defs>
          <radialGradient id="headShell" cx="35%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="58%" stopColor="#EFE8D8" />
            <stop offset="100%" stopColor="#CBBFA6" />
          </radialGradient>
          <linearGradient id="coatGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FCF9F2" />
            <stop offset="100%" stopColor="#DDD3BE" />
          </linearGradient>
          <linearGradient id="goldTrim" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F0DC9E" />
            <stop offset="50%" stopColor="#D2AC58" />
            <stop offset="100%" stopColor="#9A7325" />
          </linearGradient>
          <linearGradient id="visorGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#14492C" />
            <stop offset="100%" stopColor="#071F12" />
          </linearGradient>
        </defs>

        {/* Soft ambient floor shadow */}
        <ellipse cx="80" cy="149" rx="34" ry="6" fill="#061A0E" fillOpacity="0.35" />

        {/* Waving Right Hand */}
        <motion.g
          style={{ transformOrigin: "118px 104px" }}
          animate={{ rotate: [0, -14, 8, -10, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, repeatDelay: 2.2 }}
        >
          <path
            d="M116 105 C128 97, 137 86, 138 75"
            stroke="url(#coatGrad)"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <circle cx="138" cy="73" r="8.5" fill="url(#headShell)" stroke="#D2AC58" strokeWidth="1.5" />
        </motion.g>

        {/* Left Arm */}
        <path
          d="M46 104 C35 112, 32 124, 38 133"
          stroke="url(#coatGrad)"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <circle cx="40" cy="133" r="7.5" fill="url(#headShell)" stroke="#D2AC58" strokeWidth="1.4" />

        {/* Doctor Coat Torso */}
        <path
          d="M44 98 C44 86, 56 80, 80 80 C104 80, 116 86, 116 98 L120 137 C120 143, 112 146, 80 146 C48 146, 40 143, 40 137 Z"
          fill="url(#coatGrad)"
          stroke="#D2AC58"
          strokeWidth="1.8"
        />

        {/* Forest Green Medical Scrub Inner Shirt */}
        <path d="M68 83 L80 112 L92 83 Z" fill="#0F3D24" />
        {/* Coat Lapels */}
        <path d="M66 84 L58 103 L75 112 L68 83 Z" fill="#FFFFFF" stroke="#D8CEB8" strokeWidth="1" />
        <path d="M94 84 L102 103 L85 112 L92 83 Z" fill="#FFFFFF" stroke="#D8CEB8" strokeWidth="1" />

        {/* Gold Medical Emblem Badge on Pocket */}
        <rect x="92" y="114" width="14" height="14" rx="4" fill="#0F3D24" stroke="url(#goldTrim)" strokeWidth="1.4" />
        <path d="M99 117.5 V124.5 M95.5 121 H102.5" stroke="#E8D29B" strokeWidth="2.2" strokeLinecap="round" />

        {/* Champagne Gold Stethoscope */}
        <path
          d="M60 87 C58 106, 65 118, 72 120 C79 122, 82 115, 82 108"
          stroke="url(#goldTrim)"
          strokeWidth="3.2"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="62" cy="123" r="5.5" fill="#0F3D24" stroke="url(#goldTrim)" strokeWidth="2.2" />

        {/* Neck */}
        <rect x="71" y="72" width="18" height="11" rx="5" fill="#0F3D24" />

        {/* 3D Ceramic Head */}
        <rect
          x="36"
          y="22"
          width="88"
          height="58"
          rx="27"
          fill="url(#headShell)"
          stroke="url(#goldTrim)"
          strokeWidth="2.2"
        />

        {/* Subtle Medical Headpiece Cap Accent */}
        <path
          d="M64 22 C66 13, 94 13, 96 22 Z"
          fill="#0F3D24"
          stroke="url(#goldTrim)"
          strokeWidth="1.8"
        />
        <path d="M80 15.5 V20.5 M77.5 18 H82.5" stroke="#E8D29B" strokeWidth="1.8" strokeLinecap="round" />

        {/* Ear Headphones */}
        <rect x="29" y="42" width="8" height="18" rx="4" fill="url(#goldTrim)" />
        <rect x="123" y="42" width="8" height="18" rx="4" fill="url(#goldTrim)" />

        {/* Deep Forest Visor Screen */}
        <rect
          x="46"
          y="33"
          width="68"
          height="36"
          rx="16"
          fill="url(#visorGrad)"
          stroke="#2E7D50"
          strokeWidth="1.2"
        />

        {/* Animated Blinking Eyes */}
        <motion.g
          animate={
            isThinking
              ? { scaleY: [1, 0.35, 1], opacity: [0.8, 1, 0.8] }
              : { scaleY: [1, 1, 0.1, 1, 1] }
          }
          transition={
            isThinking
              ? { duration: 0.9, repeat: Infinity }
              : { duration: 4.5, repeat: Infinity, times: [0, 0.88, 0.92, 0.96, 1] }
          }
          style={{ transformOrigin: "80px 48px" }}
        >
          <ellipse cx="66" cy="48" rx="5.2" ry="6.2" fill="#E8D29B" />
          <ellipse cx="94" cy="48" rx="5.2" ry="6.2" fill="#E8D29B" />
          <circle cx="67.5" cy="46" r="1.8" fill="#FFFFFF" />
          <circle cx="95.5" cy="46" r="1.8" fill="#FFFFFF" />
        </motion.g>

        {/* Warm Friendly Smile */}
        <path
          d="M72 58 Q80 64 88 58"
          stroke="#E8D29B"
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    </motion.div>
  );
}

export function SimsChatbot({ onOpenModal }: SimsChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hello! I am the SIMS Group of Institutions Assistant. How can I help you with programs, admissions, scholarships, or campus facilities today?",
    },
  ]);

  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, loading, isOpen]);

  const sendMessage = async (
    text: string,
    actionButton?: { label: string; modal: ModalKind }
  ) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: trimmed,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const historyPayload = nextMessages
        .filter((m) => !m.isError)
        .slice(-8)
        .map((m) => ({ role: m.role, content: m.content }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          history: historyPayload.slice(0, -1),
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.reply) {
        throw new Error(
          data.error ||
            `Unable to reach the assistant right now. Please contact ${SIMS_CONTACT.phone} or ${SIMS_CONTACT.email}.`
        );
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content: data.reply,
          actionButton,
        },
      ]);
    } catch (err: unknown) {
      const errorText =
        err instanceof Error
          ? err.message
          : `Service temporarily unavailable. Reach SIMS Admissions at ${SIMS_CONTACT.phone}.`;
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: "assistant",
          content: errorText,
          isError: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const resetChat = () => {
    setMessages([
      {
        id: "welcome-reset",
        role: "assistant",
        content:
          "Conversation cleared. Ask me anything about SIMS Group of Institutions programs, eligibility, scholarships, or our Guntur campus!",
      },
    ]);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {/* Expandable SIMS Assistant Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.94 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mb-3 flex h-[min(600px,calc(100vh-110px))] w-[min(380px,calc(100vw-32px))] flex-col overflow-hidden rounded-3xl border-2 border-[#D2AC58]/60 bg-[#FAF6EC] shadow-[0_24px_64px_rgba(8,36,21,0.38)]"
          >
            {/* Sculpted Deep Forest Green Header with 3D Animated Healthcare Character */}
            <div className="relative hero-forest-mesh px-5 pb-3 pt-4 text-[#FCF9F2]">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2.5">
                  <img
                    src={SIMS_CONTACT.emblem}
                    alt="SIMS Group of Institutions Emblem"
                    className="h-10 w-auto shrink-0 object-contain drop-shadow-[0_2px_6px_rgba(4,14,8,0.45)]"
                  />
                  <div>
                    <h3 className="font-editorial text-base font-bold leading-tight text-[#FCF9F2]">
                      SIMS Assistant
                    </h3>
                    <p className="text-[11px] text-[#E8D29B]/90">
                      Official Admissions &amp; Campus Guide
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Reset conversation"
                    title="Reset conversation"
                    onClick={resetChat}
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-[#082415]/55 text-[#EFE8D8] transition-colors hover:bg-[#D2AC58] hover:text-[#082415] cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Close SIMS Assistant"
                    onClick={() => setIsOpen(false)}
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-[#082415]/55 text-[#EFE8D8] transition-colors hover:bg-[#D2AC58] hover:text-[#082415] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* 3D Animated Character Stage */}
              <div className="mt-1 flex items-center justify-center">
                <HealthcareAssistantCharacter size="large" isThinking={loading} />
              </div>
            </div>

            {/* Scrollable Chat History & Quick Actions */}
            <div className="sims-scroll flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed whitespace-pre-line ${
                      msg.role === "user"
                        ? "rounded-br-sm bg-[#0F3D24] text-[#FCF9F2]"
                        : msg.isError
                          ? "rounded-bl-sm border border-[#B9913B]/50 bg-[#EFE8D8] text-[#45281A]"
                          : "rounded-bl-sm border border-[#D2AC58]/35 bg-white text-[#18291E] shadow-xs"
                    }`}
                  >
                    {msg.content}
                  </div>

                  {msg.actionButton && (
                    <button
                      type="button"
                      onClick={() => onOpenModal(msg.actionButton!.modal)}
                      className="mt-1.5 inline-flex items-center gap-1.5 rounded-full border border-[#D2AC58] bg-[#F6F1E5] px-3.5 py-1.5 text-[11.5px] font-semibold text-[#0F3D24] transition-colors hover:bg-[#0F3D24] hover:text-[#FCF9F2] cursor-pointer"
                    >
                      <span>{msg.actionButton.label}</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  )}
                </div>
              ))}

              {/* Typing Indicator */}
              {loading && (
                <div className="flex items-start">
                  <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-[#D2AC58]/35 bg-white px-4 py-3">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-[#0F3D24] [animation-delay:-0.2s]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-[#B9913B] [animation-delay:-0.1s]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-[#0F3D24]" />
                  </div>
                </div>
              )}

              {/* Quick Actions Menu (Matching Reference Stack) */}
              {messages.length <= 2 && !loading && (
                <div className="pt-1">
                  <p className="mb-2 text-[11px] font-semibold text-[#967227]">
                    Quick Topics
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {QUICK_ACTIONS.map((qa) => (
                      <button
                        key={qa.label}
                        type="button"
                        onClick={() => sendMessage(qa.prompt, qa.actionButton)}
                        className="rounded-xl border border-[#D2AC58]/60 bg-[#FCF9F2] px-3 py-2 text-center text-xs font-semibold text-[#0F3D24] transition-all hover:border-[#0F3D24] hover:bg-[#0F3D24] hover:text-[#FCF9F2] cursor-pointer"
                      >
                        {qa.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div ref={scrollEndRef} />
            </div>

            {/* Chat Composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="flex items-center gap-2 border-t border-[#D2AC58]/35 bg-[#FCF9F2] px-3 py-2.5"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about programs, admissions, campus..."
                disabled={loading}
                className="flex-1 rounded-full border border-[#D2AC58]/45 bg-[#F6F1E5] px-4 py-2 text-xs text-[#18291E] placeholder:text-[#45281A]/55 focus:border-[#0F3D24] focus:bg-white focus:outline-none disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send message"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0F3D24] text-[#E8D29B] transition-all hover:bg-[#165231] disabled:opacity-45 cursor-pointer"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Refined High-Visibility Circular Floating Assistant Launcher */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close SIMS Assistant" : "Open SIMS Assistant"}
        title="SIMS Admissions Assistant"
        className="group relative flex h-15 w-15 items-center justify-center rounded-full border-2 border-[#EDD699] bg-gradient-to-br from-[#144B2E] via-[#0E3922] to-[#082415] text-[#FCF9F2] shadow-[0_14px_34px_rgba(8,36,21,0.45),0_0_0_4px_rgba(250,248,243,0.9)] transition-all duration-200 hover:-translate-y-1 hover:border-[#F6E4B0] hover:shadow-[0_18px_40px_rgba(8,36,21,0.55),0_0_0_4px_rgba(237,214,153,0.45)] cursor-pointer"
      >
        {isOpen ? (
          <X className="h-6 w-6 text-[#F3E1AA]" />
        ) : (
          <MessageSquareText className="h-6.5 w-6.5 text-[#FCF9F2] transition-transform duration-200 group-hover:scale-110" />
        )}
        {!isOpen && (
          <span
            aria-hidden="true"
            className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#FAF8F3] bg-[#D6B15C]"
          />
        )}
      </button>
    </div>
  );
}
