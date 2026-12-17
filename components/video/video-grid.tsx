import VideoCard from "@/components/video/video-card";
import type { Video } from "@/data/videos";

export default function VideoGrid({ videos }: { videos: Video[] }) {
  return (
    <div className="grid grid-cols-1 gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
      {videos.map((video, index) => (
        <VideoCard key={video.id} video={video} priority={index < 4} />
      ))}
    </div>
  );
}
