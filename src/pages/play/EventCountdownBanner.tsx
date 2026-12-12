import { useEffect, useRef, useState } from "react";
import { CalendarClock, KeyRound, Lock, Radio, Sparkles } from "lucide-react";
import { Badge, cn } from "../../components/ui";
import { Instance } from "../../instances";
import { useLauncher } from "../../state/LauncherProvider";

const LEAD_WINDOW_MS = 30 * 60 * 1000;

function formatCountdown(targetMs: number, nowMs: number): string {
  const diffSec = Math.max(0, Math.floor((targetMs - nowMs) / 1000));
  const days = Math.floor(diffSec / 86400);
  const hours = Math.floor((diffSec % 86400) / 3600);
  const mins = Math.floor((diffSec % 3600) / 60);
  const secs = diffSec % 60;

  const pad = (n: number) => String(n).padStart(2, "0");
  if (days > 0) {
    return `${days}d ${pad(hours)}h ${pad(mins)}m ${pad(secs)}s`;
  }
  if (hours > 0) {
    return `${pad(hours)}h ${pad(mins)}m ${pad(secs)}s`;
  }
  return `${pad(mins)}m ${pad(secs)}s`;
}

function formatShowDate(epochMs: number): string {
  try {
    return new Intl.DateTimeFormat(undefined, {
      weekday: "short",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(epochMs));
  } catch {
    return new Date(epochMs).toLocaleString();
  }
}

export default function EventCountdownBanner({ inst }: { inst: Instance }) {
  const { liveEventStatus, discordStatus, refreshLiveEvent, refreshDiscord } = useLauncher();
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const lastThresholdRefreshRef = useRef<number>(0);

  const event = discordStatus?.liveEvent ?? liveEventStatus;
  const isStaff = Boolean(
    discordStatus?.linked && discordStatus.inGuild && discordStatus.eventStaffEligible,
  );

  useEffect(() => {
    if (inst.accessPolicy !== "event_window") return;
    const id = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(id);
  }, [inst.accessPolicy]);

  // Automatically re-poll pb-auth once when a doors-open / show-start / post-show boundary crosses
  useEffect(() => {
    if (inst.accessPolicy !== "event_window" || !event) return;
    const doorsOpenAt = event.startsAt ? event.startsAt - LEAD_WINDOW_MS : null;
    const boundaries = [doorsOpenAt, event.startsAt ?? null, event.closesAt ?? null].filter(
      (t): t is number => typeof t === "number" && t > 0,
    );
    for (const b of boundaries) {
      if (nowMs >= b && nowMs - b < 4000 && nowMs - lastThresholdRefreshRef.current > 5000) {
        lastThresholdRefreshRef.current = nowMs;
        refreshLiveEvent();
        refreshDiscord();
        break;
      }
    }
  }, [inst.accessPolicy, event, nowMs, refreshLiveEvent, refreshDiscord]);

  if (inst.accessPolicy !== "event_window") return null;

  const state = event?.windowState ?? "locked";
  const title = event?.title?.trim() || "PETABYTE Live DJ Set";
  const startsAt = event?.startsAt ?? null;
  const closesAt = event?.closesAt ?? null;
  const doorsOpenAt = startsAt ? startsAt - LEAD_WINDOW_MS : null;

  const staffPill = isStaff ? (
    <Badge tone="mint" className="backdrop-blur-md">
      <KeyRound size={11} /> Backstage Access
    </Badge>
  ) : null;

  if (state === "live") {
    return (
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-pb-mint/40 bg-black/65 px-3.5 py-2.5 backdrop-blur-md">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="relative flex h-2.5 w-2.5 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pb-mint opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-pb-mint" />
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-2xs font-extrabold uppercase tracking-wider text-pb-mint">
                Live On Stage
              </span>
              <span className="truncate text-xs font-bold text-white">{title}</span>
            </div>
            <p className="truncate text-2xs text-white/75">
              Public doors are open on mc.petabyte.live — jump into the crowd!
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">{staffPill}</div>
      </div>
    );
  }

  if (state === "starting_soon") {
    const countdown = startsAt && startsAt > nowMs ? formatCountdown(startsAt, nowMs) : "Moments away";
    return (
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-pb-cyan/45 bg-black/65 px-3.5 py-2.5 backdrop-blur-md">
        <div className="flex min-w-0 items-center gap-2.5">
          <Radio size={16} className="shrink-0 text-pb-cyan" />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-2xs font-extrabold uppercase tracking-wider text-pb-cyan">
                Doors Open · Starting Soon
              </span>
              <span className="truncate text-xs font-bold text-white">{title}</span>
            </div>
            <p className="truncate text-2xs text-white/75">
              Pre-show lobby is unlocked for everyone! Grab a spot near the stage.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {staffPill}
          <div className="rounded-lg border border-pb-cyan/35 bg-pb-cyan/15 px-2.5 py-1 text-right">
            <div className="text-[10px] font-bold uppercase tracking-wider text-pb-cyan">
              Set Starts In
            </div>
            <div className="font-mono text-xs font-extrabold text-white">{countdown}</div>
          </div>
        </div>
      </div>
    );
  }

  if (state === "post_show") {
    const closingIn = closesAt && closesAt > nowMs ? formatCountdown(closesAt, nowMs) : "Closing…";
    return (
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-400/40 bg-black/65 px-3.5 py-2.5 backdrop-blur-md">
        <div className="flex min-w-0 items-center gap-2.5">
          <Sparkles size={16} className="shrink-0 text-amber-300" />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-2xs font-extrabold uppercase tracking-wider text-amber-300">
                Afterparty · Show Ended
              </span>
              <span className="truncate text-xs font-bold text-white">{title}</span>
            </div>
            <p className="truncate text-2xs text-white/75">
              Thanks for tuning in! Public venue doors stay open for 15 minutes after the finale.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {staffPill}
          <div className="rounded-lg border border-amber-400/35 bg-amber-400/15 px-2.5 py-1 text-right">
            <div className="text-[10px] font-bold uppercase tracking-wider text-amber-200">
              Doors Close In
            </div>
            <div className="font-mono text-xs font-extrabold text-white">{closingIn}</div>
          </div>
        </div>
      </div>
    );
  }

  if (startsAt && startsAt > nowMs) {
    const targetMs = doorsOpenAt && doorsOpenAt > nowMs ? doorsOpenAt : startsAt;
    const countdownLabel = doorsOpenAt && doorsOpenAt > nowMs ? "Doors Unlock In" : "Show Starts In";
    return (
      <div
        className={cn(
          "flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-black/65 px-3.5 py-2.5 backdrop-blur-md",
          isStaff ? "border-pb-mint/35" : "border-pb-cyan/30",
        )}
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <CalendarClock size={16} className="shrink-0 text-pb-cyan" />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-2xs font-extrabold uppercase tracking-wider text-pb-cyan">
                Next Scheduled Show
              </span>
              <span className="truncate text-xs font-bold text-white">{title}</span>
            </div>
            <p className="truncate text-2xs text-white/75">
              Showtime: <span className="font-semibold text-white">{formatShowDate(startsAt)}</span> ·
              Public doors unlock 30m early
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {staffPill}
          <div className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-right">
            <div className="text-[10px] font-bold uppercase tracking-wider text-pb-muted">
              {countdownLabel}
            </div>
            <div className="font-mono text-xs font-extrabold text-pb-cyan">
              {formatCountdown(targetMs, nowMs)}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/15 bg-black/60 px-3.5 py-2.5 backdrop-blur-md">
      <div className="flex min-w-0 items-center gap-2.5">
        <Lock size={15} className="shrink-0 text-pb-muted" />
        <div className="min-w-0">
          <div className="text-xs font-bold text-white">Venue Closed · Next Show TBA</div>
          <p className="truncate text-2xs text-white/70">
            Public access unlocks automatically 30m before scheduled Discord shows (Event Staff &amp;
            Founders have 24/7 backstage access).
          </p>
        </div>
      </div>
      {staffPill}
    </div>
  );
}
