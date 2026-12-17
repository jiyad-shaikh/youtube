"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Users } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import VideoGrid from "@/components/video/video-grid";
import { getChannel, type Channel } from "@/data/channels";
import { videos } from "@/data/videos";
import { useSubscriptions } from "@/lib/channels";
import { useHydrated } from "@/lib/create-store";
import { cn } from "@/lib/utils";

export default function SubscriptionsView() {
  const hydrated = useHydrated();
  const subscriptions = useSubscriptions();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const subscribedChannels = useMemo(
    () => subscriptions.flatMap(({ channelId }) => getChannel(channelId) ?? []),
    [subscriptions]
  );

  // If the selected channel gets unsubscribed elsewhere, fall back to "All".
  const selected = subscribedChannels.find((channel) => channel.id === selectedId) ?? null;

  const feed = useMemo(() => {
    const ids = new Set(selected ? [selected.id] : subscribedChannels.map((channel) => channel.id));
    return videos.filter((video) => ids.has(video.channelId));
  }, [selected, subscribedChannels]);

  if (!hydrated) return null;

  if (subscribedChannels.length === 0) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
        <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-muted">
          <Users size={36} className="text-muted-foreground" />
        </div>
        <h1 className="text-lg font-semibold">Don&apos;t miss new videos</h1>
        <p className="mt-2 max-w-sm text-sm text-muted-foreground">
          Subscribe to channels and their latest videos will show up here.
        </p>
        <Link href="/" className="mt-5 text-sm font-semibold text-blue-600 hover:underline">
          Explore videos
        </Link>
      </div>
    );
  }

  return (
    <div className="px-4 py-5 sm:px-6">
      <h1 className="mb-4 text-2xl font-bold">Subscriptions</h1>

      <div className="mb-6 flex gap-2 overflow-x-auto pb-1 scrollbar-hide" role="group" aria-label="Filter by channel">
        <ChannelChip label="All" active={!selected} onClick={() => setSelectedId(null)} />
        {subscribedChannels.map((channel) => (
          <ChannelChip
            key={channel.id}
            channel={channel}
            label={channel.name}
            active={selected?.id === channel.id}
            onClick={() => setSelectedId(channel.id)}
          />
        ))}
      </div>

      {selected && (
        <p className="mb-4 text-sm">
          Showing videos from <span className="font-semibold">{selected.name}</span> ·{" "}
          <Link href={`/channel/${selected.id}`} className="text-blue-600 hover:underline">
            Go to channel
          </Link>
        </p>
      )}

      <VideoGrid videos={feed} />
    </div>
  );
}

function ChannelChip({
  label,
  channel,
  active,
  onClick,
}: {
  label: string;
  channel?: Channel;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "flex shrink-0 items-center gap-2 rounded-full py-1.5 pl-1.5 pr-4 text-sm font-medium transition-colors",
        !channel && "pl-4",
        active ? "bg-foreground text-background" : "bg-secondary hover:bg-accent"
      )}
    >
      {channel && (
        <Avatar size="sm">
          <AvatarFallback className="bg-muted text-xs text-foreground">{channel.avatar}</AvatarFallback>
        </Avatar>
      )}
      {label}
    </button>
  );
}
