"use client";

import { useEffect } from "react";

import { addToHistory } from "@/lib/library";

/** Records the watch in history. Renders nothing. */
export default function HistoryTracker({ videoId }: { videoId: number }) {
  useEffect(() => {
    addToHistory(videoId);
  }, [videoId]);

  return null;
}
