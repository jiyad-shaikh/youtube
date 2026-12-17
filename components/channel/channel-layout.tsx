"use client";

import { useState } from "react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

interface ChannelLayoutProps {
  banner: string;
  name: string;
  avatar: string;
  /** Line under the name, e.g. handle · subscribers · videos. */
  stats: React.ReactNode;
  description?: string;
  action?: React.ReactNode;
  tabs: { id: string; label: string; content: React.ReactNode }[];
}

/** Shared layout for other channels and the user's own channel. */
export default function ChannelLayout({ banner, name, avatar, stats, description, action, tabs }: ChannelLayoutProps) {
  const [activeId, setActiveId] = useState(tabs[0].id);
  const active = tabs.find((tab) => tab.id === activeId) ?? tabs[0];

  return (
    <div className="mx-auto max-w-[1284px] px-4 pb-10 sm:px-6">
      <div className={cn("h-28 rounded-xl bg-gradient-to-r sm:h-40", banner)} aria-hidden />

      <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center">
        <Avatar className="size-20 text-3xl sm:size-32 sm:text-5xl">
          <AvatarFallback className="bg-muted font-semibold">{avatar}</AvatarFallback>
        </Avatar>

        <div className="min-w-0 flex-1">
          <h1 className="text-2xl font-bold sm:text-4xl">{name}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{stats}</p>
          {description && <p className="mt-2 line-clamp-2 max-w-2xl text-sm text-muted-foreground">{description}</p>}
          {action && <div className="mt-4">{action}</div>}
        </div>
      </div>

      <div role="tablist" className="mt-6 flex gap-6 border-b">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            aria-selected={tab.id === active.id}
            onClick={() => setActiveId(tab.id)}
            className={cn(
              "-mb-px border-b-2 py-3 text-sm font-medium transition-colors",
              tab.id === active.id
                ? "border-foreground"
                : "border-transparent text-muted-foreground hover:text-foreground"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div role="tabpanel" className="pt-6">
        {active.content}
      </div>
    </div>
  );
}
