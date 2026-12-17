import type { Metadata } from "next";
import { notFound } from "next/navigation";

import WatchPage from "@/components/watch/watch-page";
import { getVideo, videos } from "@/data/videos";

interface PageProps {
  params: Promise<{ videoId: string }>;
}

export function generateStaticParams() {
  return videos.map((video) => ({ videoId: String(video.id) }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const video = getVideo(Number((await params).videoId));
  return { title: video?.title };
}

export default async function Page({ params }: PageProps) {
  const video = getVideo(Number((await params).videoId));
  if (!video) notFound();

  return <WatchPage video={video} />;
}
