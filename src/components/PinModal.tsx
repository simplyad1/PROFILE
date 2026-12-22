import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Eye, EyeOff, LockKeyhole, X } from 'lucide-react';
import {
  getOwnerLockoutState,
  recordOwnerFailure,
  resetOwnerFailures,
  unlockOwnerSession,
  verifyOwnerPassword,
} from '@/lib/ownerAuth';

interface PinModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function PinModal({ open, onClose, onSuccess }: PinModalProps) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [remainingSeconds, setRemainingSeconds] = useState(0);

  useEffect(() => {
    if (open) {
      setPassword('');
      setShowPassword(false);
      setError(false);
      setShakeKey(0);
      setSubmitting(false);
      const { lockoutUntil } = getOwnerLockoutState();
      setRemainingSeconds(
        Math.max(0, Math.ceil((lockoutUntil - Date.now()) / 1000)),
      );
      return;
    }

    setPassword('');
    setShowPassword(false);
    setError(false);
    setSubmitting(false);
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const timer = window.setInterval(() => {
      const { lockoutUntil } = getOwnerLockoutState();
      const seconds = Math.max(
        0,
        Math.ceil((lockoutUntil - Date.now()) / 1000),
      );
      setRemainingSeconds(seconds);
    }, 250);

    return () => window.clearInterval(timer);
  }, [open]);

  const close = () => {
    setPassword('');
    setShowPassword(false);
    setError(false);
    setSubmitting(false);
    onClose();
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting || remainingSeconds > 0 || password.length === 0) return;

    setSubmitting(true);
    const valid = await verifyOwnerPassword(password);

    if (valid) {
      resetOwnerFailures();
      unlockOwnerSession();
      setPassword('');
      setSubmitting(false);
      onSuccess();
      return;
    }

    const failure = recordOwnerFailure();
    setPassword('');
    await new Promise<void>((resolve) => window.setTimeout(resolve, 600));
    setError(true);
    setShakeKey((value) => value + 1);
    setRemainingSeconds(
      Math.max(0, Math.ceil((failure.lockoutUntil - Date.now()) / 1000)),
    );
    setSubmitting(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 px-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={close}
        >
          <motion.div
            className="w-full max-w-sm rounded-2xl border border-white/10 bg-charcoal p-8"
            initial={{ scale: 0.92, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.92, y: 20, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-start justify-between">
              <div>
                <p className="flex items-center gap-2 font-mono text-xs text-acid">
                  <LockKeyhole size={13} className="text-amber-400" /> OWNER ACCESS
                </p>
                <h3 className="mt-2 font-display text-2xl text-white">
                  ENTER PASSWORD
                </h3>
              </div>
              <button
                onClick={close}
                className="rounded-full border border-white/10 p-2 text-white/60 transition-colors hover:border-acid hover:text-acid"
                aria-label="Close"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={submit}>
              <motion.div
                key={shakeKey}
                animate={shakeKey > 0 ? { x: [0, -5, 5, -4, 4, 0] } : { x: 0 }}
                transition={{ duration: 0.32 }}
              >
                <div className="relative">
                  <input
                    autoFocus
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="off"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setError(false);
                    }}
                    placeholder="••••••••"
                    disabled={remainingSeconds > 0 || submitting}
                    className={`w-full rounded-xl border bg-jet px-5 py-4 pr-14 text-left font-mono text-lg tracking-[0.2em] text-white outline-none transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                      error
                        ? 'border-red-500/70'
                        : 'border-white/10 focus:border-acid'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((value) => !value)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-white/40 transition-colors hover:text-white"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    disabled={remainingSeconds > 0 || submitting}
                  >
                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
                {error && (
                  <p className="mt-3 text-center font-mono text-xs text-red-400">
                    Incorrect password
                  </p>
                )}
                {remainingSeconds > 0 && (
                  <p className="mt-3 text-center font-mono text-xs text-amber-400">
                    TRY AGAIN IN {remainingSeconds}s
                  </p>
                )}
                <button
                  type="submit"
                  disabled={remainingSeconds > 0 || submitting}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-acid py-4 font-condensed text-sm font-semibold tracking-[0.2em] text-jet transition-transform hover:scale-[1.02] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Check size={16} /> UNLOCK
                </button>
              </motion.div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
