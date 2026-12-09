import { useEffect, useRef, useState } from "react";
import { Check, Copy, Users } from "lucide-react";
import { ServerStatus } from "../../community";
import { cn } from "../../components/ui";
import { Instance } from "../../instances";

/** Live player count and latency badge with a click popover for online players & 1-click Copy IP. */
export default function ServerBadge({ inst, status }: { inst: Instance; status?: ServerStatus }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const online = Boolean(status?.online);
  const players = status?.playerSample ?? [];

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const copyIp = () => {
    navigator.clipboard?.writeText(inst.serverAddress).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        title="Click to view online players or copy server IP"
        className={cn(
          "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-bold backdrop-blur-md transition",
          online
            ? "border-pb-mint/30 bg-pb-mint/20 text-pb-mint hover:border-pb-mint/60 hover:bg-pb-mint/25"
            : "border-white/10 bg-black/60 text-pb-muted hover:border-white/25 hover:text-white",
        )}
      >
        <span className={cn("h-2 w-2 rounded-full", online ? "animate-pulse bg-pb-mint" : "bg-neutral-500")} />
        {online && status ? (
          <>
            {status.onlinePlayers} / {status.maxPlayers} online
            {status.latencyMs != null && (
              <span className="font-mono text-2xs opacity-75">· {status.latencyMs}ms</span>
            )}
          </>
        ) : (
          inst.serverAddress
        )}
      </button>

      {open && (
        <div
          role="dialog"
          aria-label={`${inst.name} server details`}
          className="pb-modal-in absolute right-0 top-full z-30 mt-2 w-64 overflow-hidden rounded-xl border border-white/15 bg-pb-surface/95 p-3 shadow-2xl backdrop-blur-xl"
        >
          <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
            <div className="min-w-0">
              <div className="text-2xs font-semibold uppercase tracking-wider text-pb-muted">
                Server Address
              </div>
              <div className="select-text truncate font-mono text-xs font-bold text-white">
                {inst.serverAddress}
              </div>
            </div>
            <button
              type="button"
              onClick={copyIp}
              className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2 py-1 text-2xs font-semibold text-white transition hover:border-pb-cyan/50 hover:text-pb-cyan"
            >
              {copied ? <Check size={12} className="text-pb-mint" /> : <Copy size={12} />}
              <span>{copied ? "Copied" : "Copy"}</span>
            </button>
          </div>

          <div className="mt-2.5">
            <div className="mb-1.5 flex items-center justify-between text-2xs text-pb-muted">
              <span className="inline-flex items-center gap-1 font-semibold uppercase tracking-wider">
                <Users size={11} /> Online Players
              </span>
              {online && status && (
                <span className="font-mono text-pb-mint">
                  {status.onlinePlayers}/{status.maxPlayers}
                </span>
              )}
            </div>

            {!online ? (
              <p className="text-xs text-pb-muted">Server is currently offline or unreachable.</p>
            ) : players.length === 0 ? (
              <p className="text-xs text-pb-muted">
                {status && status.onlinePlayers > 0
                  ? `${status.onlinePlayers} online (player list hidden).`
                  : "No players online right now."}
              </p>
            ) : (
              <ul className="max-h-40 space-y-1 overflow-y-auto pr-1">
                {players.map((p) => (
                  <li
                    key={p.id || p.name}
                    className="flex items-center gap-2 rounded-lg bg-white/5 px-2 py-1 text-xs text-white"
                  >
                    <img
                      src={`https://crafthead.net/avatar/${encodeURIComponent(p.name)}/20`}
                      alt=""
                      className="h-4 w-4 shrink-0 rounded-sm"
                    />
                    <span className="truncate font-medium">{p.name}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
