export interface Video {
  id: number;
  title: string;
  thumbnail: string;
  duration: string;
  channelId: string;
  channelName: string;
  channelAvatar: string;
  views: string;
  uploadedAt: string;
  category: string;
  description: string;
  likes: number;
  /** Direct video file (mp4/webm). Replace the sample URLs with your own. */
  videoUrl: string;
}

const SAMPLE = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample";

export const videos: Video[] = [
  {
    id: 1,
    title: "How I Would Learn Web Development If I Could Start Again",
    thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800",
    duration: "18:42",
    channelId: "code-with-harry",
    channelName: "Code With Harry",
    channelAvatar: "H",
    views: "1.2M views",
    uploadedAt: "2 days ago",
    category: "Technology",
    description:
      "In this video, I share my approach to learning web development from scratch, including the best resources and strategies to become a proficient web developer.",
    likes: 103482,
    videoUrl: `${SAMPLE}/BigBuckBunny.mp4`,
  },
  {
    id: 2,
    title: "The Most Beautiful Places on Earth - 4K Cinematic Film",
    thumbnail: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800",
    duration: "24:16",
    channelId: "nature-cinematics",
    channelName: "Nature Cinematics",
    channelAvatar: "N",
    views: "850K views",
    uploadedAt: "1 week ago",
    category: "Mixes",
    description:
      "Experience the breathtaking beauty of our planet with this stunning 4K cinematic film showcasing the most picturesque locations on Earth.",
    likes: 50317,
    videoUrl: `${SAMPLE}/ElephantsDream.mp4`,
  },
  {
    id: 3,
    title: "Building a Full Stack Application With Next.js",
    thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800",
    duration: "32:08",
    channelId: "web-dev-simplified",
    channelName: "Web Dev Simplified",
    channelAvatar: "W",
    views: "420K views",
    uploadedAt: "3 days ago",
    category: "Technology",
    description:
      "In this video, I demonstrate how to build a full stack application using Next.js, covering everything from setup to deployment.",
    likes: 30926,
    videoUrl: `${SAMPLE}/Sintel.mp4`,
  },
  {
    id: 4,
    title: "Lofi Hip Hop Radio - Beats to Relax and Study",
    thumbnail: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=800",
    duration: "LIVE",
    channelId: "lofi-girl",
    channelName: "Lofi Girl",
    channelAvatar: "L",
    views: "32K watching",
    uploadedAt: "Live",
    category: "Music",
    description:
      "Relax and focus with this curated selection of lofi hip hop beats, perfect for studying or unwinding.",
    likes: 20418,
    videoUrl: `${SAMPLE}/ForBiggerBlazes.mp4`,
  },
  {
    id: 5,
    title: "Minecraft Survival: Building My Dream House",
    thumbnail: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800",
    duration: "42:15",
    channelId: "gaming-world",
    channelName: "Gaming World",
    channelAvatar: "G",
    views: "2.1M views",
    uploadedAt: "5 days ago",
    category: "Gaming",
    description:
      "Join me on an exciting Minecraft adventure as I build my dream house from the ground up.",
    likes: 40871,
    videoUrl: `${SAMPLE}/ForBiggerEscapes.mp4`,
  },
  {
    id: 6,
    title: "The Ultimate Workout Routine for Beginners",
    thumbnail: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800",
    duration: "15:30",
    channelId: "fitness-zone",
    channelName: "Fitness Zone",
    channelAvatar: "F",
    views: "760K views",
    uploadedAt: "1 month ago",
    category: "Sports",
    description:
      "Learn the fundamentals of fitness and exercise with this comprehensive workout routine designed for beginners.",
    likes: 60254,
    videoUrl: `${SAMPLE}/ForBiggerFun.mp4`,
  },
  {
    id: 7,
    title: "Understanding Artificial Intelligence in 15 Minutes",
    thumbnail: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800",
    duration: "15:12",
    channelId: "ai-explained",
    channelName: "AI Explained",
    channelAvatar: "A",
    views: "980K views",
    uploadedAt: "4 days ago",
    category: "Technology",
    description:
      "Dive into the world of artificial intelligence and discover how it's shaping our future.",
    likes: 80139,
    videoUrl: `${SAMPLE}/ForBiggerJoyrides.mp4`,
  },
  {
    id: 8,
    title: "Best Moments From The Latest Cricket Match",
    thumbnail: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800",
    duration: "12:45",
    channelId: "cricket-central",
    channelName: "Cricket Central",
    channelAvatar: "C",
    views: "3.4M views",
    uploadedAt: "1 day ago",
    category: "Cricket",
    description:
      "Relive the most exciting moments from the latest cricket match with this highlight reel.",
    likes: 40762,
    videoUrl: `${SAMPLE}/TearsOfSteel.mp4`,
  },
  {
    id: 9,
    title: "Build a Portfolio Website in One Hour",
    thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800",
    duration: "21:05",
    channelId: "code-with-harry",
    channelName: "Code With Harry",
    channelAvatar: "C",
    views: "980K views",
    uploadedAt: "3 weeks ago",
    category: "Technology",
    description:
      "Step by step, we build and deploy a clean developer portfolio from scratch.",
    likes: 45579,
    videoUrl: `${SAMPLE}/ForBiggerMeltdowns.mp4`,
  },
  {
    id: 10,
    title: "Hidden Waterfalls You Have To See",
    thumbnail: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800",
    duration: "16:48",
    channelId: "nature-cinematics",
    channelName: "Nature Cinematics",
    channelAvatar: "N",
    views: "610K views",
    uploadedAt: "2 weeks ago",
    category: "Mixes",
    description:
      "A cinematic tour of the most beautiful waterfalls around the world.",
    likes: 49310,
    videoUrl: `${SAMPLE}/SubaruOutbackOnStreetAndDirt.mp4`,
  },
  {
    id: 11,
    title: "React Hooks Explained Simply",
    thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800",
    duration: "27:30",
    channelId: "web-dev-simplified",
    channelName: "Web Dev Simplified",
    channelAvatar: "W",
    views: "510K views",
    uploadedAt: "1 week ago",
    category: "Technology",
    description:
      "Every important React hook explained with small, practical examples.",
    likes: 53041,
    videoUrl: `${SAMPLE}/VolkswagenGTIReview.mp4`,
  },
  {
    id: 12,
    title: "Jazzy Lofi Beats for Deep Work",
    thumbnail: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=800",
    duration: "58:12",
    channelId: "lofi-girl",
    channelName: "Lofi Girl",
    channelAvatar: "L",
    views: "2.2M views",
    uploadedAt: "1 month ago",
    category: "Music",
    description:
      "An hour of mellow jazz-influenced lofi to help you focus.",
    likes: 56772,
    videoUrl: `${SAMPLE}/WeAreGoingOnBullrun.mp4`,
  },
  {
    id: 13,
    title: "Redstone Tricks Every Player Should Know",
    thumbnail: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800",
    duration: "19:44",
    channelId: "gaming-world",
    channelName: "Gaming World",
    channelAvatar: "G",
    views: "1.4M views",
    uploadedAt: "6 days ago",
    category: "Gaming",
    description:
      "Simple redstone builds that will upgrade your survival world.",
    likes: 60503,
    videoUrl: `${SAMPLE}/WhatCarCanYouGetForAGrand.mp4`,
  },
  {
    id: 14,
    title: "15 Minute Home Workout, No Equipment",
    thumbnail: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800",
    duration: "15:00",
    channelId: "fitness-zone",
    channelName: "Fitness Zone",
    channelAvatar: "F",
    views: "1.1M views",
    uploadedAt: "3 weeks ago",
    category: "Sports",
    description:
      "A full-body routine you can do anywhere, with zero equipment.",
    likes: 64234,
    videoUrl: `${SAMPLE}/ForBiggerBlazes.mp4`,
  },
  {
    id: 15,
    title: "How Machine Learning Models Actually Learn",
    thumbnail: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800",
    duration: "22:19",
    channelId: "ai-explained",
    channelName: "AI Explained",
    channelAvatar: "A",
    views: "870K views",
    uploadedAt: "5 days ago",
    category: "Technology",
    description:
      "A visual walkthrough of training, loss and gradient descent.",
    likes: 67965,
    videoUrl: `${SAMPLE}/ForBiggerEscapes.mp4`,
  },
  {
    id: 16,
    title: "Top 10 Sixes of the Season",
    thumbnail: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800",
    duration: "09:58",
    channelId: "cricket-central",
    channelName: "Cricket Central",
    channelAvatar: "C",
    views: "2.7M views",
    uploadedAt: "3 days ago",
    category: "Cricket",
    description:
      "Ten of the biggest hits from this season, ranked.",
    likes: 71696,
    videoUrl: `${SAMPLE}/ForBiggerFun.mp4`,
  },
];

export const categories = ["All", ...new Set(videos.map((video) => video.category))];

const videosById = new Map(videos.map((video) => [video.id, video]));

export function getVideo(id: number): Video | undefined {
  return videosById.get(id);
}
