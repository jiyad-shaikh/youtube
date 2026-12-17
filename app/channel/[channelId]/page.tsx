import type { Metadata } from "next";
import { notFound } from "next/navigation";

import ChannelLayout from "@/components/channel/channel-layout";
import SubscribeButton, { SubscriberCount } from "@/components/channel/subscribe-button";
import VideoGrid from "@/components/video/video-grid";
import { bannerFor } from "@/lib/banner";
import { channels, getChannel, getChannelVideos } from "@/data/channels";

interface PageProps {
  params: Promise<{ channelId: string }>;
}

export function generateStaticParams() {
  return channels.map((channel) => ({ channelId: channel.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  return { title: getChannel((await params).channelId)?.name };
}

export default async function Page({ params }: PageProps) {
  const channel = getChannel((await params).channelId);
  if (!channel) notFound();

  const videos = getChannelVideos(channel.id);

  return (
    <ChannelLayout
      banner={bannerFor(channels.indexOf(channel))}
      name={channel.name}
      avatar={channel.avatar}
      description={channel.description}
      stats={
        <>
          {channel.handle} · <SubscriberCount channelId={channel.id} /> · {videos.length} videos
        </>
      }
      action={<SubscribeButton channelId={channel.id} />}
      tabs={[
        {
          id: "videos",
          label: "Videos",
          content: videos.length ? (
            <VideoGrid videos={videos} />
          ) : (
            <p className="py-16 text-center text-sm text-muted-foreground">This channel has no videos yet.</p>
          ),
        },
        {
          id: "about",
          label: "About",
          content: (
            <div className="max-w-2xl space-y-3 text-sm">
              <p>{channel.description}</p>
              <p className="text-muted-foreground">Handle: {channel.handle}</p>
            </div>
          ),
        },
      ]}
    />
  );
}
