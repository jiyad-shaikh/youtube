import type { Metadata } from "next";

import MyChannelPage from "@/components/channel/my-channel-page";

export const metadata: Metadata = { title: "Your channel" };

export default function Page() {
  return <MyChannelPage />;
}
