import { useEffect, useState } from "react";
import { AlertTriangle, Calendar, ExternalLink } from "lucide-react";
import { getMaintenanceStatus, MaintenanceResponse } from "../community";
import { openExternal } from "../lib/open";
import { Button } from "./ui";

const POLL_INTERVAL_MS = 60_000;
const STATUS_URL = "https://petablocks.com/status";

export default function MaintenanceBanner() {
  const [data, setData] = useState<MaintenanceResponse | null>(null);

  useEffect(() => {
    let cancelled = false;
    const poll = () => {
      getMaintenanceStatus()
        .then((res) => {
          if (!cancelled) setData(res);
        })
        .catch(() => {});
    };
    poll();
    const timer = setInterval(poll, POLL_INTERVAL_MS);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, []);

  if (!data || (!data.hasActive && !data.hasScheduled)) return null;

  const active = data.windows.find((w) => w.status === "in_progress");
  const scheduled = !active ? data.windows.find((w) => w.status === "scheduled") : null;

  if (active) {
    const scope = active.serverNames || active.serverIds.join(", ");
    return (
      <div
        role="status"
        className="flex items-center justify-between gap-3 border-b border-amber-500/40 bg-amber-500/15 px-4 py-2 text-xs"
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <AlertTriangle size={15} className="shrink-0 text-amber-300" />
          <div className="min-w-0 truncate">
            <span className="font-bold text-amber-200">Maintenance in progress</span>
            {scope && <span className="text-amber-200/80"> ({scope})</span>}
            <span className="text-white"> — {active.title}</span>
            {active.estimatedDurationMin > 0 && (
              <span className="text-amber-200/80"> • Est. ~{active.estimatedDurationMin}m</span>
            )}
          </div>
        </div>
        <Button
          size="sm"
          variant="secondary"
          onClick={() => openExternal(STATUS_URL)}
          icon={<ExternalLink size={12} />}
        >
          Live status
        </Button>
      </div>
    );
  }

  if (scheduled) {
    const scope = scheduled.serverNames || scheduled.serverIds.join(", ");
    const when = scheduled.startTime ? new Date(scheduled.startTime).toLocaleString() : "";
    return (
      <div
        role="status"
        className="flex items-center justify-between gap-3 border-b border-pb-cyan/30 bg-pb-cyan/10 px-4 py-2 text-xs"
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <Calendar size={14} className="shrink-0 text-pb-cyan" />
          <div className="min-w-0 truncate">
            <span className="font-bold text-pb-cyan">Scheduled maintenance</span>
            {scope && <span className="text-pb-muted"> ({scope})</span>}
            <span className="text-white"> — {scheduled.title}</span>
            {when && <span className="text-pb-muted"> • {when}</span>}
          </div>
        </div>
        <Button
          size="sm"
          variant="secondary"
          onClick={() => openExternal(STATUS_URL)}
          icon={<ExternalLink size={12} />}
        >
          Details
        </Button>
      </div>
    );
  }

  return null;
}
