"use client";

import { Bell } from "lucide-react";

import { useRequireChannel } from "@/components/channel/channel-provider";
import { Button } from "@/components/ui/button";
import { getChannel } from "@/data/channels";
import { formatCompact } from "@/lib/format";
import { toggleSubscription, useIsSubscribed } from "@/lib/channels";
import { cn } from "@/lib/utils";

/** Subscribe / Subscribed toggle. Asks the user to create a channel first. */
export default function SubscribeButton({ channelId, className }: { channelId: string; className?: string }) {
  const subscribed = useIsSubscribed(channelId);
  const requireChannel = useRequireChannel();

  return (
    <Button
      variant={subscribed ? "secondary" : "default"}
      aria-pressed={subscribed}
      className={cn("h-9 rounded-full px-4", className)}
      onClick={() => requireChannel(() => toggleSubscription(channelId))}
    >
      {subscribed ? (
        <>
          <Bell size={16} />
          Subscribed
        </>
      ) : (
        "Subscribe"
      )}
    </Button>
  );
}

/** "500K subscribers", including the current user's subscription. */
export function SubscriberCount({ channelId }: { channelId: string }) {
  const subscribed = useIsSubscribed(channelId);
  const base = getChannel(channelId)?.subscribers ?? 0;

  return <>{formatCompact(base + (subscribed ? 1 : 0))} subscribers</>;
}
