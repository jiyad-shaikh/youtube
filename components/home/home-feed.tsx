"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";

import CategoryBar from "@/components/video/category-bar";
import VideoGrid from "@/components/video/video-grid";
import { categories, videos } from "@/data/videos";

export default function HomeFeed() {
  const query = (useSearchParams().get("q") ?? "").trim().toLowerCase();
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredVideos = useMemo(
    () =>
      videos.filter(
        (video) =>
          (activeCategory === "All" || video.category === activeCategory) &&
          (!query ||
            video.title.toLowerCase().includes(query) ||
            video.channelName.toLowerCase().includes(query))
      ),
    [activeCategory, query]
  );

  return (
    <>
      <CategoryBar categories={categories} activeCategory={activeCategory} onCategoryChange={setActiveCategory} />

      <section className="px-4 pb-10 pt-3 sm:px-6">
        {filteredVideos.length > 0 ? (
          <VideoGrid videos={filteredVideos} />
        ) : (
          <p className="flex min-h-[300px] items-center justify-center text-sm text-muted-foreground">
            {query ? `No results for “${query}”.` : "No videos found in this category."}
          </p>
        )}
      </section>
    </>
  );
}
