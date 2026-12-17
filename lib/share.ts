export type ShareResult = "shared" | "copied" | "failed";

/** Uses the native share sheet when available, otherwise copies the link. */
export async function shareLink(title: string, url: string): Promise<ShareResult> {
  try {
    if (navigator.share) {
      await navigator.share({ title, url });
      return "shared";
    }
    await navigator.clipboard.writeText(url);
    return "copied";
  } catch {
    // User dismissed the share sheet, or clipboard is blocked.
    return "failed";
  }
}
