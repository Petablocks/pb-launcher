import { Session } from "../auth";
import { DiscordLinkStatus } from "../community";
import { Instance, requiresDiscord } from "../instances";

export type PlayBlockerKind =
  | "sign-in"
  | "re-verify"
  | "verify-discord"
  | "account-restricted"
  | "link-discord"
  | "join-discord"
  | "role-required";

export interface PlayBlocker {
  kind: PlayBlockerKind;
  /** Why Play is unavailable, in the player's terms. */
  message: string;
  /** Label for the action that resolves it. */
  action: string;
}

/**
 * The single account-related reason an instance cannot be launched right now, or null when the
 * player is cleared to play. Mirrors the checks the launch backend enforces.
 */
export function getPlayBlocker(
  inst: Instance,
  session: Session | null,
  discord: DiscordLinkStatus | null,
  discordError?: string | null,
): PlayBlocker | null {
  if (!session) {
    return {
      kind: "sign-in",
      message: "Sign in with the Microsoft account that owns Minecraft: Java Edition.",
      action: "Sign in",
    };
  }
  if (session.offline || !session.access_token) {
    return {
      kind: "re-verify",
      message: "Your Minecraft session could not be verified. Sign in again to play online.",
      action: "Sign in again",
    };
  }
  if (requiresDiscord(inst)) {
    if (discordError && !discord) {
      return {
        kind: "verify-discord",
        message: "Couldn't verify your Discord status with my.petablocks.com. Check your connection and retry.",
        action: "Retry",
      };
    }
    if (discord?.accountStatus && discord.accountStatus !== "active") {
      return {
        kind: "account-restricted",
        message: "Your PETABLOCKS account is currently restricted. Contact staff on Discord for help.",
        action: "Open Discord",
      };
    }
    if (!discord?.linked) {
      return {
        kind: "link-discord",
        message: `Link your Discord account to play ${inst.name}.`,
        action: "Link Discord",
      };
    }
    if (!discord.inGuild) {
      return {
        kind: "join-discord",
        message: "Join the PETABLOCKS Discord server to play this instance.",
        action: "Join Discord",
      };
    }
    if (inst.accessPolicy === "beta_role" && !discord.betaEligible) {
      return {
        kind: "role-required",
        message: `${inst.name} requires the Beta Tester role in the PETABLOCKS Discord.`,
        action: "Open Discord",
      };
    }
    if (inst.accessPolicy === "patreon_role" && !discord.patreonEligible) {
      return {
        kind: "role-required",
        message: `${inst.name} requires an active Patreon Supporter role in the PETABLOCKS Discord.`,
        action: "Open Discord",
      };
    }
  }
  return null;
}
