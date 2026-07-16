import { useEffect, useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight, Check } from "lucide-react";

import { Countdown } from "./Countdown";

const STORAGE_KEY = "want_waitlist_email";
const DISMISSED_KEY = "want_waitlist_dismissed";

type Props = {
  open: boolean;
  onClose: () => void;
};

export function WaitlistModal({ open, onClose }: Props) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      if (!existing.includes(email)) existing.push(email);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
      localStorage.setItem(DISMISSED_KEY, "1");
    } catch {
      // ignore
    }
    setSubmitted(true);
  };

  const handleClose = () => {
    try {
      localStorage.setItem(DISMISSED_KEY, "1");
    } catch {
      // ignore
    }
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby="waitlist-title"
        >
          <button
            type="button"
            aria-label="Close waitlist"
            onClick={handleClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-xl bg-[color:var(--ink)] text-white p-8 md:p-12 shadow-2xl"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close"
              className="absolute right-4 top-4 md:right-6 md:top-6 p-2 text-white/60 hover:text-white transition-colors"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>

            <div className="text-eyebrow flex items-center gap-3 text-white/50 mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--accent)] animate-pulse" />
              First Drop · 2026
            </div>

            {!submitted ? (
              <>
                <h2
                  id="waitlist-title"
                  className="font-display text-4xl md:text-5xl font-bold leading-[0.9] tracking-tight"
                >
                  Be first.<br />
                  <span className="italic font-normal text-white/70">Or be late.</span>
                </h2>
                <p className="mt-5 text-white/60 text-sm md:text-base leading-relaxed max-w-sm">
                  Limited quantities on Drop 01. Waitlist members get 24h early access.
                </p>

                <div className="mt-8">
                  <Countdown variant="dark" />
                </div>

                <form onSubmit={handleSubmit} className="mt-8 flex items-stretch border border-white/20 focus-within:border-white transition-colors">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@areanotthem.com"
                    aria-label="Email address"
                    className="flex-1 bg-transparent px-5 py-4 text-sm md:text-base placeholder:text-white/40 text-white outline-none"
                  />
                  <button
                    type="submit"
                    className="group inline-flex items-center gap-2 bg-[color:var(--accent)] px-6 py-4 text-white text-eyebrow transition-colors hover:bg-[color:var(--accent-hover)]"
                  >
                    Join
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.5} />
                  </button>
                </form>

                <p className="mt-4 text-eyebrow text-white/40">No spam. Just the drop.</p>
              </>
            ) : (
              <div className="py-6">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-[color:var(--accent)] text-[color:var(--accent)]">
                  <Check className="h-6 w-6" strokeWidth={1.5} />
                </div>
                <h2 className="mt-6 font-display text-4xl md:text-5xl font-bold leading-[0.9] tracking-tight">
                  You're in.
                </h2>
                <p className="mt-5 text-white/60 text-sm md:text-base leading-relaxed max-w-sm">
                  We'll email <span className="text-white">{email}</span> the moment Drop 01 lands.
                </p>
                <button
                  type="button"
                  onClick={handleClose}
                  className="mt-8 inline-flex items-center gap-2 border border-white/30 px-6 py-3 text-eyebrow hover:border-white transition-colors"
                >
                  Close
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function useWaitlistAutoOpen(delayMs = 8000) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(DISMISSED_KEY)) return;
    } catch {
      // ignore
    }
    const id = setTimeout(() => setOpen(true), delayMs);
    return () => clearTimeout(id);
  }, [delayMs]);

  return { open, setOpen };
}
