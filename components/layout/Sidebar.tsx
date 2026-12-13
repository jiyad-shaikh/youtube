
"use client";

import {
  Home,
  Clapperboard,
  PlaySquare,
  UserRound,
  History,
  ListVideo,
  Clock,
  ThumbsUp,
  ChevronDown,
  Flame,
  Music2,
  Radio,
  Gamepad2,
  Trophy,
  ShoppingBag,
  Film,
  Podcast,
} from "lucide-react";

import { Button } from "@/components/ui/button";

interface SidebarProps {
  isExpanded: boolean;
}

const mainLinks = [
  { label: "Home", icon: Home },
  { label: "Shorts", icon: Clapperboard },
  { label: "Subscriptions", icon: PlaySquare },
];

const personalLinks = [
  { label: "History", icon: History },
  { label: "Playlists", icon: ListVideo },
  { label: "Your videos", icon: PlaySquare },
  { label: "Watch later", icon: Clock },
  { label: "Liked videos", icon: ThumbsUp },
];

const exploreLinks = [
  { label: "Trending", icon: Flame },
  { label: "Music", icon: Music2 },
  { label: "Live", icon: Radio },
  { label: "Gaming", icon: Gamepad2 },
  { label: "Sports", icon: Trophy },
  { label: "Shopping", icon: ShoppingBag },
  { label: "Movies & TV", icon: Film },
  { label: "Podcasts", icon: Podcast },
];

export default function Sidebar({ isExpanded }: SidebarProps) {
  return (
    <aside
      className={`fixed left-0 top-16 z-40 h-[calc(100vh-4rem)] overflow-y-auto bg-white px-2 py-3 text-black transition-all duration-200 dark:bg-[#0f0f0f] dark:text-white ${
        isExpanded ? "w-60" : "w-[72px]"
      }`}
    >
      <nav className="flex flex-col gap-1">

        {/* MAIN NAVIGATION */}
        {mainLinks.map((item) => {
          const Icon = item.icon;
          const isActive = item.label === "Home";

          return (
            <Button
              key={item.label}
              variant="ghost"
              className={`h-11 w-full justify-start gap-5 rounded-lg ${
                !isExpanded ? "flex-col gap-1 h-[68px]" : "px-3"
              } ${
                isActive
                  ? "bg-gray-100 font-semibold dark:bg-[#272727]"
                  : ""
              }`}
            >
              <Icon size={22} className="shrink-0" />

              {isExpanded && (
                <span className="text-sm font-normal">
                  {item.label}
                </span>
              )}

              {!isExpanded && (
                <span className="text-[10px]">
                  {item.label}
                </span>
              )}
            </Button>
          );
        })}

        {/* EXPANDED SECTIONS */}
        {isExpanded && (
          <>
            <div className="my-3 border-t border-gray-200 dark:border-[#303030]" />

            {/* YOU SECTION */}
            <Button
              variant="ghost"
              className="h-10 justify-between rounded-lg px-3 text-base font-semibold"
            >
              <span className="flex items-center gap-2">
                <UserRound size={21} />
                You
              </span>
              <ChevronDown size={17} />
            </Button>

            {personalLinks.map((item) => {
              const Icon = item.icon;

              return (
                <Button
                  key={item.label}
                  variant="ghost"
                  className="h-10 justify-start gap-5 rounded-lg px-3"
                >
                  <Icon size={21} />
                  <span className="text-sm font-normal">
                    {item.label}
                  </span>
                </Button>
              );
            })}

            <div className="my-3 border-t border-gray-200 dark:border-[#303030]" />

            {/* SUBSCRIPTIONS */}
            <h3 className="px-3 py-2 text-base font-semibold">
              Subscriptions
            </h3>

            <p className="px-3 py-3 text-xs text-muted-foreground">
              Your subscribed channels will appear here.
            </p>

            <div className="my-3 border-t border-gray-200 dark:border-[#303030]" />

            {/* EXPLORE */}
            <h3 className="px-3 py-2 text-base font-semibold">
              Explore
            </h3>

            {exploreLinks.map((item) => {
              const Icon = item.icon;

              return (
                <Button
                  key={item.label}
                  variant="ghost"
                  className="h-10 justify-start gap-5 rounded-lg px-3"
                >
                  <Icon size={21} />
                  <span className="text-sm font-normal">
                    {item.label}
                  </span>
                </Button>
              );
            })}
          </>
        )}

      </nav>
    </aside>
  );
}