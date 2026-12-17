import Image from "next/image";
import Link from "next/link";

import { videos } from "@/data/videos";

export default function RelatedVideos({ currentId }: { currentId: number }) {
  return (
    <aside className="min-w-0 space-y-4">
      <h2 className="font-semibold">Related videos</h2>

      {videos
        .filter((video) => video.id !== currentId)
        .map((video) => (
          <Link key={video.id} href={`/watch/${video.id}`} className="group flex gap-3">
            <div className="relative aspect-video w-[44%] shrink-0 overflow-hidden rounded-lg bg-muted">
              <Image
                src={video.thumbnail}
                alt={video.title}
                fill
                sizes="(min-width: 1280px) 168px, 44vw"
                className="object-cover transition-transform group-hover:scale-105"
              />
              <span className="absolute bottom-1 right-1 rounded bg-black/80 px-1 py-0.5 text-[10px] text-white">
                {video.duration}
              </span>
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="line-clamp-2 text-sm font-semibold leading-5">{video.title}</h3>
              <p className="mt-1 truncate text-xs text-muted-foreground">{video.channelName}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                {video.views} · {video.uploadedAt}
              </p>
            </div>
          </Link>
        ))}
    </aside>
  );
}
