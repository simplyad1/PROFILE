import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { OWNER_PIN } from '@/lib/links';

interface PinModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
  title?: string;
}

export default function PinModal({
  open,
  onClose,
  onSuccess,
  title = 'OWNER ACCESS',
}: PinModalProps) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);

  useEffect(() => {
    if (open) {
      setPin('');
      setError(false);
    }
  }, [open]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (pin === OWNER_PIN) {
      onSuccess();
    } else {
      setError(true);
      setPin('');
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 px-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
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
                <p className="font-mono text-xs text-acid">🔒 {title}</p>
                <h3 className="mt-2 font-display text-2xl text-white">
                  ENTER PIN
                </h3>
              </div>
              <button
                onClick={onClose}
                className="rounded-full border border-white/10 p-2 text-white/60 transition-colors hover:border-acid hover:text-acid"
                aria-label="Close"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={submit}>
              <input
                autoFocus
                type="password"
                inputMode="numeric"
                value={pin}
                onChange={(e) => {
                  setPin(e.target.value);
                  setError(false);
                }}
                placeholder="••••"
                className={`w-full rounded-xl border bg-jet px-5 py-4 text-center font-mono text-2xl tracking-[0.5em] text-white outline-none transition-colors ${
                  error
                    ? 'border-red-500/70'
                    : 'border-white/10 focus:border-acid'
                }`}
              />
              {error && (
                <p className="mt-3 text-center font-mono text-xs text-red-400">
                  WRONG PIN — TRY AGAIN
                </p>
              )}
              <button
                type="submit"
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-acid py-4 font-condensed text-sm font-semibold tracking-[0.2em] text-jet transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <Check size={16} /> UNLOCK
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
