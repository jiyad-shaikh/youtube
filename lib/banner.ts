const BANNERS = [
  "from-rose-500 to-orange-400",
  "from-emerald-500 to-teal-400",
  "from-sky-500 to-indigo-500",
  "from-violet-500 to-fuchsia-500",
  "from-amber-500 to-red-500",
  "from-lime-500 to-emerald-500",
  "from-cyan-500 to-blue-600",
  "from-pink-500 to-purple-600",
];

/** Gradient classes for a channel banner, picked by position. */
export const bannerFor = (index: number) => BANNERS[Math.max(index, 0) % BANNERS.length];

