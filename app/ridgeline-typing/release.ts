// Ridgeline's Windows app updates itself from a small public feed (latest.json) in a Neon storage bucket.
// This page reads the same feed, so publishing an update for players also updates the download button here.
// No portfolio code change or Vercel deployment is needed for a new release.
export const feedUrl =
  "https://br-quiet-thunder-biwrhuf6.storage.c-5.ap-southeast-1.aws.neon.tech/releases/win/latest.json";

type Feed = { version?: unknown; url?: unknown; sha256?: unknown; size?: unknown; notes?: unknown; date?: unknown };

export type RidgelineDownload =
  | { available: true; href: string; version: string; size: string; sha256: string; notes: string; date: string }
  | { available: false };

/** Checks the feed the same way the app's own updater does, so the site never links to a file the app would refuse. */
export function parseFeed(raw: Feed | null): RidgelineDownload {
  if (!raw || typeof raw !== "object") return { available: false };
  const { version, url, sha256, size, notes, date } = raw;
  if (typeof version !== "string" || !/^\d+\.\d+\.\d+$/.test(version)) return { available: false };
  if (typeof sha256 !== "string" || !/^[a-f\d]{64}$/i.test(sha256)) return { available: false };
  if (typeof size !== "number" || !Number.isSafeInteger(size) || size < 1_000_000 || size > 1_000_000_000) return { available: false };
  let href: URL;
  try {
    href = new URL(String(url), feedUrl);
  } catch {
    return { available: false };
  }
  if (href.protocol !== "https:" || href.origin !== new URL(feedUrl).origin || !/\.exe$/i.test(href.pathname)) {
    return { available: false };
  }
  return {
    available: true,
    href: href.toString(),
    version: `v${version}`,
    size: `${Math.round(size / 1024 ** 2)} MiB`,
    sha256: sha256.toLowerCase(),
    notes: typeof notes === "string" ? notes.slice(0, 400) : "",
    date: typeof date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : "",
  };
}

export async function getRidgelineDownload(): Promise<RidgelineDownload> {
  try {
    const response = await fetch(feedUrl, { next: { revalidate: 300 }, signal: AbortSignal.timeout(3500) });
    if (!response.ok) return { available: false };
    return parseFeed(await response.json());
  } catch {
    return { available: false };
  }
}
