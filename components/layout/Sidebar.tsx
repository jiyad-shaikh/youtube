"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Clock, History, Home, ThumbsUp, Users } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { getChannel } from "@/data/channels";
import { useSubscriptions } from "@/lib/channels";
import { cn } from "@/lib/utils";

interface SidebarProps {
  isExpanded: boolean;
  isMobileOpen: boolean;
  onNavigate: () => void;
}

const mainLinks = [
  { label: "Home", href: "/", icon: Home },
  { label: "Subscriptions", href: "/subscriptions", icon: Users },
];

const personalLinks = [
  { label: "History", href: "/history", icon: History },
  { label: "Watch later", href: "/watch-later", icon: Clock },
  { label: "Liked videos", href: "/liked-videos", icon: ThumbsUp },
];

export default function Sidebar({ isExpanded, isMobileOpen, onNavigate }: SidebarProps) {
  const pathname = usePathname();
  const subscribedChannels = useSubscriptions()
    .flatMap(({ channelId }) => getChannel(channelId) ?? [])
    .slice(0, 8);

  const renderLinks = (links: typeof personalLinks) =>
    links.map(({ label, href, icon: Icon }) => {
      const active = href === "/" ? pathname === "/" : pathname.startsWith(href);

      return (
        <Link
          key={href}
          href={href}
          onClick={onNavigate}
          title={!isExpanded ? label : undefined}
          aria-label={label}
          aria-current={active ? "page" : undefined}
          className={cn(
            "flex h-10 w-full items-center rounded-lg transition-colors hover:bg-muted",
            isExpanded ? "gap-6 px-3" : "md:justify-center md:px-0 gap-6 px-3",
            active && "bg-muted font-medium"
          )}
        >
          <Icon className="h-[22px] w-[22px] shrink-0" strokeWidth={1.8} />
          <span className={cn("truncate text-sm", !isExpanded && "md:hidden")}>
            {label}
          </span>
        </Link>
      );
    });

  return (
    <aside
      className={cn(
        "fixed left-0 top-16 z-40 h-[calc(100vh-4rem)] overflow-y-auto overflow-x-hidden",
        "bg-background transition-[width,transform] duration-200 ease-in-out scrollbar-hide",
        "w-60 -translate-x-full md:translate-x-0",
        isMobileOpen && "translate-x-0",
        !isExpanded && "md:w-[72px]"
      )}
    >
      <nav className="px-3 py-3">
        <div className="space-y-1">{renderLinks(mainLinks)}</div>

        <div className={cn("my-3 border-t", !isExpanded && "md:hidden")} />

        <div className="space-y-1">
          <h3 className={cn("px-3 pb-2 pt-1 text-base font-semibold", !isExpanded && "md:hidden")}>
            You
          </h3>
          {renderLinks(personalLinks)}
        </div>

        {subscribedChannels.length > 0 && (
          <>
            <div className={cn("my-3 border-t", !isExpanded && "md:hidden")} />
            <div className={cn("space-y-1", !isExpanded && "md:hidden")}>
              <h3 className="px-3 pb-2 pt-1 text-base font-semibold">Subscriptions</h3>
              {subscribedChannels.map((channel) => (
                <Link
                  key={channel.id}
                  href={`/channel/${channel.id}`}
                  onClick={onNavigate}
                  className={cn(
                    "flex h-10 items-center gap-4 rounded-lg px-3 text-sm transition-colors hover:bg-muted",
                    pathname === `/channel/${channel.id}` && "bg-muted font-medium"
                  )}
                >
                  <Avatar size="sm">
                    <AvatarFallback className="bg-muted text-xs">{channel.avatar}</AvatarFallback>
                  </Avatar>
                  <span className="truncate">{channel.name}</span>
                </Link>
              ))}
            </div>
          </>
        )}

        <p className={cn("mt-6 px-3 text-xs text-muted-foreground", !isExpanded && "md:hidden")}>
          © 2026 YouTube Clone
        </p>
      </nav>
    </aside>
  );
}
