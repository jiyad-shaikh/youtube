import { useMemo } from "react";
import { createPersistedStore } from "@/lib/create-store";

/** A video saved in a personal list (history, watch later). */
export interface SavedEntry {
  videoId: number;
  /** Unix ms timestamp of when the entry was added/watched. */
  at: number;
}

export type Reaction = "like" | "dislike";

type ReactionMap = Record<number, { type: Reaction; at: number }>;

const MAX_HISTORY = 200;

const historyStore = createPersistedStore<SavedEntry[]>("yt:history", []);
const watchLaterStore = createPersistedStore<SavedEntry[]>("yt:watch-later", []);
const reactionStore = createPersistedStore<ReactionMap>("yt:reactions", {});

/* ------------------------------ History ------------------------------ */

export const useHistory = historyStore.useStore;

export function addToHistory(videoId: number) {
  historyStore.update((list) =>
    [{ videoId, at: Date.now() }, ...list.filter((e) => e.videoId !== videoId)].slice(
      0,
      MAX_HISTORY
    )
  );
}

export function removeFromHistory(videoId: number) {
  historyStore.update((list) => list.filter((e) => e.videoId !== videoId));
}

export function clearHistory() {
  historyStore.update(() => []);
}

/* ---------------------------- Watch later ---------------------------- */

export const useWatchLater = watchLaterStore.useStore;

export function useIsInWatchLater(videoId: number) {
  return watchLaterStore.useStore().some((e) => e.videoId === videoId);
}

export function toggleWatchLater(videoId: number) {
  watchLaterStore.update((list) =>
    list.some((e) => e.videoId === videoId)
      ? list.filter((e) => e.videoId !== videoId)
      : [{ videoId, at: Date.now() }, ...list]
  );
}

export function removeFromWatchLater(videoId: number) {
  watchLaterStore.update((list) => list.filter((e) => e.videoId !== videoId));
}

export function clearWatchLater() {
  watchLaterStore.update(() => []);
}

/* --------------------------- Like / dislike -------------------------- */

export function useReaction(videoId: number): Reaction | undefined {
  return reactionStore.useStore()[videoId]?.type;
}

/** Clicking the active reaction removes it; clicking the other one switches. */
export function toggleReaction(videoId: number, type: Reaction) {
  reactionStore.update((map) => {
    const next = { ...map };
    if (map[videoId]?.type === type) {
      delete next[videoId];
    } else {
      next[videoId] = { type, at: Date.now() };
    }
    return next;
  });
}

/** Liked videos, most recently liked first. */
export function useLikedVideos(): SavedEntry[] {
  const reactions = reactionStore.useStore();

  return useMemo(
    () =>
      Object.entries(reactions)
        .filter(([, r]) => r.type === "like")
        .map(([id, r]) => ({ videoId: Number(id), at: r.at }))
        .sort((a, b) => b.at - a.at),
    [reactions]
  );
}

export function clearLikedVideos() {
  reactionStore.update((map) =>
    Object.fromEntries(Object.entries(map).filter(([, r]) => r.type !== "like"))
  );
}
