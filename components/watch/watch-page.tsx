import Comments from "@/components/watch/comments";
import HistoryTracker from "@/components/watch/history-tracker";
import RelatedVideos from "@/components/watch/related-videos";
import VideoDescription from "@/components/watch/video-description";
import WatchActions from "@/components/watch/watch-actions";
import type { Video } from "@/data/videos";

export default function WatchPage({ video }: { video: Video }) {
  return (
    <div className="px-4 py-5 sm:px-6">
      <HistoryTracker videoId={video.id} />

      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="min-w-0">
          <div className="aspect-video w-full overflow-hidden rounded-xl bg-black">
            <video
              key={video.videoUrl}
              src={video.videoUrl}
              poster={video.thumbnail}
              controls
              playsInline
              preload="metadata"
              className="h-full w-full"
            />
          </div>

          <h1 className="mt-4 text-lg font-bold sm:text-xl">{video.title}</h1>

          <WatchActions video={video} />

          <VideoDescription views={video.views} uploadedAt={video.uploadedAt} description={video.description} />

          <Comments />
        </div>

        <RelatedVideos currentId={video.id} />
      </div>
    </div>
  );
}
