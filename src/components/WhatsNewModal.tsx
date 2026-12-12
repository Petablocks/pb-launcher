import { ExternalLink, Sparkles } from "lucide-react";
import { openExternal } from "../lib/open";
import { APP_VERSION } from "../version";
import { Badge, Button, Modal } from "./ui";

const LAST_SEEN_KEY = "pb_last_seen_version";
const RELEASES_URL = `https://github.com/Petablocks/pb-launcher/releases/tag/v${APP_VERSION}`;

interface ReleaseNote {
  version: string;
  date: string;
  highlights: string[];
}

const RELEASE_NOTES: ReleaseNote[] = [
  {
    version: "2.7.0",
    date: "December 2026",
    highlights: [
      "Added PETABYTE.live (mc.petabyte.live) on Minecraft 1.20.1 / Forge 47.4.20 for live in-game DJ shows, Theatrical DMX stage lighting, and Simple Voice Chat.",
      "Live Event Countdown & Automatic Show Doors: PETABYTE.live displays a live countdown to upcoming Discord Scheduled Events, unlocks for everyone 30 minutes before showtime through 15 minutes post-show, and grants 24/7 backstage access to Event Staff & Founders.",
    ],
  },
  {
    version: "2.6.0",
    date: "December 2026",
    highlights: [
      "Automatically syncs your local launcher playtime to stats.petablocks.com.",
    ],
  },
  {
    version: "2.5.0",
    date: "December 2026",
    highlights: [
      "Click the live Online server badge on the Play card to view who's online (with player heads) and copy the server IP in one click.",
      "Click any screenshot to open a full-screen in-app lightbox with keyboard arrow navigation and quick actions.",
      "Added a glowing cyan active-tab accent bar and live update/unread dots to the sidebar, plus sleek dark scrollbars and instance tile hover depth.",
    ],
  },
  {
    version: "2.4.0",
    date: "December 2026",
    highlights: [
      "The Play card server switcher (Main vs Flat World) now remembers your last-selected server and displays live online status & player counts right inside each pill.",
    ],
  },
  {
    version: "2.3.0",
    date: "December 2026",
    highlights: [
      "Added this in-app What's New modal after launcher updates (click the version badge anytime to reopen).",
    ],
  },
  {
    version: "2.2.0",
    date: "December 2026",
    highlights: [
      "Added native Vanilla & Paper server launch support for upcoming non-modded servers like Hunger Games.",
    ],
  },
  {
    version: "2.1.1",
    date: "December 2026",
    highlights: [
      "Redesigned the startup splash screen with a sleek dark studio card, Season 2 backdrop, and smooth fade transitions.",
    ],
  },
  {
    version: "2.1.0",
    date: "December 2026",
    highlights: [
      "Added live maintenance banners synced directly from admin.petablocks.com.",
    ],
  },
  {
    version: "2.0.0",
    date: "December 2026",
    highlights: [
      "First public release for PETABLOCKS Season 2 with Ed25519 signed updates, Discord role enforcement, and cloud-synced playtime stats.",
    ],
  },
];

export function shouldShowWhatsNew(): boolean {
  try {
    const prev = localStorage.getItem(LAST_SEEN_KEY);
    if (!prev) {
      localStorage.setItem(LAST_SEEN_KEY, APP_VERSION);
      return false;
    }
    return prev !== APP_VERSION;
  } catch {
    return false;
  }
}

export function markWhatsNewSeen(): void {
  try {
    localStorage.setItem(LAST_SEEN_KEY, APP_VERSION);
  } catch {
    // Ignore storage failures
  }
}

export default function WhatsNewModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  if (!open) return null;

  const dismiss = () => {
    markWhatsNewSeen();
    onClose();
  };

  return (
    <Modal open={open} onClose={dismiss} title={`What's New in v${APP_VERSION}`}>
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-xs text-pb-muted">
          <Sparkles size={14} className="text-pb-cyan shrink-0" />
          <span>Your PETABLOCKS Launcher has been updated to the latest version.</span>
        </div>

        <div className="max-h-72 space-y-3 overflow-y-auto pr-1">
          {RELEASE_NOTES.map((rel) => (
            <div
              key={rel.version}
              className="rounded-xl border border-white/10 bg-black/30 p-3.5 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-white">v{rel.version}</span>
                  {rel.version === APP_VERSION && <Badge tone="cyan">Current</Badge>}
                </div>
                <span className="text-2xs text-pb-muted">{rel.date}</span>
              </div>
              <ul className="space-y-1 text-xs text-pb-muted list-disc pl-4">
                {rel.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/10">
          <Button
            variant="ghost"
            size="sm"
            icon={<ExternalLink size={13} />}
            onClick={() => openExternal(RELEASES_URL)}
          >
            Full release notes
          </Button>
          <Button variant="primary" size="sm" onClick={dismiss}>
            Got it
          </Button>
        </div>
      </div>
    </Modal>
  );
}
