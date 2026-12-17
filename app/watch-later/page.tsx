import type { Metadata } from "next";

import { WatchLaterView } from "@/components/library/library-views";

export const metadata: Metadata = { title: "Watch later" };

export default function Page() {
  return <WatchLaterView />;
}
