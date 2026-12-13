
import WatchPage from "@/components/watch/watch-page";
import { Suspense } from "react";

interface PageProps {
  params: Promise<{
    videoId: string;
  }>;
}

export default function Page({ params }: PageProps) {
  return (
    <Suspense fallback={<div>Loading video...</div>}>
      <WatchContent params={params} />
    </Suspense>
  );
}

async function WatchContent({ params }: PageProps) {
  const { videoId } = await params;

  return <WatchPage videoId={videoId} />;
}