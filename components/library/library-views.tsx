"use client";

import { Clock, History, ThumbsUp } from "lucide-react";

import LibraryPage from "@/components/library/library-page";
import {
  clearHistory,
  clearLikedVideos,
  clearWatchLater,
  removeFromHistory,
  removeFromWatchLater,
  toggleReaction,
  useHistory,
  useLikedVideos,
  useWatchLater,
} from "@/lib/library";

export function HistoryView() {
  return (
    <LibraryPage
      title="Watch history"
      subtitle="Videos you've watched recently"
      icon={History}
      entries={useHistory()}
      timeLabel="Watched"
      emptyTitle="Your watch history is empty"
      emptyText="Videos you watch will appear here."
      removeLabel="Remove from watch history"
      clearLabel="Clear all watch history"
      clearConfirm="Clear all watch history?"
      onRemove={removeFromHistory}
      onClear={clearHistory}
    />
  );
}

export function WatchLaterView() {
  return (
    <LibraryPage
      title="Watch later"
      subtitle="Videos you've saved to watch later"
      icon={Clock}
      entries={useWatchLater()}
      timeLabel="Added"
      emptyTitle="No videos saved yet"
      emptyText="Use “Save to Watch later” on any video and it will show up here."
      removeLabel="Remove from Watch later"
      clearLabel="Clear Watch later"
      clearConfirm="Remove all videos from Watch later?"
      onRemove={removeFromWatchLater}
      onClear={clearWatchLater}
    />
  );
}

export function LikedVideosView() {
  return (
    <LibraryPage
      title="Liked videos"
      subtitle="Videos you've liked"
      icon={ThumbsUp}
      entries={useLikedVideos()}
      timeLabel="Liked"
      emptyTitle="No liked videos yet"
      emptyText="Videos you like will appear here."
      removeLabel="Remove from liked videos"
      clearLabel="Clear liked videos"
      clearConfirm="Remove all liked videos?"
      onRemove={(id) => toggleReaction(id, "like")}
      onClear={clearLikedVideos}
    />
  );
}
