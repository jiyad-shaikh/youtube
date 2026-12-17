import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-3 px-4 text-center">
      <h1 className="text-2xl font-semibold">Page not found</h1>
      <p className="text-sm text-muted-foreground">
        This page or video doesn&apos;t exist or may have been removed.
      </p>
      <Link href="/" className="text-sm font-medium underline">
        Back to Home
      </Link>
    </div>
  );
}
