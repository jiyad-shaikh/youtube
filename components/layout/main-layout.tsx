"use client";

import { useCallback, useState } from "react";

import { ChannelProvider } from "@/components/channel/channel-provider";
import Header from "@/components/layout/header";
import Sidebar from "@/components/layout/sidebar";
import { cn } from "@/lib/utils";

const DESKTOP_QUERY = "(min-width: 768px)";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  // Desktop: expanded sidebar vs. icon rail. Mobile: hidden vs. overlay drawer.
  const [isExpanded, setIsExpanded] = useState(true);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const toggleSidebar = useCallback(() => {
    if (window.matchMedia(DESKTOP_QUERY).matches) {
      setIsExpanded((value) => !value);
    } else {
      setIsMobileOpen((value) => !value);
    }
  }, []);

  const closeMobileSidebar = useCallback(() => setIsMobileOpen(false), []);

  return (
    <ChannelProvider>
      <Header onMenuClick={toggleSidebar} />

      <Sidebar
        isExpanded={isExpanded}
        isMobileOpen={isMobileOpen}
        onNavigate={closeMobileSidebar}
      />

      {isMobileOpen && (
        <div
          className="fixed inset-0 top-16 z-30 bg-black/50 md:hidden"
          onClick={closeMobileSidebar}
          aria-hidden
        />
      )}

      <main
        className={cn(
          "min-h-screen pt-16 transition-[margin] duration-200",
          isExpanded ? "md:ml-60" : "md:ml-[72px]"
        )}
      >
        {children}
      </main>
    </ChannelProvider>
  );
}
