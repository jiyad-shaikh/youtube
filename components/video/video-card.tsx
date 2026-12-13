"use client";

import { MoreVertical, ListPlus, Clock, Share2 } from "lucide-react";
import Link from "next/link";

import {
  Avatar,
  AvatarFallback,
} from "@/components/ui/avatar";

import { Button } from "@/components/ui/button";

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

import type { Video } from "@/data/video";

interface VideoCardProps {
  video: Video;
}

export default function VideoCard({ video }: VideoCardProps) {
  return (
    <article className="group min-w-0">

      {/* THUMBNAIL */}
      <div className="relative aspect-video overflow-hidden rounded-xl bg-gray-200 dark:bg-[#272727]">

        <Link href={`/watch/${video.id}`} className="block h-full w-full">
          <img
            src={video.thumbnail}
            alt={video.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        {/* DURATION */}
        <span className="absolute bottom-2 right-2 rounded bg-black/80 px-1.5 py-0.5 text-xs font-medium text-white">
          {video.duration}
        </span>

      </div>

      {/* VIDEO DETAILS */}
      <div className="mt-3 flex gap-3">

        {/* CHANNEL AVATAR */}
        <Avatar size="default" className="mt-0.5">
          <AvatarFallback className="bg-gray-200 text-sm font-semibold text-black dark:bg-[#383838] dark:text-white">
            {video.channelAvatar}
          </AvatarFallback>
        </Avatar>

        {/* TITLE AND META */}
        <div className="min-w-0 flex-1">

          <Link
            href={`/watch/${video.id}`}
            className="line-clamp-2 text-sm font-semibold leading-5 text-black hover:text-gray-500 dark:text-white"
          >
            {video.title}
          </Link>

          <div className="mt-1.5 text-xs leading-5 text-gray-600 dark:text-gray-400">
            <p>{video.channelName}</p>

            <p>
              {video.views} · {video.uploadedAt}
            </p>
          </div>

        </div>

        {/* MORE OPTIONS */}
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 shrink-0 rounded-full opacity-100 md:opacity-0 md:group-hover:opacity-100"
                aria-label="Video options"
              >
                <MoreVertical size={19} />
              </Button>
            }
          />

          <DropdownMenuContent align="end">
            <DropdownMenuItem>
              <ListPlus size={16} />
              Save to playlist
            </DropdownMenuItem>

            <DropdownMenuItem>
              <Clock size={16} />
              Save to Watch later
            </DropdownMenuItem>

            <DropdownMenuItem>
              <Share2 size={16} />
              Share
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

      </div>
    </article>
  );
}