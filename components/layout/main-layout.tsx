
"use client";

import { useState } from "react";
import Header from "@/components/layout/Header";
import Sidebar from "@/components/layout/Sidebar";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(false);

  return (
    <>
      <Header
        onMenuClick={() =>
          setIsSidebarExpanded((prev) => !prev)
        }
      />

      <Sidebar isExpanded={isSidebarExpanded} />

      <main
        className={`min-h-screen pt-16 transition-all duration-200 ${
          isSidebarExpanded ? "ml-60" : "ml-[72px]"
        }`}
      >
        {children}
      </main>
    </>
  );
}