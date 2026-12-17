import { cn } from "@/lib/utils";

interface CategoryBarProps {
  categories: string[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export default function CategoryBar({ categories, activeCategory, onCategoryChange }: CategoryBarProps) {
  return (
    <div className="sticky top-16 z-30 w-full bg-background px-4 py-3">
      <div className="flex items-center gap-3 overflow-x-auto scrollbar-hide">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            aria-pressed={category === activeCategory}
            className={cn(
              "shrink-0 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              category === activeCategory
                ? "bg-foreground text-background"
                : "bg-secondary hover:bg-accent"
            )}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}
