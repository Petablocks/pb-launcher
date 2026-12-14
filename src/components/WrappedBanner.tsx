import { useState } from "react";
import { Sparkles, X } from "lucide-react";

/**
 * Seasonal banner in pb-launcher linking to PETABLOCKS Wrapped
 * during the annual review window (Dec 14 – Jan 15).
 */
export default function WrappedBanner() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) {
    return null;
  }

  const now = new Date();
  const month = now.getMonth();
  const day = now.getDate();

  const inWindow = (month === 11 && day >= 14) || (month === 0 && day <= 15);
  if (!inWindow) {
    return null;
  }

  const wrappedYear = month === 0 ? now.getFullYear() - 1 : now.getFullYear();

  return (
    <div className="bg-gradient-to-r from-emerald-500/20 via-sky-500/20 to-violet-500/20 border-b border-emerald-400/25 px-4 py-2 flex items-center justify-between gap-3 text-xs text-white">
      <div className="flex items-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
        <span>
          <strong className="font-semibold text-emerald-300">PETABLOCKS {wrappedYear} Wrapped</strong> is live! View your Year in Blocks.
        </span>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        <a
          href={`https://petablocks.com/wrapped/${wrappedYear}`}
          target="_blank"
          rel="noreferrer"
          className="px-2.5 py-1 rounded-md bg-emerald-500 hover:bg-emerald-400 text-black font-semibold transition"
        >
          Open Wrapped
        </a>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss Wrapped banner"
          className="p-0.5 text-white/60 hover:text-white transition"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
