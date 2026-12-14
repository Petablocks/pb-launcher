import { ComponentType, useState } from "react";
import {
  Boxes,
  Bug,
  DownloadCloud,
  ExternalLink,
  Gamepad2,
  Image,
  Newspaper,
  RefreshCw,
  Settings as SettingsIcon,
  Sparkles,
} from "lucide-react";
import AccountMenu from "./components/AccountMenu";
import { BuyMeACoffeeLogo } from "./components/BrandIcons";
import MaintenanceBanner from "./components/MaintenanceBanner";
import WrappedBanner from "./components/WrappedBanner";
import TitleBar from "./components/TitleBar";
import WhatsNewModal, { shouldShowWhatsNew } from "./components/WhatsNewModal";
import { Alert, Badge, Button, IconButton, cn } from "./components/ui";
import { openExternal } from "./lib/open";
import Feedback from "./pages/Feedback";
import Mods from "./pages/Mods";
import News, { SUPPORT_URL } from "./pages/News";
import Packs from "./pages/Packs";
import Play from "./pages/Play";
import Screenshots from "./pages/Screenshots";
import Settings from "./pages/Settings";
import { LauncherProvider, getVersionInfo, useLauncher } from "./state/LauncherProvider";
import { APP_VERSION } from "./version";

type Tab = "play" | "mods" | "packs" | "screenshots" | "news" | "feedback" | "settings";

const NAV: { id: Tab; label: string; icon: typeof Gamepad2 }[] = [
  { id: "play", label: "Play", icon: Gamepad2 },
  { id: "mods", label: "Mods", icon: Boxes },
  { id: "packs", label: "Shaders & Packs", icon: Sparkles },
  { id: "screenshots", label: "Screenshots", icon: Image },
  { id: "news", label: "News", icon: Newspaper },
  { id: "feedback", label: "Feedback", icon: Bug },
  { id: "settings", label: "Settings", icon: SettingsIcon },
];

const PAGES: Record<Tab, ComponentType> = {
  play: Play,
  mods: Mods,
  packs: Packs,
  screenshots: Screenshots,
  news: News,
  feedback: Feedback,
  settings: Settings,
};

