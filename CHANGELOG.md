# Changelog

All notable changes to this project are documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.8.4] - 2026-12-15

### Fixed
- **Non-Rate-Limited Manifest Fetching**: Fetch `petablocks-s2` manifest from `raw.githubusercontent.com/Petablocks/pb-modpacks/main/launcher-manifest.json` first, avoiding GitHub's 60 req/hr unauthenticated `api.github.com` rate limit.

## [2.8.3] - 2026-12-15
### Fixed
- **Always Apply Modpack Overrides on Sync (`src-tauri/src/sync/mod.rs`)**:
  - Removed the `needs_overrides` skip condition so `apply_mrpack_overrides` always runs during sync/resync (using the cached `.mrpack` and preserving `options.txt` / `servers.dat`), ensuring `overrides/mods/*.jar` are always present.

## [2.8.2] - 2026-12-14
### Fixed
- **Bundled Modpack Overrides Retention (`src-tauri/src/sync/mod.rs`)**:
  - Updated `cleanup_stale_mods` to read `overrides/mods/` from the cached `.mrpack` and preserve those `.jar` files instead of moving them to `mods/_removed/`.

## [2.8.1] - 2026-12-14
### Changed
- **Flickable Server Switcher Widget (`InstanceHero.tsx`, `ReflectiveCard.tsx`)**: Replaced the static instance card with a custom `ReflectiveCard` widget featuring a `Gamepad2` icon, live server status, and left/right flick controls + dot indicators to cycle between `Main Server` and `alternateServers`.

## [2.8.0] - 2026-12-14
### Added
- **ReflectiveCard UI Component (`src/components/ui/ReflectiveCard.tsx`)**: Added a WebGL2 3D-tilting metallic card component with specular glare and brushed-metal surface shaders.
- **Instance Pass (`InstanceHero.tsx`)**: Integrated `ReflectiveCard` into the Play hero to display the selected modpack's loader, readiness status, and version.

## [2.7.0] - 2026-12-11
### Added
- **`PETABYTE.live` Instance & Custom Artwork (`launcher-config.json`, `public/cards/*`)**:
  - Added **PETABYTE.live** (`mc.petabyte.live`, Minecraft `1.20.1` / Forge `47.4.20`) with custom stage lighting backdrop, gradient 3D logo, and Forge loader icon.
- **Native Minecraft Forge Launch Engine (`src-tauri/src/launch.rs`, `sync/download.rs`, `sync/manifest.rs`)**:
  - Added `setup_forge()` with fail-closed SHA-1 verification against `maven.minecraftforge.net`, headless `--installClient` provisioning, Forge library batch verification, and `live-v` manifest/changelog resolution from `Petablocks/pb-modpacks`.
- **Scheduled Show Doors & Live Countdown UI (`EventCountdownBanner.tsx`, `access.ts`, `community.rs`)**:
  - Added `"event_window"` access policy enforced in both the React UI and Rust launch backend.
  - Unlocks `PETABYTE.live` for any signed-in Minecraft player 30 minutes before a scheduled Discord show, throughout the live performance, and for a 15-minute post-show afterparty, while granting 24/7 backstage access to **Founder** and **Event Staff** Discord roles.
  - Added a live 1-second ticking countdown banner on the Play card and allowed `*.petabyte.live` server status pinging (`ping.rs`, `config.rs`).

## [2.6.0] - 2026-12-09
### Added
- **pb-stats Playtime Sync (`LauncherProvider.tsx`)**:
  - Syncs local `totalPlaytimeSeconds` to `https://stats.petablocks.com/api/telemetry/launcher-sync` using the user's `pb-auth` Bearer token so existing launcher playtime is backfilled in `pb-stats` without double-counting.

## [2.5.1] - 2026-12-09
### Changed
- **Simplified News Page (`News.tsx`)**:
  - Removed the global `InstanceSelector` from the News page header and moved modpack switching into a clean, local-only picker inside the **Modpack Notes** tab so browsing patch notes never alters your active Play server.

## [2.5.0] - 2026-12-09
### Added
- **Online Players Popover & 1-Click Copy IP (`ServerBadge.tsx`)**:
  - Clicking the live server status badge on the Play card opens a sleek popover displaying online players (with Minecraft head avatars) and a 1-click **Copy IP** button.
- **In-App Screenshot Lightbox (`Screenshots.tsx`)**:
  - Clicking a screenshot preview opens a full-screen in-app lightbox with `←` / `→` / `Esc` keyboard navigation, filename/date/size metadata, and **Open in Windows** / **Open folder** actions.
- **Sidebar Status Indicators (`App.tsx`)**:
  - Added a 3px glowing cyan active-tab accent bar, an amber update dot on **Play** when a modpack update is ready, and a cyan unread dot on **News** when a new announcement is published.

