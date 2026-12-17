"use client";

import { Tv } from "lucide-react";

import ChannelLayout from "@/components/channel/channel-layout";
import { useRequireChannel } from "@/components/channel/channel-provider";
import { Button } from "@/components/ui/button";
import { bannerFor } from "@/lib/banner";
import { useMyChannel } from "@/lib/channels";
import { useHydrated } from "@/lib/create-store";
import { formatDateTime } from "@/lib/format";

export default function MyChannelPage() {
  const hydrated = useHydrated();
  const channel = useMyChannel();
  const requireChannel = useRequireChannel();

  if (!hydrated) return null;

  if (!channel) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 px-4 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-muted">
          <Tv size={36} className="text-muted-foreground" />
        </div>
        <h1 className="text-lg font-semibold">You don&apos;t have a channel yet</h1>
        <p className="max-w-sm text-sm text-muted-foreground">
          Create a channel to subscribe to creators and share your own videos.
        </p>
        <Button className="mt-2 rounded-full" onClick={() => requireChannel()}>
          Create channel
        </Button>
      </div>
    );
  }

  return (
    <ChannelLayout
      banner={bannerFor(0)}
      name={channel.name}
      avatar={channel.name[0].toUpperCase()}
      description={channel.description}
      stats={`${channel.handle} · 0 subscribers · 0 videos`}
      tabs={[
        {
          id: "videos",
          label: "Videos",
          content: (
            <p className="py-16 text-center text-sm text-muted-foreground">
              You haven&apos;t uploaded any videos yet.
            </p>
          ),
        },
        {
          id: "about",
          label: "About",
          content: (
            <div className="max-w-2xl space-y-3 text-sm">
              <p>{channel.description || "No description yet."}</p>
              <p className="text-muted-foreground">Handle: {channel.handle}</p>
              <p className="text-muted-foreground">Joined {formatDateTime(channel.createdAt)}</p>
            </div>
          ),
        },
      ]}
    />
  );
}
