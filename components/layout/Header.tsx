"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { useRequireChannel } from "@/components/channel/channel-provider";
import { USER, useMyChannel } from "@/lib/channels";
import { Bell, LogOut, Menu, Mic, Plus, Search, Settings, User, Video } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

function YouTubeLogo() {
  return (
    <svg viewBox="0 0 256 180" xmlns="http://www.w3.org/2000/svg" className="h-6 w-8 shrink-0" aria-hidden>
      <path
        fill="#FF0033"
        d="M250.3 28.3a32 32 0 0 0-22.6-22.6C207.8 0 128 0 128 0S48.2 0 28.3 5.7A32 32 0 0 0 5.7 28.3C0 48.2 0 90 0 90s0 41.8 5.7 61.7a32 32 0 0 0 22.6 22.6C48.2 180 128 180 128 180s79.8 0 99.7-5.7a32 32 0 0 0 22.6-22.6C256 131.8 256 90 256 90s0-41.8-5.7-61.7Z"
      />
      <path fill="white" d="m102 128.6 66-38.6-66-38.6v77.2Z" />
    </svg>
  );
}

const softButton = "rounded-full bg-secondary hover:bg-accent";

export default function Header({ onMenuClick }: { onMenuClick: () => void }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const requireChannel = useRequireChannel();
  const myChannel = useMyChannel();

  const goToMyChannel = () => requireChannel(() => router.push("/channel/me"));
  const displayName = myChannel?.name ?? USER.name;
  const displayHandle = myChannel?.handle ?? USER.handle;

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const q = query.trim();
    router.push(q ? `/?q=${encodeURIComponent(q)}` : "/");
  };

  return (
    <header className="fixed top-0 z-50 flex h-16 w-full items-center justify-between bg-background px-4">
      {/* LEFT */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="rounded-full" aria-label="Toggle sidebar" onClick={onMenuClick}>
          <Menu size={23} />
        </Button>

        <Link href="/" className="flex items-center gap-1" aria-label="YouTube home">
          <YouTubeLogo />
          <span className="text-xl font-bold tracking-tighter">YouTube</span>
          <span className="self-start text-[10px] text-muted-foreground">IN</span>
        </Link>
      </div>

      {/* CENTER */}
      <div className="hidden max-w-[650px] flex-1 items-center gap-4 px-6 md:flex">
        <form onSubmit={handleSearch} role="search" className="flex h-10 flex-1 overflow-hidden rounded-full border">
          <Input
            type="search"
            placeholder="Search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="h-full rounded-none border-0 bg-transparent px-5 shadow-none focus-visible:ring-0 dark:bg-transparent"
          />
          <Button
            type="submit"
            variant="ghost"
            size="icon"
            aria-label="Search"
            className="h-full w-16 shrink-0 rounded-none border-l bg-secondary hover:bg-accent"
          >
            <Search size={21} />
          </Button>
        </form>

        <Button variant="ghost" size="icon" aria-label="Voice search" className={softButton}>
          <Mic size={20} />
        </Button>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-2 sm:gap-4">
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button variant="ghost" className={`${softButton} px-3`}>
                <Plus size={21} />
                <span className="hidden sm:inline">Create</span>
              </Button>
            }
          />
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={goToMyChannel}>
              <Video size={16} />
              Upload video
            </DropdownMenuItem>
            <DropdownMenuItem onClick={goToMyChannel}>
              <Video size={16} />
              Go live
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <Button variant="ghost" size="icon" aria-label="Notifications" className="rounded-full">
          <Bell size={22} />
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button variant="ghost" size="icon" aria-label="User profile" className="rounded-full">
                <Avatar>
                  <AvatarFallback className="bg-blue-600 font-semibold text-white">{displayName[0].toUpperCase()}</AvatarFallback>
                </Avatar>
              </Button>
            }
          />
          <DropdownMenuContent align="end" className="w-56">
            <div className="px-2 py-2">
              <p className="font-semibold">{displayName}</p>
              <p className="text-xs text-muted-foreground">{displayHandle}</p>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={goToMyChannel}>
              <User size={16} />
              {myChannel ? "Your channel" : "Create a channel"}
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings size={16} />
              Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <LogOut size={16} />
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