function Shell() {
  const [tab, setTab] = useState<Tab>("play");
  const [whatsNewOpen, setWhatsNewOpen] = useState(() => shouldShowWhatsNew());
  const {
    instances,
    runtimeOf,
    announcements,
    updateInfo,
    checkingUpdate,
    installingUpdate,
    updateError,
    checkForUpdate,
    installUpdate,
    settings,
    notice,
    ticker,
  } = useLauncher();
  const Page = PAGES[tab];

  const hasModpackUpdate = instances.some(
    (inst) => inst.status === "playable" && getVersionInfo(runtimeOf(inst.id)).hasUpdate,
  );
  const latestNewsId = announcements[0]?.id ?? null;
  const [seenNewsId, setSeenNewsId] = useState<string | null>(() => {
    try {
      return localStorage.getItem("pb_last_seen_news");
    } catch {
      return null;
    }
  });
  const hasUnreadNews = Boolean(latestNewsId && seenNewsId !== latestNewsId);

  const selectTab = (next: Tab) => {
    setTab(next);
    if (next === "news" && latestNewsId) {
      setSeenNewsId(latestNewsId);
      try {
        localStorage.setItem("pb_last_seen_news", latestNewsId);
      } catch {
        // ignore storage errors
      }
    }
  };

  return (
    <div className="flex h-full flex-col bg-pb-bg">
      <TitleBar />

      <MaintenanceBanner />
      <WrappedBanner />

      {updateInfo?.updateAvailable && (
        <div
          role="status"
          className="flex items-center justify-between gap-3 border-b border-pb-cyan/30 bg-pb-cyan/15 px-4 py-2 text-xs"
        >
          <span className="flex min-w-0 items-center gap-2 font-semibold text-white">
            <DownloadCloud size={15} className="shrink-0 text-pb-cyan" />
            <span className="truncate">
              {updateError ?? `Launcher v${updateInfo.latestVersion} is ready to install.`}
            </span>
          </span>
          <Button size="sm" variant="primary" loading={installingUpdate} onClick={installUpdate}>
            {installingUpdate ? "Installing…" : "Update and restart"}
          </Button>
        </div>
      )}

      <div className="flex min-h-0 flex-1">
        <nav aria-label="Main" className="flex w-56 shrink-0 flex-col border-r border-white/10 bg-pb-card p-3">
          <div className="flex-1 space-y-1">
            {NAV.map(({ id, label, icon: Icon }) => {
              const active = tab === id;
              const dot =
                id === "play" && hasModpackUpdate
                  ? "bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.85)]"
                  : id === "news" && hasUnreadNews
                    ? "bg-pb-cyan shadow-[0_0_8px_rgba(15,205,248,0.85)]"
                    : null;
              return (
                <button
                  key={id}
                  type="button"
                  aria-current={active ? "page" : undefined}
                  onClick={() => selectTab(id)}
                  className={cn(
                    "relative flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition",
                    active ? "bg-pb-cyan/15 text-pb-cyan" : "text-pb-muted hover:bg-white/5 hover:text-white",
                  )}
                >
                  {active && (
                    <span
                      aria-hidden
                      className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r-full bg-pb-cyan shadow-[0_0_10px_rgba(15,205,248,0.8)]"
                    />
                  )}
                  <Icon size={18} className="shrink-0" />
                  <span className="flex-1 truncate text-left">{label}</span>
                  {dot && <span className={cn("h-2 w-2 shrink-0 rounded-full", dot)} />}
                </button>
              );
            })}
          </div>

          <div className="mb-3">
            <AccountMenu />
          </div>

          <button
            type="button"
            onClick={() => openExternal(SUPPORT_URL)}
            className="mb-2 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-pb-muted transition hover:bg-white/5 hover:text-white"
          >
            <BuyMeACoffeeLogo size={14} className="shrink-0 text-bmc" />
            <span className="flex-1 text-left">Support the servers</span>
            <ExternalLink size={12} />
          </button>

          <div className="flex items-center justify-between px-3 pb-1 text-xs text-pb-muted">
            <button
              type="button"
              onClick={() => setWhatsNewOpen(true)}
              title="View launcher release notes"
              className="flex items-center gap-1.5 transition hover:text-pb-cyan"
            >
              v{APP_VERSION}
              {settings?.updateChannel === "staging" && <Badge tone="amber">Staging</Badge>}
            </button>
            <IconButton label="Check for launcher updates" disabled={checkingUpdate} onClick={checkForUpdate}>
              <RefreshCw size={12} className={checkingUpdate ? "animate-spin text-pb-cyan" : ""} />
            </IconButton>
          </div>
        </nav>

        <div className="flex min-w-0 flex-1 flex-col">
          <main className="min-w-0 flex-1 overflow-y-auto p-6">
            {notice && (
              <Alert tone="warning" className="mb-4">
                {notice}
              </Alert>
            )}
            <Page />
          </main>

          <footer className="flex h-10 shrink-0 items-center justify-between gap-4 border-t border-white/10 bg-pb-deep px-6 text-xs text-pb-muted">
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex shrink-0 items-center gap-1.5 font-bold text-white">
                <Newspaper size={13} className="text-pb-cyan" />
                What's new
              </span>
              <span className="truncate text-white/80">{ticker}</span>
            </div>
            <button
              type="button"
              onClick={() => setTab("news")}
              className="shrink-0 font-medium transition hover:text-pb-cyan"
            >
              All announcements →
            </button>
          </footer>
        </div>
      </div>

      <WhatsNewModal open={whatsNewOpen} onClose={() => setWhatsNewOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <LauncherProvider>
      <Shell />
    </LauncherProvider>
  );
}
