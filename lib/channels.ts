import { createPersistedStore } from "@/lib/create-store";

/* ------------------------- The user's own channel ------------------------- */

export interface MyChannel {
  name: string;
  /** Includes the leading "@". */
  handle: string;
  description: string;
  createdAt: number;
}

const myChannelStore = createPersistedStore<MyChannel | null>("yt:my-channel", null);

export const useMyChannel = myChannelStore.useStore;

export function createMyChannel(input: Omit<MyChannel, "createdAt">): MyChannel {
  const channel = { ...input, createdAt: Date.now() };
  myChannelStore.update(() => channel);
  return channel;
}

/* ------------------------------ Subscriptions ------------------------------ */

export interface Subscription {
  channelId: string;
  at: number;
}

const subscriptionStore = createPersistedStore<Subscription[]>("yt:subscriptions", []);

/** Subscribed channels, most recently subscribed first. */
export const useSubscriptions = subscriptionStore.useStore;

export function useIsSubscribed(channelId: string) {
  return subscriptionStore.useStore().some((s) => s.channelId === channelId);
}

export function toggleSubscription(channelId: string) {
  subscriptionStore.update((list) =>
    list.some((s) => s.channelId === channelId)
      ? list.filter((s) => s.channelId !== channelId)
      : [{ channelId, at: Date.now() }, ...list]
  );
}

/** The signed-in (demo) user. */
export const USER = { name: "Jiyad Shaikh", handle: "@jiyad-shaikh" };
