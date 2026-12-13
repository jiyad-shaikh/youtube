
"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ThumbsUp,
  ThumbsDown,
  Share2,
  BookmarkPlus,
  MoreHorizontal,
  Bell,
  Send,
  Play,
} from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { videos, type Video } from "@/data/video";

interface Comment {
  id: number;
  name: string;
  avatar: string;
  time: string;
  text: string;
  likes: number;
}

const initialComments: Comment[] = [
  {
    id: 1,
    name: "Alex Johnson",
    avatar: "A",
    time: "2 hours ago",
    text: "Really helpful tutorial! The explanation was clear and easy to follow.",
    likes: 124,
  },
  {
    id: 2,
    name: "Sarah Khan",
    avatar: "S",
    time: "1 day ago",
    text: "I've been looking for a tutorial like this. Thanks for sharing!",
    likes: 56,
  },
  {
    id: 3,
    name: "Developer X",
    avatar: "D",
    time: "2 days ago",
    text: "Great content. Looking forward to the next video.",
    likes: 32,
  },
];

function formatDescription(description?: string) {
  return description || "No description available for this video yet.";
}

interface WatchPageProps {
  videoId: string;
}

export default function WatchPage({ videoId }: WatchPageProps) {
  const video = videos.find(
    (item) => String(item.id) === videoId
  );

  const [liked, setLiked] = useState(false);
  const [disliked, setDisliked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState(initialComments);
  const [descriptionExpanded, setDescriptionExpanded] = useState(false);

  if (!video) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-3 text-center">
        <h1 className="text-2xl font-semibold">Video unavailable</h1>
        <p className="text-sm text-muted-foreground">
          This video doesn't exist or may have been removed.
        </p>
        <Link href="/" className="text-sm font-medium underline">
          Back to Home
        </Link>
      </div>
    );
  }

  const relatedVideos = videos.filter(
    (item) => item.id !== video.id
  );

  const handleLike = () => {
    setLiked((current) => !current);
    setDisliked(false);
  };

  const handleDislike = () => {
    setDisliked((current) => !current);
    setLiked(false);
  };

  const handleShare = async () => {
    const shareUrl = window.location.href;

    try {
      if (navigator.share) {
        await navigator.share({
          title: video.title,
          url: shareUrl,
        });
      } else {
        await navigator.clipboard.writeText(shareUrl);
        alert("Video link copied!");
      }
    } catch (error) {
      if (error instanceof Error && error.name !== "AbortError") {
        console.error("Unable to share video:", error);
      }
    }
  };

  const handleComment = () => {
    const text = commentText.trim();

    if (!text) return;

    const newComment: Comment = {
      id: Date.now(),
      name: "You",
      avatar: "Y",
      time: "Just now",
      text,
      likes: 0,
    };

    setComments((current) => [newComment, ...current]);
    setCommentText("");
  };

  return (
    <div className="min-h-screen bg-white px-4 py-5 text-black dark:bg-[#0f0f0f] dark:text-white sm:px-6">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">

        {/* MAIN CONTENT */}
        <main className="min-w-0">

          {/* VIDEO PLAYER */}
          <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black">
            {video.videoUrl ? (
              <video
                key={video.videoUrl}
                src={video.videoUrl}
                poster={video.thumbnail}
                controls
                playsInline
                className="h-full w-full"
              />
            ) : (
              <div className="relative flex h-full w-full items-center justify-center">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="absolute inset-0 h-full w-full object-cover opacity-70"
                />
                <div className="absolute inset-0 bg-black/30" />
                <div className="relative z-10 flex flex-col items-center gap-3 text-white">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-black/70">
                    <Play size={30} fill="white" />
                  </div>
                  <p className="text-sm font-medium">
                    Add a videoUrl to enable playback
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* VIDEO TITLE */}
          <h1 className="mt-4 text-lg font-bold sm:text-xl">
            {video.title}
          </h1>

          {/* CHANNEL + ACTIONS */}
          <div className="mt-4 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">

            {/* CHANNEL INFORMATION */}
            <div className="flex items-center gap-3">
              <Avatar size="lg">
                <AvatarFallback>
                  {video.channelAvatar}
                </AvatarFallback>
              </Avatar>

              <div className="min-w-0">
                <h3 className="font-semibold">
                  {video.channelName}
                </h3>
                <p className="text-xs text-gray-500">
                  {video.subscribers || "Subscribers not available"}
                </p>
              </div>

              <Button
                onClick={() => setSubscribed((current) => !current)}
                variant={subscribed ? "secondary" : "default"}
                className="ml-2 rounded-full"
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
            </div>

            {/* ACTION BUTTONS */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex overflow-hidden rounded-full bg-gray-100 dark:bg-[#272727]">
                <Button
                  variant="ghost"
                  onClick={handleLike}
                  className={liked ? "text-blue-500" : ""}
                >
                  <ThumbsUp size={18} />
                  {liked ? "Liked" : video.likes || "Like"}
                </Button>

                <div className="my-2 w-px bg-gray-300 dark:bg-gray-600" />

                <Button
                  variant="ghost"
                  onClick={handleDislike}
                  className={disliked ? "text-blue-500" : ""}
                >
                  <ThumbsDown size={18} />
                </Button>
              </div>

              <Button
                variant="secondary"
                className="rounded-full"
                onClick={handleShare}
              >
                <Share2 size={17} />
                Share
              </Button>

              <Button
                variant={saved ? "default" : "secondary"}
                className="rounded-full"
                onClick={() => setSaved((current) => !current)}
              >
                <BookmarkPlus size={17} />
                {saved ? "Saved" : "Save"}
              </Button>

              <Button variant="secondary" size="icon" className="rounded-full">
                <MoreHorizontal size={18} />
              </Button>
            </div>
          </div>

          {/* DESCRIPTION */}
          <div className="mt-5 rounded-xl bg-gray-100 p-4 text-sm dark:bg-[#272727]">
            <div className="mb-2 flex gap-3 font-semibold">
              <span>{video.views}</span>
              <span>{video.uploadedAt}</span>
            </div>

            <p className={descriptionExpanded ? "" : "line-clamp-2"}>
              {formatDescription(video.description)}
            </p>

            <button
              onClick={() =>
                setDescriptionExpanded((current) => !current)
              }
              className="mt-2 font-semibold"
            >
              {descriptionExpanded ? "Show less" : "Show more"}
            </button>
          </div>

          {/* COMMENTS */}
          <section className="mt-8">
            <div className="mb-6 flex items-center gap-8">
              <h2 className="text-xl font-bold">
                {comments.length} Comments
              </h2>
              <button className="text-sm font-medium">
                Sort by
              </button>
            </div>

            {/* ADD COMMENT */}
            <div className="mb-8 flex items-start gap-3">
              <Avatar>
                <AvatarFallback>Y</AvatarFallback>
              </Avatar>

              <div className="flex-1">
                <input
                  value={commentText}
                  onChange={(event) => setCommentText(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") handleComment();
                  }}
                  placeholder="Add a comment..."
                  className="w-full border-b border-gray-300 bg-transparent pb-2 text-sm outline-none transition-colors focus:border-black dark:border-gray-700 dark:focus:border-white"
                />

                <div className="mt-3 flex justify-end">
                  <Button
                    size="sm"
                    disabled={!commentText.trim()}
                    onClick={handleComment}
                    className="rounded-full"
                  >
                    <Send size={15} />
                    Comment
                  </Button>
                </div>
              </div>
            </div>

            {/* COMMENT LIST */}
            <div className="space-y-7">
              {comments.map((comment) => (
                <div key={comment.id} className="flex gap-3">
                  <Avatar>
                    <AvatarFallback>
                      {comment.avatar}
                    </AvatarFallback>
                  </Avatar>

                  <div className="min-w-0 flex-1">
                    <div className="mb-1 flex items-center gap-2">
                      <span className="text-sm font-semibold">
                        @{comment.name.replace(/\s+/g, "").toLowerCase()}
                      </span>
                      <span className="text-xs text-gray-500">
                        {comment.time}
                      </span>
                    </div>

                    <p className="text-sm leading-6">
                      {comment.text}
                    </p>

                    <div className="mt-2 flex items-center gap-4 text-xs text-gray-500">
                      <button className="flex items-center gap-1">
                        <ThumbsUp size={15} />
                        {comment.likes}
                      </button>
                      <button>
                        <ThumbsDown size={15} />
                      </button>
                      <button className="font-semibold">
                        Reply
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>

        {/* RELATED VIDEOS */}
        <aside className="min-w-0 space-y-4">
          <h2 className="font-semibold">Related videos</h2>

          {relatedVideos.map((related: Video) => (
            <Link
              href={`/watch/${related.id}`}
              key={related.id}
              className="group flex gap-3"
            >
              <div className="relative aspect-video w-[44%] shrink-0 overflow-hidden rounded-lg bg-gray-200">
                <img
                  src={related.thumbnail}
                  alt={related.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform group-hover:scale-105"
                />
                <span className="absolute bottom-1 right-1 rounded bg-black/80 px-1 py-0.5 text-[10px] text-white">
                  {related.duration}
                </span>
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="line-clamp-2 text-sm font-semibold leading-5">
                  {related.title}
                </h3>
                <p className="mt-1 truncate text-xs text-gray-500">
                  {related.channelName}
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  {related.views} · {related.uploadedAt}
                </p>
              </div>
            </Link>
          ))}
        </aside>
      </div>
    </div>
  );
}