### Changed
- **Brand Scrollbars & Micro-Polish (`index.css`, `InstanceTile.tsx`)**:
  - Upgraded scrollbars to sleek 6px translucent dark scrollbars with a cyan hover accent, and added subtle hover elevation & glow on instance switcher tiles.

## [2.4.0] - 2026-12-09
### Changed
- **Enhanced Play Card Server Switcher (`InstanceHero.tsx`)**:
  - Persists each player's last-selected server (`Main` vs `Flat World`) per instance in `localStorage`.
  - Displays live online status dots and current player counts directly inside each server toggle pill.

## [2.3.0] - 2026-12-07
### Added
- **In-App "What's New" Modal (`WhatsNewModal.tsx`, `App.tsx`)**:
  - Automatically displays release highlights once after the launcher auto-updates to a new version (tracked via `pb_last_seen_version` in `localStorage`), and can be reopened anytime by clicking the version badge in the sidebar.

## [2.2.0] - 2026-12-07
### Added
- **Vanilla & Paper Server Launch Support (`src-tauri/src/launch.rs`)**:
  - Instances without `neoforgeVersion` (such as Vanilla or Paper servers like Hunger Games) now skip NeoForge installation, launch directly with the Vanilla client JAR and Minecraft version profile ID, and support `--quickPlayMultiplayer` auto-connect out of the box.

## [2.1.1] - 2026-12-07
### Changed
- **Startup Splash Screen Redesign (`SplashScreen.tsx`, `tauri.conf.json`)**:
  - Redesigned the startup splash into a crisp `480×300` rounded dark studio card with subtle Season 2 background artwork, dark vignette, quiet corner version label, minimalist status line, and a smooth edge-to-edge thin progress bar.
  - Added smooth fade-in/fade-out transitions and a dedicated shimmer state when installing automatic updates.

## [2.1.0] - 2026-12-06
### Added
- **Live Maintenance Banner (`pb-admin` Integration)**:
  - Added `maintenance_status` Tauri command (`src-tauri/src/community.rs`, `src-tauri/src/lib.rs`) polling `https://admin.petablocks.com/api/public/maintenance`.
  - Added `MaintenanceBanner` (`src/components/MaintenanceBanner.tsx`) rendered across the launcher shell to immediately display active and scheduled maintenance windows managed from `pb-admin` with a link to `https://petablocks.com/status`.

## [2.0.0] - 2026-12-06
### Added
- **Backend Playtime & Session Sync**:
  - Automatically syncs per-instance playtime and session counts to `my.petablocks.com/api/public/launcher/stats` on session start and exit, and hydrates/merges remote stats into local `launcher-state.json` on startup.
- **Granular Role & Account Status Enforcement**:
  - Enforces `accountStatus === 'active'`, `discord_linked`, `beta_role`, and `patreon_role` policies in both the React UI (`src/state/access.ts`) and Rust launch gate (`src-tauri/src/launch.rs`).
- **Retryable Discord Verification Error State**:
  - Surfaces a retryable `"Verify Discord status"` prompt in `SetupChecklist` and blocks gated launches fail-closed with a clear error message if `my.petablocks.com` is unreachable.

### Changed
- **Public Release Branding & Season 2 Launch**:
  - Removed hardcoded `BETA` badges from `SplashScreen` and `TitleBar`, replaced `"closed beta"` gating copy across `AccountMenu`, `SetupChecklist`, and `access.ts`, renamed `"Beta Impression"` feedback category to `"General Feedback"`, and updated `launcher-config.json` (`petablocks-s2` policy set to `discord_linked` with public launch announcements).
- **Repo Hygiene**:
  - Removed unused `launcher-manifest-create2.json` from the repository root.

## [1.20.1] - 2026-11-17
### Added
- **One-Click Modpack Resync**:
  - Added a **Resync** button next to `Game log` on the Play hero card (`src/pages/play/InstanceHero.tsx`) to refresh the manifest and resync the active modpack.

### Fixed
- **Stale Crash Report Filtering**:
  - Updated `latest_crash_report` in `src-tauri/src/community.rs` to ignore crash reports older than 48 hours so old crashes are not surfaced days later.

## [1.19.0] - 2026-11-16
### Added
- **Live Discord Rich Presence**:
  - Updated Discord Rich Presence in `src-tauri/src/launch.rs` and `src-tauri/src/community.rs` to show the active server (`Main` / `Flat World`), live dimension and mode from `rpc-state.json` (written by `petablocks-telemetry-mod`), live player count (`Online (X of Y)`), elapsed session timer, and **Join Discord** / **Website** buttons.
  - Added a **Detailed Discord Rich Presence** privacy toggle in Settings (`src/pages/Settings.tsx` and `src-tauri/src/settings.rs`).

