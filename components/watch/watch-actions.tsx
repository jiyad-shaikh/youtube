"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Clock, Share2, ThumbsDown, ThumbsUp } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import SubscribeButton, { SubscriberCount } from "@/components/channel/subscribe-button";
import { Button } from "@/components/ui/button";
import type { Video } from "@/data/videos";
import { formatCount } from "@/lib/format";
import { toggleReaction, toggleWatchLater, useIsInWatchLater, useReaction } from "@/lib/library";
import { shareLink } from "@/lib/share";
import { cn } from "@/lib/utils";

export default function WatchActions({ video }: { video: Video }) {
  const reaction = useReaction(video.id);
  const inWatchLater = useIsInWatchLater(video.id);
  const [copied, setCopied] = useState(false);

  const liked = reaction === "like";
  const disliked = reaction === "dislike";

  const handleShare = async () => {
    const result = await shareLink(video.title, window.location.href);
    if (result === "copied") {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="mt-4 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
      {/* CHANNEL */}
      <div className="flex items-center gap-3">
        <Link href={`/channel/${video.channelId}`} aria-label={video.channelName}>
          <Avatar size="lg">
            <AvatarFallback>{video.channelAvatar}</AvatarFallback>
          </Avatar>
        </Link>

        <div className="min-w-0">
          <Link href={`/channel/${video.channelId}`} className="font-semibold hover:underline">
            {video.channelName}
          </Link>
          <p className="text-xs text-muted-foreground">
            <SubscriberCount channelId={video.channelId} />
          </p>
        </div>

        <SubscribeButton channelId={video.channelId} className="ml-2" />
      </div>

      {/* ACTIONS */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex overflow-hidden rounded-full bg-secondary">
          <Button
            variant="ghost"
            className={cn("h-9 rounded-none px-4", liked && "text-blue-500")}
            onClick={() => toggleReaction(video.id, "like")}
            aria-pressed={liked}
            aria-label="Like this video"
          >
            <ThumbsUp size={18} fill={liked ? "currentColor" : "none"} />
            {formatCount(video.likes + (liked ? 1 : 0))}
          </Button>

          <div className="my-2 w-px bg-border" />

          <Button
            variant="ghost"
            className={cn("h-9 rounded-none px-4", disliked && "text-blue-500")}
            onClick={() => toggleReaction(video.id, "dislike")}
            aria-pressed={disliked}
            aria-label="Dislike this video"
          >
            <ThumbsDown size={18} fill={disliked ? "currentColor" : "none"} />
          </Button>
        </div>

        <Button variant="secondary" className="h-9 rounded-full px-4" onClick={handleShare}>
          {copied ? <Check size={17} /> : <Share2 size={17} />}
          {copied ? "Link copied" : "Share"}
        </Button>

        <Button
          variant={inWatchLater ? "default" : "secondary"}
          className="h-9 rounded-full px-4"
          onClick={() => toggleWatchLater(video.id)}
          aria-pressed={inWatchLater}
        >
          <Clock size={17} />
          {inWatchLater ? "Saved to Watch later" : "Watch later"}
        </Button>
      </div>
    </div>
  );
}
