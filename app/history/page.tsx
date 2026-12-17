import type { Metadata } from "next";

import { HistoryView } from "@/components/library/library-views";

export const metadata: Metadata = { title: "Watch history" };

export default function Page() {
  return <HistoryView />;
}
