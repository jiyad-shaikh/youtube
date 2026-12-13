
"use client";

import { useState } from "react";

import CategoryBar from "@/components/home/category-bar";
import VideoCard from "@/components/video/video-card";

import { videos } from "@/data/video";

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredVideos =
    activeCategory === "All"
      ? videos
      : videos.filter(
          (video) => video.category === activeCategory
        );

  return (
    <div className="min-h-screen bg-white dark:bg-[#0f0f0f]">

      {/* CATEGORY FILTER */}
      <CategoryBar
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      {/* VIDEO GRID */}
      <section className="px-4 pb-10 pt-3 sm:px-6">

        {filteredVideos.length > 0 ? (
          <div className="grid grid-cols-1 gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
            {filteredVideos.map((video) => (
              <VideoCard
                key={video.id}
                video={video}
              />
            ))}
          </div>
        ) : (
          <div className="flex min-h-[300px] items-center justify-center">
            <p className="text-sm text-gray-500">
              No videos found in this category.
            </p>
          </div>
        )}

      </section>

    </div>
  );
}