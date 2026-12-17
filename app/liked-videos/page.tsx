import type { Metadata } from "next";

import { LikedVideosView } from "@/components/library/library-views";

export const metadata: Metadata = { title: "Liked videos" };

export default function Page() {
  return <LikedVideosView />;
}
