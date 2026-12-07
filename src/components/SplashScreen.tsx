import { useEffect, useState } from "react";
import { Loader2, Sparkles } from "lucide-react";
import { INSTANCES } from "../instances";
import { inTauri, restoreSession } from "../auth";
import { checkLauncherUpdate, finishSplash, installLauncherUpdate, pingServer } from "../community";
import { detectJava } from "../launch";
import { getManifest } from "../sync";
import { APP_VERSION } from "../version";
import stackedLogo from "../assets/petablocks-logo-stacked-512w.png";

export default function SplashScreen() {
  const [status, setStatus] = useState("Starting launcher…");
  const [progress, setProgress] = useState(14);
  const [updatingTo, setUpdatingTo] = useState<string | null>(null);
  const [phase, setPhase] = useState<"entering" | "visible" | "exiting">("entering");

  useEffect(() => {
    const raf = requestAnimationFrame(() => setPhase("visible"));
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    let cancelled = false;
    const instance = INSTANCES[0];

    async function runBootSequence() {
      try {
        // Step 1: Check for Launcher Updates & auto-install if available
        setStatus("Checking for updates…");
        setProgress(24);
        if (inTauri) {
          try {
            const update = await checkLauncherUpdate(APP_VERSION);
            if (update.updateAvailable && update.downloadUrl) {
              if (!cancelled) {
                setUpdatingTo(update.latestVersion);
                setStatus(`Updating to v${update.latestVersion}…`);
                setProgress(68);
              }
              await installLauncherUpdate(update.downloadUrl, update.latestVersion);
              return; // App will exit & relaunch into the new version automatically
            }
          } catch {
            // Continue boot if offline or GitHub API unreachable
          }
        }

        // Step 2: Restore cached Microsoft session
        if (!cancelled) {
          setStatus("Verifying account session…");
          setProgress(52);
        }
        await restoreSession().catch(() => null);

        // Step 3: Check Modpack Manifest & Java 21 runtime in parallel
        if (!cancelled) {
          setStatus("Preparing modpacks and Java…");
          setProgress(78);
        }
        if (inTauri) {
          await Promise.allSettled([
            getManifest(instance.id, instance.manifestUrl),
            detectJava(),
            pingServer(instance.serverAddress),
          ]);
        }

        // Step 4: Ready — fade out smoothly then reveal main window
        if (!cancelled) {
          setStatus("Ready");
          setProgress(100);
        }
        await new Promise((r) => setTimeout(r, 220));
        if (!cancelled) {
          setPhase("exiting");
          await new Promise((r) => setTimeout(r, 180));
        }
        if (!cancelled) {
          await finishSplash();
        }
      } catch {
        if (!cancelled) {
          await finishSplash();
        }
      }
    }

    runBootSequence();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div
      data-tauri-drag-region
      className="h-full w-full bg-transparent p-1.5 select-none"
    >
      <div
        data-tauri-drag-region
        className={`relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/12 bg-[#0B0E17] shadow-2xl transition-all duration-200 ease-out ${
          phase === "visible"
            ? "opacity-100 scale-100"
            : phase === "exiting"
              ? "opacity-0 scale-[0.985]"
              : "opacity-0 scale-[0.97]"
        }`}
      >
        {/* Subtle Season 2 background artwork with dark studio vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-25 scale-105"
          style={{ backgroundImage: "url('/cards/bg-season2.jpg')" }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B0E17]/75 via-[#0B0E17]/80 to-[#0B0E17]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(15,205,248,0.10)_0%,transparent_68%)]"
        />

        {/* Quiet top bar with corner version */}
        <div
          data-tauri-drag-region
          className="relative z-10 flex items-center justify-end px-4 pt-3"
        >
          <span className="font-mono text-2xs font-medium tracking-wider text-white/40">
            v{APP_VERSION}
          </span>
        </div>

        {/* Centered brand emblem */}
        <div
          data-tauri-drag-region
          className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pb-3"
        >
          <img
            src={stackedLogo}
            alt="PETABLOCKS"
            draggable={false}
            className="h-28 w-auto object-contain drop-shadow-[0_8px_24px_rgba(0,0,0,0.65)]"
          />
          <span className="mt-2 font-minecraft text-xs tracking-[0.28em] text-white/80">
            LAUNCHER
          </span>
        </div>

        {/* Minimalist bottom status & edge-to-edge thin progress bar */}
        <div className="relative z-10">
          <div className="flex items-center justify-between gap-2 px-5 pb-3 text-xs">
            <span className="flex min-w-0 items-center gap-2 text-white/75">
              {updatingTo ? (
                <Sparkles size={13} className="shrink-0 text-pb-mint animate-pulse" />
              ) : (
                <Loader2 size={13} className="shrink-0 text-pb-cyan animate-spin" />
              )}
              <span className="truncate font-medium">{status}</span>
            </span>
            {updatingTo && (
              <span className="shrink-0 rounded bg-pb-mint/15 px-1.5 py-0.5 font-mono text-2xs font-semibold text-pb-mint">
                Updating
              </span>
            )}
          </div>

          <div className="h-1 w-full overflow-hidden bg-white/10">
            <div
              className={`h-full transition-all duration-500 ease-out ${
                updatingTo ? "animate-pulse" : ""
              }`}
              style={{
                width: `${progress}%`,
                background: updatingTo
                  ? "linear-gradient(90deg, #8BFAA3 0%, #0FCDF8 100%)"
                  : "linear-gradient(90deg, #0FCDF8 0%, #8BFAA3 55%, #A824FF 100%)",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
