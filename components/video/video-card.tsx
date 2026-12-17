"use client";

import Image from "next/image";
import Link from "next/link";
import { Clock, MoreVertical, Share2 } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { Video } from "@/data/videos";
import { toggleWatchLater, useIsInWatchLater } from "@/lib/library";
import { shareLink } from "@/lib/share";

interface VideoCardProps {
  video: Video;
  /** Load the thumbnail eagerly (use for above-the-fold cards). */
  priority?: boolean;
}

export default function VideoCard({ video, priority = false }: VideoCardProps) {
  const inWatchLater = useIsInWatchLater(video.id);
  const href = `/watch/${video.id}`;
  const channelHref = `/channel/${video.channelId}`;

  return (
    <article className="group min-w-0">
      <Link href={href} className="relative block aspect-video overflow-hidden rounded-xl bg-muted">
        <Image
          src={video.thumbnail}
          alt={video.title}
          fill
          priority={priority}
          sizes="(min-width: 1536px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute bottom-2 right-2 rounded bg-black/80 px-1.5 py-0.5 text-xs font-medium text-white">
          {video.duration}
        </span>
      </Link>

      <div className="mt-3 flex gap-3">
        <Link href={channelHref} aria-label={video.channelName} className="mt-0.5 h-fit">
          <Avatar>
            <AvatarFallback className="bg-muted text-sm font-semibold">{video.channelAvatar}</AvatarFallback>
          </Avatar>
        </Link>

        <div className="min-w-0 flex-1">
          <Link href={href} className="line-clamp-2 text-sm font-semibold leading-5 hover:text-muted-foreground">
            {video.title}
          </Link>
          <div className="mt-1.5 text-xs leading-5 text-muted-foreground">
            <Link href={channelHref} className="block hover:text-foreground">
              {video.channelName}
            </Link>
            <p>
              {video.views} · {video.uploadedAt}
            </p>
          </div>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 shrink-0 rounded-full md:opacity-0 md:group-hover:opacity-100 md:aria-expanded:opacity-100"
                aria-label="Video options"
              >
                <MoreVertical size={19} />
              </Button>
            }
          />
          <DropdownMenuContent align="end" className="w-52">
            <DropdownMenuItem onClick={() => toggleWatchLater(video.id)}>
              <Clock size={16} />
              {inWatchLater ? "Remove from Watch later" : "Save to Watch later"}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => shareLink(video.title, `${window.location.origin}${href}`)}>
              <Share2 size={16} />
              Share
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </article>
  );
}
