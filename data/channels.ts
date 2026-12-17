import { videos, type Video } from "@/data/videos";

export interface Channel {
  id: string;
  name: string;
  avatar: string;
  handle: string;
  description: string;
  /** Base subscriber count (a user's own subscription adds 1 on top). */
  subscribers: number;
}

export const channels: Channel[] = [
  { id: "code-with-harry", name: "Code With Harry", avatar: "H", handle: "@codewithharry", subscribers: 500312, description: "Web development and programming tutorials for beginners and professionals." },
  { id: "nature-cinematics", name: "Nature Cinematics", avatar: "N", handle: "@naturecinematics", subscribers: 300487, description: "Cinematic films that capture the most beautiful places on Earth." },
  { id: "web-dev-simplified", name: "Web Dev Simplified", avatar: "W", handle: "@webdevsimplified", subscribers: 200954, description: "Simple, practical explanations of modern web development." },
  { id: "lofi-girl", name: "Lofi Girl", avatar: "L", handle: "@lofigirl", subscribers: 100276, description: "Lofi hip hop beats to relax, study and focus to." },
  { id: "gaming-world", name: "Gaming World", avatar: "G", handle: "@gamingworld", subscribers: 150623, description: "Survival worlds, builds and gaming adventures." },
  { id: "fitness-zone", name: "Fitness Zone", avatar: "F", handle: "@fitnesszone", subscribers: 400118, description: "Workouts and fitness advice for every level." },
  { id: "ai-explained", name: "AI Explained", avatar: "A", handle: "@aiexplained", subscribers: 600742, description: "Artificial intelligence and machine learning, explained clearly." },
  { id: "cricket-central", name: "Cricket Central", avatar: "C", handle: "@cricketcentral", subscribers: 200391, description: "Highlights, analysis and the best moments from world cricket." },
];

const channelsById = new Map(channels.map((channel) => [channel.id, channel]));

export function getChannel(id: string): Channel | undefined {
  return channelsById.get(id);
}

export function getChannelVideos(channelId: string): Video[] {
  return videos.filter((video) => video.channelId === channelId);
}
