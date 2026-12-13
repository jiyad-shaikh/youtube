
"use client";

const categories = [
  "All",
  "Music",
  "Gaming",
  "Live",
  "Mixes",
  "Podcasts",
  "News",
  "Sports",
  "Cricket",
  "Recently uploaded",
  "Watched",
  "New to you",
  "Technology",
  "Comedy",
  "Education",
];

interface CategoryBarProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export default function CategoryBar({
  activeCategory,
  onCategoryChange,
}: CategoryBarProps) {
  return (
    <div className="sticky top-16 z-30 w-full bg-white px-4 py-3 dark:bg-[#0f0f0f]">
      <div className="flex items-center gap-3 overflow-x-auto scrollbar-hide">

        {categories.map((category) => {
          const isActive = activeCategory === category;

          return (
            <button
              key={category}
              onClick={() => onCategoryChange(category)}
              className={`shrink-0 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-black text-white dark:bg-white dark:text-black"
                  : "bg-gray-100 text-black hover:bg-gray-200 dark:bg-[#272727] dark:text-white dark:hover:bg-[#3f3f3f]"
              }`}
            >
              {category}
            </button>
          );
        })}

      </div>
    </div>
  );
}