## [1.18.3] - 2026-11-16
### Fixed
- **Automatic Latest Modpack Resolution**:
  - Updated `fetch_manifest` and `fetch_changelog` in `src-tauri/src/sync/manifest.rs` to dynamically resolve the newest `s2-v*` and `create2-v*` release assets from `Petablocks/pb-modpacks` via the GitHub Releases API before falling back to static URLs.
  - New modpack releases now appear in the launcher automatically without needing to re-upload manifests to `pb-launcher` or update `launcher-config.json`.

## [1.18.2] - 2026-11-15
### Fixed
- **Alternate Server Live Ping & Player Count**:
  - Updated `LauncherProvider` to also ping all `alternateServers` (such as Season 2's **Flat World** `s2-flat.petablocks.com:11678`) and key `serverStatus` by `serverAddress`.
  - Updated `InstanceHero` to look up `serverStatus[effectiveInst.serverAddress]` so any selected server displays its live online status, player count, and latency badge.

## [1.18.1] - 2026-11-15
### Fixed
- **Microsoft Sign-In Persistence (Issue #4)**:
  - Moved the Microsoft device-code sign-in state (`signIn`, `cancelSignIn`, `device`, `signingIn`, `signInError`) from `AccountMenu` into global `LauncherProvider` state so closing the Account menu or navigating away while authenticating in the browser no longer drops the completed login session.

## [1.18.0] - 2026-11-15
### Added
- **Season 2 Flat World Server Selector**:
  - Added `alternateServers` support to `launcher-config.json`, `src/instances.ts`, and `src-tauri/src/config.rs`.
  - Added a **Main / Flat World** (`s2-flat.petablocks.com:11678`) server selector on the Season 2 Play hero card so players can switch servers and auto-join directly without duplicating modpack files.

## [1.17.2] - 2026-11-15
### Changed
- **UI/UX Polish Pass**:
  - **Mods**: Added a clear-search (`×`) button inside the search input and a "Clear search" action in the empty-search state.
  - **Screenshots**: Added `←` / `→` keyboard arrow navigation, Previous/Next viewer buttons, and a **Copy path** button with `Copied` feedback.
  - **Game Log Drawer**: Added `Copied` confirmation feedback on the **Copy** button.

## [1.17.1] - 2026-11-15
### Fixed
- **Modpack Hero Changelog**:
  - Updated Season 2's `changelogUrl` in `launcher-config.json` and `fetch_changelog` fallback in `src-tauri/src/sync/manifest.rs` to point directly to `pb-modpacks/releases/download/s2-v0.22.0/CHANGELOG.md` instead of `/releases/latest/` (which resolved to Create 2 `1.4.1`).

## [1.17.0] - 2026-11-11
### Added
- **Remote launcher config** (`launcher-config.json`): the instance list (servers, versions, manifest and changelog links, access policy, artwork), the footer headline and the News announcements are fetched from this repository, cached, and fall back to the copy bundled with the launcher. Adding a server, changing a link or posting news no longer needs a launcher release.
- **Signed launcher updates**: builds made with an update signing key only install an update when the release carries a valid signature for the installer, in addition to the existing SHA-256 check.
- **Pull request checks**: typecheck, lint and build for the frontend; formatting, Clippy and unit tests for the backend.

### Changed
- The Closed Beta access check in the launch backend now follows each instance's `accessPolicy` from the launcher config; unknown instances stay gated.
- Release builds can be Authenticode-signed when a certificate is configured.

### Infrastructure
- `release.yml` carries forward the newest published `s2-*` and `create2-*` modpack releases instead of pinned versions, signs the installer for the in-app updater when `PB_UPDATE_SIGNING_KEY` is set, supports optional Authenticode signing, and pins `tauri-action` to a commit.
- New `ci.yml` workflow for pull requests and pushes to `master`.
- ESLint (`npm run lint`) with the React Hooks rules; TypeScript now rejects unused locals and parameters.
- The live server ping test is opt-in (`cargo test -- --ignored`) so unit tests no longer depend on the network.

## [1.16.0] - 2026-11-11
### Added
- **Getting-started checklist** on the Play tab for new players: sign in with Microsoft, link Discord (when a closed beta server needs it), then install and play. It disappears once the account is ready and a modpack is installed.

### Changed
- **Redesigned Play tab**: the selected server is a large hero with one primary button, and the other servers sit in a compact row underneath. Selecting a server moves it into the hero.
- **One status area**: download progress (with Cancel), launch status, the running state (with Stop game), crashes, errors and modpack updates now appear in a single place inside the hero, one message at a time by priority, instead of stacking banners under the grid.
- **Settings save automatically**. The Save button is gone; a "Saved" indicator confirms each change, and edits still pending when you leave the page are flushed.
- **Plainer settings**: performance presets are named Light / Recommended / High-end with their memory size, presets that need more RAM than the PC has are disabled, and JVM arguments, the custom Java path and the fallback report webhook moved into a collapsed Advanced section.
- The sidebar support link is now a quiet text link; the full support card lives under News → Announcements.
- The sign-in dialog stays open after signing in so Discord linking can be finished in the same place, and offers a direct **Join the Discord server** button when the account is linked but not yet a member.

## [1.15.0] - 2026-11-11
### Added
- **Stop game**: a running instance can be closed from the launcher.
- **Cancel download**: an in-progress modpack sync can be cancelled; files that already verified are kept and the next sync resumes from them.
- **State recovery**: the launcher asks the backend which instances are running on startup, so a reloaded window shows the correct state.
- **Game log tools**: copy the log, open the instance folder, and the log follows new output unless you scroll up.

### Changed
- **Central launcher state**: session, Discord status, per-instance sync / launch state, server status, settings and update checks now live in one store (`src/state/LauncherProvider.tsx`) with a single set of event listeners. Pages no longer keep their own copies, so state is consistent across tabs.
- **Instance-tagged events**: `launch-status`, `game-state` and `game-log` carry the instance they belong to. Game output is delivered in batches (every 150 ms or 200 lines) instead of one event per line.
- **Manifest-driven versions**: the Minecraft and NeoForge versions used at launch come from the synced modpack manifest, so a modpack update that bumps NeoForge no longer needs a launcher release.
- **Shared UI components** (`src/components/ui`): Button, Modal, Alert, Badge, Switch, SegmentedControl, Card and page layout primitives replace per-page Tailwind strings. Colours and the minimum text size (11px) are theme tokens.
- **Play page split** into `src/pages/play/*` (instance card, status area, log drawer, changelog modal); release notes rendering is shared between the Play page and News.
- **Backend `sync` module split** into `download`, `manifest`, `packs`, `paths` and `state` submodules; event payloads are typed in `events.rs`.
- When an account requirement blocks Play, the button now says what to do (**Sign in**, **Link Discord**, **Join Discord**) and opens the right place.
- Launcher update checks run every 30 minutes instead of every 2 minutes.

### Fixed
- Dialogs close on Escape, trap keyboard focus and are announced to screen readers; every interactive element has a visible keyboard focus ring.
- A crash on one instance is no longer attributed to whichever instance happened to be selected.
- A failed launcher update now shows its error instead of silently re-enabling the button.

## [1.14.2] - 2026-11-11
### Fixed
- **Play launched the wrong modpack**: pressing **Play** or **Update** on a card that was not the selected one launched (or updated) the previously selected instance. Both actions now act on the card that was clicked.
- **Play buttons hidden at narrow window widths**: between the minimum window width and 1024px the instance grid collapsed to a single column and clipped the logos and Play buttons. The grid now stays two columns and the card footer wraps.
- **Launch state lost when switching tabs**: the Play tab now stays mounted, so launching / running state, live game logs and crash prompts survive a visit to another tab.
- **Create 2 required Discord despite being public**: the instance `accessPolicy` is now honoured in both the UI and the launch backend. Season 2 keeps its Closed Beta gate.
- **Bundled fonts**: Inter and JetBrains Mono are now shipped with the launcher. They were previously requested from Google Fonts, which the app's Content Security Policy blocks, so installed builds fell back to system fonts.
- **Discord Rich Presence** now shows the instance actually being played instead of always "PETABLOCKS Season 2".
- **Stuck "Running" state**: the running state is only reported once the Minecraft process has spawned, so a failed spawn no longer leaves the Play button disabled.

### Changed
- Removed the unused `AccountCard` component (superseded by the sidebar account pill).

## [1.14.1] - 2026-11-10
### Fixed
- **Modpack Overrides Download Resolution**:
  - Added direct release tag download fallbacks (`pb-modpacks/releases/download/s2-v{version}/...` and `pb-modpacks/releases/download/create2-v{version}/...`) in `apply_mrpack_overrides`.
  - Prevented launcher releases without bundled `.mrpack` assets from breaking modpack downloads when pointing to GitHub's `/releases/latest/` endpoint.
  - Replaced private repository manifest candidate URLs with public distribution endpoints (`pb-modpacks` and `pb-launcher`).

## [1.14.0] - 2026-11-09
### Added
- **Live Server Status & Online Player Counters**:
  - Enhanced server ping display on all Play cards with real-time player counts, ping latency badge, and detailed MOTD / server latency hover tooltips.
- **Dynamic Multi-Modpack News & Changelog Tab**:
  - Integrated `InstanceSelector` into the **News** tab so players can switch release note feeds between Season 2 and Create 2 with a single click.
  - Dynamically fetches modpack patch notes from `Petablocks/pb-modpacks` per active modpack.
- **Automated Modpack CI/CD Workflows**:
  - Set up GitHub Actions automation in `Petablocks/petablocks-modpack-create2` (`.github/workflows/release.yml`) for automated building of `.mrpack` and `launcher-manifest-create2.json` and publishing to `Petablocks/pb-modpacks`.

## [1.13.1] - 2026-11-09
### Fixed
- **Modpack Overrides Extraction on Empty Files**:
  - Fixed an issue where extracting `.mrpack` archives failed on 0-byte override files (such as `overrides/config/xaeropatreon.txt`), causing the `zip` crate to return `Invalid checksum` and silently aborting modpack overrides unpacking.
  - Ensured all KubeJS scripts, custom items, and block registries unpack cleanly into instances.
  - Made override extraction failures return explicit error dialogs rather than failing silently with outdated version states.

## [1.13.0] - 2026-11-09
### Added
- **Multi-Modpack Support (PETABLOCKS Create 2)**:
  - Enabled **PETABLOCKS Create 2** (`create2.petablocks.com` / NeoForge 21.1.233 / MC 1.21.1) as a playable instance alongside Season 2.
  - Added dedicated authoring repository `Petablocks/petablocks-modpack-create2` and decoupled public distribution stream `Petablocks/pb-modpacks`.
  - Added instance sandboxing: per-instance isolation for `mods/`, `config/`, `shaderpacks/`, `resourcepacks/`, `screenshots/`, and `options.txt`.
- **Unified Active Instance Context & Compact Switcher Pill**:
  - Lifted active instance selection to top-level app state, automatically synchronizing across all tabs (**Play**, **Mods**, **Shaders & Resource Packs**, **Screenshots**, **Feedback**, and **Settings**).
  - Added a compact instance switcher pill to tab headers so players can switch packs with a single click from any tab.
  - Dynamically wired **Feedback** and **Crash Reports** to route bug reports to their respective modpack repository (`petablocks-modpack-s2` or `petablocks-modpack-create2`).
- **Per-Instance Access Policies**:
  - Added `accessPolicy` tiers (`public`, `discord_linked`, `beta_role`, `patreon_role`) in `src/instances.ts`.
  - Dynamically configured direct connect server descriptions in Settings based on the currently selected instance.

## [1.12.1] - 2026-11-09
### Changed
- **Authenticated Discord Account Linking**:
  - Updated in-launcher Discord account linking and status checks to authenticate with your active verified Minecraft session before generating a link code or opening the one-click browser link.

## [1.12.0] - 2026-11-08
### Added
- **Release Update Channel Selector (`Stable` vs `Staging / Pre-release`)**:
  - Added a **Release Update Channel** setting in **Launcher Settings** allowing you to switch between **Stable (Default)** and **Staging / Pre-release**.
  - Players on **Stable** only receive verified full releases, while machines opted into **Staging** automatically detect and install staged pre-release builds (`-rc.1`, `-beta.1`, or GitHub Pre-releases) for both the launcher and the Season 2 modpack.
  - Added a `STAGING` indicator badge in the sidebar version footer and Settings when opted into the staging channel.

## [1.11.1] - 2026-11-08
### Fixed
- **Shaders, Resource Packs, Screenshots & Instance Folder Opening**:
  - Fixed an issue where clicking **Open `shaderpacks`**, **Open `resourcepacks`**, **Open Screenshots Folder**, **Open Custom Mods Folder**, or **Open Instance Folder** showed a path permission error after migrating to Local AppData.
  - Enabled native Explorer folder and screenshot file opening directly from the launcher backend.
- **Shaderpacks & Screenshots Data Migration**:
  - Improved the Local AppData migration to automatically merge any remaining files, screenshots, or shaderpacks from Roaming AppData if both folders existed during an update.
  - Automatically restores bundled shaderpacks and configs during sync if the `shaderpacks` folder is empty.

## [1.11.0] - 2026-11-08
### Added
- **Streaming Downloader & Slow-Connection Resilience**:
  - Upgraded modpack, Java 21, and game asset downloads to stream directly to disk with per-chunk read timeouts so large files download reliably even on slower internet connections.
  - Added SHA-256 and SHA-512 integrity verification for modpack files and updates.
- **Crash-Safe Settings & Playtime Saving**:
  - All launcher settings, disabled mod preferences, and playtime counters now save atomically so unexpected PC restarts or power loss never reset your settings or playtime.
- **Automatic Local Data Migration**:
  - Automatically migrates launcher instances and game files to Windows Local AppData for faster disk performance and cleaner Windows profile behavior.

### Changed
- **Faster, Smoother UI & Discord Rich Presence**:
  - Moved Java detection, file checks, and Discord Rich Presence onto dedicated background workers so dragging, minimizing, and navigating the launcher stays responsive at all times.
  - Added a safeguard preventing the launcher window from closing accidentally while a modpack update is actively downloading.
- **Enhanced Account & Privacy Protection**:
  - Encrypted cached sign-in sessions using Windows Data Protection (DPAPI) and automatically scrubbed local Windows folder paths from crash report excerpts.

### Fixed
- **Java 21+ Detection Improvements**:
  - Improved Java version detection to support all JDK 21+ releases (including GA builds and newer major versions) across custom and system installation folders.
- **Multi-Instance Sync Isolation**:
  - Added per-instance launch and sync guards so two instances or downloads can never conflict simultaneously.

## [1.10.1] - 2026-11-08
### Added
- **Live Playtime & Session Counter Across Cards & Sidebar**:
  - Restored per-modpack playtime and session counters directly in the footer of playable modpack cards (`⏱ Xh Ym (N sessions)`).
  - Restored cumulative playtime and session count on the sidebar Account Pill and inside the Account Profile modal.
  - Added live 15-second periodic playtime saving while Minecraft is open so progress is continuously recorded.
- **Dynamic Tabbed News & Release Notes Feed**:
  - Upgraded the **News** page with three dedicated tabs: **Announcements**, **Launcher Updates**, and live **Season 2 Modpack** patch notes.

### Changed
- **Sidebar Feedback Navigation Polish**:
  - Shortened the sidebar menu label from `Beta Feedback` to `Feedback` and removed the duplicate `BETA` badge so it fits cleanly without truncation.
- **Player-Safe Release Notes Formatting**:
  - Formatted in-app release notes into clean visual cards and scrubbed internal paths, build scripts, and infrastructure details from player-facing changelogs.

## [1.10.0] - 2026-11-08
### Added
- **Direct GitHub Issue & Crash Report Integration**:
  - Linked in-launcher Bug Reports, Crash Reports, and Feature Ideas directly to GitHub Issues.
  - Added a **Report Target** selector in the Feedback tab so players can choose between **PETABLOCKS Launcher** (`Petablocks/pb-launcher`) and **PETABLOCKS Season 2 Modpack** (`Petablocks/petablocks-modpack-s2`), automatically routing modpack bugs and crashes to their respective repository.
  - Displays the created GitHub Issue number (`Issue #XX`) and a one-click **View Issue** button right inside the launcher after submission.

## [1.9.6] - 2026-11-07
### Fixed
- **Release Notes Loading**:
  - Routed modpack changelog fetching through the native launcher downloader so the in-launcher release notes modal loads reliably.

## [1.9.5] - 2026-11-07
### Added
- **Modpack Update Notifications & Banner**:
  - Added real-time modpack update detection comparing the locally installed manifest version to the latest remote release manifest.
  - Added an animated glowing `Update v<version>` pill badge to modpack cards when a newer pack release is ready.
  - Added a dedicated modpack update notification banner directly above the progress bar with version comparison (`v0.21.0` vs installed `v0.20.1`).
  - Added quick **Changelog** inspection button and modal to review all patch notes and changes before updating.
  - Added **Update & Play** / **Update** one-click synchronization buttons.

## [1.9.4] - 2026-11-06
### Changed
- **Hunger Games Card Specifications**:
  - Updated Minecraft version to **Latest** and server software to **Paper**.
  - Added official PaperMC logo icon (`/cards/paper-icon.png`) for the Hunger Games card footer.

## [1.9.3] - 2026-11-06
### Added
- **Hunger Games Arena Artwork**:
  - Integrated custom aerial arena screenshot (`bg-hungergames.jpg`) for the PETABLOCKS Hunger Games card.

## [1.9.2] - 2026-11-06
### Added
- **2x2 Multi-Instance Modpack Grid**:
  - Expanded the Play page to display all 4 modpack instances simultaneously in a balanced 2x2 grid:
    1. **PETABLOCKS Season 2** (`s2.petablocks.com` - Playable now)
    2. **PETABLOCKS Create 2** (`create2.petablocks.com` - Coming Soon)
    3. **PETABLOCKS Hunger Games** (`hg.petablocks.com` - Spring 2027)
    4. **Patreon Supporter Server** (`patreon.petablocks.com` - Supporters Only)
- **Compact Sidebar Account Pill & Modal**:
  - Relocated the Account & Closed Beta verification widget from the Play page into a sleek, compact user pill at the bottom of the sidebar.
  - Clicking the pill opens a dedicated profile modal with full-body skin details, Discord Closed Beta linking tools, and sign-out controls, freeing up the entire main area for modpack cards.

## [1.9.1] - 2026-11-06
### Fixed
- **Server Status & Direct Connect SRV Resolution**:
  - Added automatic DNS SRV resolution for `s2.petablocks.com` and `create2.petablocks.com`, fixing the offline server status indicator and direct-connect support.
- **Sidebar Menu Navigation Overflow**:
  - Widened the side navigation container with graceful truncation and icon protection.
- **Create 2 Instance Specifications**:
  - Corrected loader and versions to **Minecraft 1.21.1** and **NeoForge 21.1.233**.

### Changed
- **Modpack Card Layout Polish**:
  - Removed redundant text card titles from the bottom bar since the main 3D logos already state the modpack name.
  - Replaced the word "Minecraft" with the official Minecraft Server block SVG icon.
  - Replaced the word "NeoForge" with the official NeoForge pixel fox logo icon.

## [1.9.0] - 2026-11-06
### Added
- **Multi-Modpack Split-Card Showcase Layout**:
  - Restyled home screen inspired by HaulMP with high-resolution artwork and 3D modpack logos.
  - Card 1: **PETABLOCKS Season 2** (`s2.petablocks.com`, Minecraft 1.21.1 / NeoForge 21.1.259) with live server ping, direct play action, memory settings shortcut, and collapsible live logs/crash drawer.
  - Card 2: **PETABLOCKS Create 2** (`create2.petablocks.com`, Minecraft 1.20.1 / Forge 47.3.0) with "Coming Soon" badge and live server status ping.
  - Future modpack definitions added for Hunger Games (Spring 2027) and Patreon Supporter Server.
- **Bottom News & Announcements Ticker**:
  - Added live ticker banner along the launcher footer highlighting new modpack releases and updates.
- **Enlarged Launcher Viewport**:
  - Adjusted default window dimensions to 1200x760 (minimum 980x640) for comfortable multi-pack browsing and side-by-side card viewing.

## [1.8.6] - 2026-11-06
### Fixed
- Launcher no longer signs the user out on transient network/Xbox/Minecraft services errors.
- Failed modpack override downloads are retried on the next sync instead of being marked installed.
- Fixed crash and feedback reports when submitting long log excerpts.
- Fixed "launcher already running" lockups with single-instance window focus and non-blocking Discord Rich Presence.
- Memory settings: `-Xms` can no longer exceed `-Xmx`, and RAM allocation is capped safely at 75% of system memory.
- Mod downloads and game files retry automatically and verify file integrity; obsolete mods are backed up to `mods/_removed`.

### Changed
- Screenshots gallery loads images lazily for faster browsing.

## [1.8.5] - 2026-11-06
### Fixed
- **Suppressed Background Java Console Window**:
  - Prevented extra console windows from staying open in the background while Minecraft is running.

## [1.8.4] - 2026-11-05
### Fixed
- **Bundled Override Mods Preservation**:
  - Ensured bundled modpack jars are preserved during modpack updates and cleanup.
- **Launcher Window Lifecycle & Resilience**:
  - Launcher window minimizes to the taskbar on game launch and restores automatically with focus when Minecraft closes.

## [1.8.3] - 2026-11-05
### Fixed
- **Session Persistence on Windows**:
  - Resolved an issue where large session tokens could fail to save on Windows, ensuring players stay signed in across launcher restarts.

## [1.8.2] - 2026-11-05
### Fixed
- **Faster Startup Sign-In Restore**:
  - Reuses active Minecraft sessions across launcher restarts and updates for faster startup and reliability.

## [1.8.1] - 2026-11-05
### Fixed
- **Discord Rich Presence Stability**:
  - Attached Discord Rich Presence directly to the active Minecraft game session with a continuous heartbeat so presence never drops while playing.

## [1.8.0] - 2026-11-05
### Added
- **Game Memory & JVM Tuning Profiles**:
  - Introduced one-click performance presets tailored for Minecraft 1.21.1 and complex Create mod contraptions:
    - **Eco (6 GB)**: Optimized for 8GB–12GB RAM systems with low background footprint.
    - **Standard (8 GB - Recommended)**: Default profile for smooth chunk loading.
    - **Enthusiast (12 GB - Generational ZGC)**: Advanced Java 21 Generational ZGC flags providing sub-millisecond GC pauses on high-spec hardware.
  - Preserved continuous manual slider and custom argument input for power users.
- **Live Online Player Heads Display**:
  - Displays live online player avatars alongside the online player counter.
- **Enhanced Background Self-Updater**:
  - Silent startup checks and in-app top banner for 1-click update installations.

## [1.7.4] - 2026-11-05
### Fixed
- **Resolved NeoForge Launch Classpath Conflict**:
  - Fixed a module conflict when launching NeoForge 1.21.1.
- **Automatic Stale Mod Cleanup**:
  - Older or duplicate mod `.jar` files from prior modpack releases are automatically cleaned up while preserving player custom mods in `mods/custom/`.

## [1.7.3] - 2026-11-05
### Added
- **One-Click Copy All Logs**: Added a dedicated **Copy All Logs** button in the Live Game Output header.
- **Enabled Text Selection in Game Output**: Enabled text selection inside the log terminal viewer.
- **Expanded Log History**: Increased retained live log buffer to 1,000 lines.
- **Season 2 v0.19.0 Modpack Sync**: Updated to Season 2 `v0.19.0`.

## [1.7.2] - 2026-11-05
### Fixed
- **Player Skin Rendering**: Improved 3D body skin and overlay rendering reliability.
- **Startup Polish**: Prevented brief console window flashes when detecting Java or installing NeoForge.
- **Diagnostics & Error Visibility**: Automatically opens the **Game Logs** drawer if the game exits unexpectedly.

## [1.7.1] - 2026-11-05
### Changed
- **Microsoft & Minecraft Sign-In Ready**:
  - Enabled production Microsoft and Minecraft Java Edition account verification.

## [1.7.0] - 2026-11-04
### Added
- **In-Launcher Discord Account Linking & Closed Beta Access**:
  - Verifies whether your Minecraft account is linked to Discord and in the official PETABLOCKS Discord server.
  - Displays your linked Discord handle (`@username`), network rank badge, and `Beta Verified` status.
  - Provides **two easy ways to link Discord directly from the launcher**:
    1. **One-Click Link via Browser**: Link your verified Minecraft profile with Discord in one click.
    2. **Get `/link` Code**: Generate a `/link` code directly inside the launcher to claim your **32x Diamonds** reward on Season 2.

## [1.6.0] - 2026-11-04
### Added
- **Frameless Transparent Startup Splash Screen**:
  - Dedicated transparent startup splash window with animated PETABLOCKS emblem and live boot progress bar.
  - Automatically checks for launcher updates, restores your Microsoft session, and pre-verifies the Season 2 manifest and Java 21 runtime.
- **Shaders & Resource Packs Manager**:
  - New **Shaders & Packs** sidebar tab to inspect, toggle, and activate shaderpacks (Complementary Reimagined, Complementary Unbound, or Shaders Off) and resource packs before launching.
- **Full-Body 3D Skin Preview & Session Playtime Tracking**:
  - Displays your Minecraft skin render alongside cumulative playtime and session count.
- **Minimize Launcher While Playing & Auto-Restore**:
  - Automatically minimizes the launcher when Minecraft starts and restores it when the game exits (configurable in Settings).
- **Optional Hosting Support Link**:
  - Added an optional **Buy Me a Coffee** link in the sidebar and News page to help support community server hosting.

## [1.5.0] - 2026-11-04
### Added
- **Feedback & Bug Reporting System**:
  - Added a dedicated **Feedback** sidebar tab supporting **Bug Reports**, **Crash / Freeze**, **Feature Ideas**, and **Beta Impressions** with optional system diagnostics.

### Changed
- **Seamless Auto-Updater**:
  - Launcher updates now install automatically in progress-bar mode and relaunch without manual wizard prompts.

## [1.4.0] - 2026-11-03
### Added
- **Official `Minecraft Ten` Display Font**:
  - Applied `Minecraft Ten` across headings, the `LAUNCHER` titlebar badge, and the `Play` button.

## [1.3.0] - 2026-11-03
### Changed
- **Branded Titlebar & Windows Installer**:
  - Updated the window titlebar with the full horizontal `PETABLOCKS` wordmark and `LAUNCHER` tagline gradient, plus custom dark-themed Windows installer artwork.

## [1.2.0] - 2026-11-03
### Added
- **In-App Auto-Updater**:
  - Automatically checks for new launcher releases and provides one-click `Update & Restart Now`.

## [1.1.0] - 2026-11-03
### Added
- **Official Service Icons**:
  - Added official vector logos for Microsoft, GitHub, Discord, and Modrinth across the launcher UI.

## [1.0.0] - 2026-11-03
### Added
- **Live Server Status**:
  - Real-time online/max player count and latency indicator on the Play screen.
- **Discord Rich Presence**:
  - Displays your current PETABLOCKS Launcher and Season 2 activity on Discord.
- **Screenshots Gallery**:
  - Built-in gallery to view and open your Minecraft screenshots.
- **News & Release Notes**:
  - In-app announcements, release notes, and quick community links.
- **Crash Diagnostics & One-Click Reporting**:
  - Automatic detection of game crashes with one-click crash report submission.
- **Automatic Java 21 & NeoForge Setup**:
  - Automatically downloads and configures Java 21 and NeoForge 21.1.259 for Minecraft 1.21.1.
- **Mod Manager**:
  - Toggle optional client QoL mods (Simple Voice Chat, Xaero's Minimap/World Map, 3D Skin Layers, Freecam, Zoom, Sound Muffler) and manage `mods/custom/`.

