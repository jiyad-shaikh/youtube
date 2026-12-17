import type { Metadata } from "next";
import "./globals.css";

import MainLayout from "@/components/layout/main-layout";

export const metadata: Metadata = {
  title: { default: "YouTube Clone", template: "%s · YouTube Clone" },
  description: "A YouTube-inspired video streaming platform",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <MainLayout>{children}</MainLayout>
      </body>
    </html>
  );
}
