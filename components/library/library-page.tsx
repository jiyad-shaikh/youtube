"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, Trash2, X, type LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { getVideo, type Video } from "@/data/videos";
import { formatDateTime } from "@/lib/format";
import { useHydrated } from "@/lib/create-store";
import type { SavedEntry } from "@/lib/library";

interface LibraryPageProps {
  title: string;
  subtitle: string;
  icon: LucideIcon;
  entries: SavedEntry[];
  /** Prefix for the timestamp line, e.g. "Watched". */
  timeLabel: string;
  emptyTitle: string;
  emptyText: string;
  removeLabel: string;
  clearLabel: string;
  clearConfirm: string;
  onRemove: (videoId: number) => void;
  onClear: () => void;
}

type Row = { video: Video; at: number };

export default function LibraryPage({
  title,
  subtitle,
  icon: Icon,
  entries,
  timeLabel,
  emptyTitle,
  emptyText,
  removeLabel,
  clearLabel,
  clearConfirm,
  onRemove,
  onClear,
}: LibraryPageProps) {
  const hydrated = useHydrated();
  const [search, setSearch] = useState("");

  const rows = useMemo(() => {
    const term = search.trim().toLowerCase();
    return entries
      .flatMap<Row>(({ videoId, at }) => {
        const video = getVideo(videoId);
        return video ? [{ video, at }] : [];
      })
      .filter(
        ({ video }) =>
          !term ||
          video.title.toLowerCase().includes(term) ||
          video.channelName.toLowerCase().includes(term)
      );
  }, [entries, search]);

  const isEmpty = entries.length === 0;

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-8">
      <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold">{title}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
        </div>

        {hydrated && !isEmpty && (
          <Button
            variant="outline"
            className="rounded-full"
            onClick={() => window.confirm(clearConfirm) && onClear()}
          >
            <Trash2 size={16} />
            {clearLabel}
          </Button>
        )}
      </div>

      {!hydrated ? (
        <ListSkeleton />
      ) : (
        <>
          {!isEmpty && (
            <div className="relative mb-8 max-w-xl">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder={`Search ${title.toLowerCase()}`}
                className="w-full rounded-full border bg-transparent py-3 pl-10 pr-10 text-sm outline-none focus:border-foreground"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  aria-label="Clear search"
                >
                  <X size={18} />
                </button>
              )}
            </div>
          )}

          {rows.length === 0 ? (
            <div className="flex min-h-[45vh] flex-col items-center justify-center text-center">
              <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-muted">
                <Icon size={36} className="text-muted-foreground" />
              </div>
              <h2 className="text-lg font-semibold">{isEmpty ? emptyTitle : "No videos found"}</h2>
              <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                {isEmpty ? emptyText : "Try searching with a different title or channel name."}
              </p>
              {isEmpty && (
                <Link href="/" className="mt-5 text-sm font-semibold text-blue-600 hover:underline">
                  Explore videos
                </Link>
              )}
            </div>
          ) : (
            <ul className="space-y-5">
              {rows.map(({ video, at }) => (
                <li key={video.id} className="group flex gap-3 sm:gap-5">
                  <Link
                    href={`/watch/${video.id}`}
                    className="relative aspect-video w-[42%] shrink-0 overflow-hidden rounded-lg bg-muted sm:w-64"
                  >
                    <Image
                      src={video.thumbnail}
                      alt={video.title}
                      fill
                      sizes="(min-width: 640px) 256px, 42vw"
                      className="object-cover transition-transform group-hover:scale-105"
                    />
                    <span className="absolute bottom-2 right-2 rounded bg-black/80 px-1.5 py-0.5 text-xs text-white">
                      {video.duration}
                    </span>
                  </Link>

                  <div className="min-w-0 flex-1">
                    <Link href={`/watch/${video.id}`}>
                      <h3 className="line-clamp-2 text-sm font-semibold sm:text-base">{video.title}</h3>
                    </Link>
                    <p className="mt-1 text-xs text-muted-foreground sm:text-sm">{video.channelName}</p>
                    <p className="mt-2 text-xs text-muted-foreground">
                      {video.views} · {video.uploadedAt}
                    </p>
                    <p className="mt-2 text-xs text-muted-foreground">
                      {timeLabel}: {formatDateTime(at)}
                    </p>
                    <p className="mt-2 line-clamp-2 hidden text-xs text-muted-foreground sm:block">
                      {video.description}
                    </p>
                  </div>

                  <button
                    onClick={() => onRemove(video.id)}
                    aria-label={`${removeLabel}: ${video.title}`}
                    title={removeLabel}
                    className="h-9 w-9 shrink-0 rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    <X size={19} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </div>
  );
}

function ListSkeleton() {
  return (
    <div className="space-y-5" aria-hidden>
      {[0, 1, 2].map((i) => (
        <div key={i} className="flex animate-pulse gap-5">
          <div className="aspect-video w-[42%] rounded-lg bg-muted sm:w-64" />
          <div className="flex-1 space-y-3">
            <div className="h-4 w-3/4 rounded bg-muted" />
            <div className="h-3 w-1/3 rounded bg-muted" />
          </div>
        </div>
      ))}
    </div>
  );
}
