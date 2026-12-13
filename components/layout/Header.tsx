
"use client";

import { useState } from "react";
import Link from "next/link";

import {
  Menu,
  Search,
  Mic,
  Plus,
  Bell,
  Video,
  User,
  Settings,
  LogOut,
} from "lucide-react";

import {
  Avatar,
  AvatarFallback,
} from "@/components/ui/avatar";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

function YouTubeLogo() {
  return (
    <svg
      viewBox="0 0 256 180"
      xmlns="http://www.w3.org/2000/svg"
      className="h-6 w-8 shrink-0"
      aria-label="YouTube"
      role="img"
    >
      <path
        fill="#FF0033"
        d="M250.3 28.3a32 32 0 0 0-22.6-22.6C207.8 0 128 0 128 0S48.2 0 28.3 5.7A32 32 0 0 0 5.7 28.3C0 48.2 0 90 0 90s0 41.8 5.7 61.7a32 32 0 0 0 22.6 22.6C48.2 180 128 180 128 180s79.8 0 99.7-5.7a32 32 0 0 0 22.6-22.6C256 131.8 256 90 256 90s0-41.8-5.7-61.7Z"
      />
      <path
        fill="white"
        d="m102 128.6 66-38.6-66-38.6v77.2Z"
      />
    </svg>
  );
}

interface HeaderProps {
  onMenuClick: () => void;
}

export default function Header({ onMenuClick }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!searchQuery.trim()) return;

    console.log("Searching:", searchQuery);
  };

  return (
    <header className="fixed top-0 z-50 flex h-16 w-full items-center justify-between bg-white px-4 text-black dark:bg-[#0f0f0f] dark:text-white">

      {/* LEFT SECTION */}
      <div className="flex items-center gap-4">

        <Button
          variant="ghost"
          size="icon"
          className="rounded-full"
          aria-label="Open sidebar"
          onClick={onMenuClick}
        >
          <Menu size={23} />
        </Button>

        <Link href="/" className="flex items-center gap-1">
          <YouTubeLogo />

          <span className="text-xl font-bold tracking-tighter">
            YouTube
          </span>

          <span className="self-start text-[10px] text-gray-500">
            IN
          </span>
        </Link>

      </div>

      {/* CENTER SECTION */}
      <div className="hidden max-w-[650px] flex-1 items-center gap-4 px-6 md:flex">

        <form
          onSubmit={handleSearch}
          className="flex h-10 flex-1 overflow-hidden rounded-full border border-gray-300 dark:border-[#303030]"
        >

          <Input
            type="text"
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-full rounded-none border-0 bg-transparent px-5 shadow-none focus-visible:ring-0 dark:bg-transparent"
          />

          <Button
            type="submit"
            variant="ghost"
            size="icon"
            aria-label="Search"
            className="h-full w-16 shrink-0 rounded-none border-l border-gray-300 bg-gray-100 hover:bg-gray-200 dark:border-[#303030] dark:bg-[#222222] dark:hover:bg-[#303030]"
          >
            <Search size={21} />
          </Button>

        </form>

        <Button
          variant="ghost"
          size="icon"
          aria-label="Voice search"
          className="rounded-full bg-gray-100 hover:bg-gray-200 dark:bg-[#222222] dark:hover:bg-[#303030]"
        >
          <Mic size={20} />
        </Button>

      </div>

      {/* RIGHT SECTION */}
      <div className="flex items-center gap-2 sm:gap-4">

        {/* Mobile Search */}
        <Button
          variant="ghost"
          size="icon"
          aria-label="Search"
          className="rounded-full md:hidden"
        >
          <Search size={22} />
        </Button>

        {/* Create Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                variant="ghost"
                className="rounded-full bg-gray-100 px-3 hover:bg-gray-200 dark:bg-[#222222] dark:hover:bg-[#303030]"
              >
                <Plus size={21} />
                <span className="hidden sm:inline">Create</span>
              </Button>
            }
          />

          <DropdownMenuContent align="end">
            <DropdownMenuItem>
              <Video size={16} />
              Upload video
            </DropdownMenuItem>

            <DropdownMenuItem>
              <Video size={16} />
              Go live
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Notifications */}
        <Button
          variant="ghost"
          size="icon"
          aria-label="Notifications"
          className="rounded-full"
        >
          <Bell size={22} />
        </Button>

        {/* Profile Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                aria-label="User profile"
                className="rounded-full"
              >
                <Avatar size="default">
                  <AvatarFallback className="bg-blue-600 font-semibold text-white">
                    J
                  </AvatarFallback>
                </Avatar>
              </Button>
            }
          />

          <DropdownMenuContent align="end" className="w-56">

            <div className="px-2 py-2">
              <p className="font-semibold">Jiyad Shaikh</p>
              <p className="text-xs text-muted-foreground">
                @jiyad-shaikh
              </p>
            </div>

            <DropdownMenuSeparator />

            <DropdownMenuItem>
              <User size={16} />
              Your channel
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
