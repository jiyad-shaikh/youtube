
export interface Video {
  id: number;
  title: string;
  thumbnail: string;
  duration: string;
  channelName: string;
  channelAvatar: string;
  views: string;
  uploadedAt: string;
  category: string;

  // Watch page details
  description?: string;
  subscribers?: string;
  likes?: string;
  videoUrl?: string;
}

export const videos: Video[] = [
  {
    id: 1,
    title: "How I Would Learn Web Development If I Could Start Again",
    thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800",
    duration: "18:42",
    channelName: "Code With Harry",
    channelAvatar: "H",
    views: "1.2M views",
    uploadedAt: "2 days ago",
    category: "Technology",
    description:
      "In this video, I share my approach to learning web development from scratch, including the best resources and strategies to become a proficient web developer.",
    subscribers: "500K",
    likes: "100K",
    videoUrl: "https://www.youtube.com/watch?v=example1",
  },
  {
    id: 2,
    title: "The Most Beautiful Places on Earth - 4K Cinematic Film",
    thumbnail: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800",
    duration: "24:16",
    channelName: "Nature Cinematics",
    channelAvatar: "N",
    views: "850K views",
    uploadedAt: "1 week ago",
    category: "Mixes",
    description:
      "Experience the breathtaking beauty of our planet with this stunning 4K cinematic film showcasing the most picturesque locations on Earth.",
    subscribers: "300K",
    likes: "50K",
    videoUrl: "https://www.youtube.com/watch?v=example2",
  },
  {
    id: 3,
    title: "Building a Full Stack Application With Next.js",
    thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800",
    duration: "32:08",
    channelName: "Web Dev Simplified",
    channelAvatar: "W",
    views: "420K views",
    uploadedAt: "3 days ago",
    category: "Technology",
    description:
      "In this video, I demonstrate how to build a full stack application using Next.js, covering everything from setup to deployment.",
    subscribers: "200K",
    likes: "30K",
    videoUrl: "https://www.youtube.com/watch?v=example3",
  },
  {
    id: 4,
    title: "Lofi Hip Hop Radio - Beats to Relax and Study",
    thumbnail: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=800",
    duration: "LIVE",
    channelName: "Lofi Girl",
    channelAvatar: "L",
    views: "32K watching",
    uploadedAt: "Live",
    category: "Music",
    description:
      "Relax and focus with this curated selection of lofi hip hop beats, perfect for studying or unwinding.",
    subscribers: "100K",
    likes: "20K",
    videoUrl: "https://www.youtube.com/watch?v=example4",
  },
  {
    id: 5,
    title: "Minecraft Survival: Building My Dream House",
    thumbnail: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800",
    duration: "42:15",
    channelName: "Gaming World",
    channelAvatar: "G",
    views: "2.1M views",
    uploadedAt: "5 days ago",
    category: "Gaming",
    description:
      "Join me on an exciting Minecraft adventure as I build my dream house from the ground up.",
    subscribers: "150K",
    likes: "40K",
    videoUrl: "https://www.youtube.com/watch?v=example5",
  },
  {
    id: 6,
    title: "The Ultimate Workout Routine for Beginners",
    thumbnail: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800",
    duration: "15:30",
    channelName: "Fitness Zone",
    channelAvatar: "F",
    views: "760K views",
    uploadedAt: "1 month ago",
    category: "Sports",
    description:
      "Learn the fundamentals of fitness and exercise with this comprehensive workout routine designed for beginners.",
    subscribers: "400K",
    likes: "60K",
    videoUrl: "https://www.youtube.com/watch?v=example6",
  },
  {
    id: 7,
    title: "Understanding Artificial Intelligence in 15 Minutes",
    thumbnail: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800",
    duration: "15:12",
    channelName: "AI Explained",
    channelAvatar: "A",
    views: "980K views",
    uploadedAt: "4 days ago",
    category: "Technology",
    description:
      "Dive into the world of artificial intelligence and discover how it's shaping our future.",
    subscribers: "600K",
    likes: "80K",
    videoUrl: "https://www.youtube.com/watch?v=example7",
  },
  {
    id: 8,
    title: "Best Moments From The Latest Cricket Match",
    thumbnail: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800",
    duration: "12:45",
    channelName: "Cricket Central",
    channelAvatar: "C",
    views: "3.4M views",
    uploadedAt: "1 day ago",
    category: "Cricket",
    description:
      "Relive the most exciting moments from the latest cricket match with this highlight reel.",
    subscribers: "200K",
    likes: "40K",
    videoUrl: "https://www.youtube.com/watch?v=example8",
  },
];