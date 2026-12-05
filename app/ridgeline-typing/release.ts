// The installer for the current version ships with the site itself, under public/downloads/, so the
// download button always works and downloads straight from www.arshad-khan.com.
// Ridgeline's Windows app also updates itself from a small public feed (latest.json) in a Neon storage
// bucket. When a newer version is published there, this page switches to it within five minutes,
// with no portfolio change or redeploy needed.
export const feedUrl =
  "https://br-quiet-thunder-biwrhuf6.storage.c-5.ap-southeast-1.aws.neon.tech/releases/win/latest.json";

export const bundledInstaller = {
  version: "1.3.0",
  url: "/downloads/Ridgeline-Typing-Setup-1.3.0.exe",
  size: 84_301_598,
  sha256: "ea7f8587aee3b31e2658da1abf2f606583cf8b2f90e1ff1560f3949366bf2118",
  notes: "In-app updates: Ridgeline now downloads new versions by itself and updates in place with one click. No uninstalling, and your progress stays.",
  date: "2026-12-05",
};

type Feed = { version?: unknown; url?: unknown; sha256?: unknown; size?: unknown; notes?: unknown; date?: unknown };

export type RidgelineDownload = {
  href: string;
  fileName: string;
  version: string;
  size: string;
  sha256: string;
  notes: string;
  date: string;
};

function describe(raw: typeof bundledInstaller, href: string): RidgelineDownload {
  return {
    href,
    fileName: decodeURIComponent(href.split("/").pop() || "Ridgeline-Typing-Setup.exe"),
    version: `v${raw.version}`,
    size: `${Math.round(raw.size / 1024 ** 2)} MiB`,
    sha256: raw.sha256.toLowerCase(),
    notes: raw.notes.slice(0, 400),
    date: /^\d{4}-\d{2}-\d{2}$/.test(raw.date) ? raw.date : "",
  };
}

export const bundledDownload = describe(bundledInstaller, bundledInstaller.url);

/** Checks the feed the same way the app's own updater does, so the site never links to a file the app would refuse. */
export function parseFeed(raw: Feed | null): RidgelineDownload | null {
  if (!raw || typeof raw !== "object") return null;
  const { version, url, sha256, size, notes, date } = raw;
  if (typeof version !== "string" || !/^\d+\.\d+\.\d+$/.test(version)) return null;
  if (typeof sha256 !== "string" || !/^[a-f\d]{64}$/i.test(sha256)) return null;
  if (typeof size !== "number" || !Number.isSafeInteger(size) || size < 1_000_000 || size > 1_000_000_000) return null;
  let href: URL;
  try {
    href = new URL(String(url), feedUrl);
  } catch {
    return null;
  }
  if (href.protocol !== "https:" || href.origin !== new URL(feedUrl).origin || !/\.exe$/i.test(href.pathname)) return null;
  return describe(
    { version, url: href.toString(), size, sha256, notes: typeof notes === "string" ? notes : "", date: typeof date === "string" ? date : "" },
    href.toString(),
  );
}

const newer = (a: string, b: string) => {
  const [x, y] = [a, b].map((v) => v.replace(/^v/, "").split(".").map(Number));
  for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] > y[i];
  return false;
};

/** The newest installer: a newer published release if there is one, otherwise the one bundled with the site. */
export async function getRidgelineDownload(): Promise<RidgelineDownload> {
  try {
    const response = await fetch(feedUrl, { next: { revalidate: 300 }, signal: AbortSignal.timeout(3500) });
    if (!response.ok) return bundledDownload;
    const published = parseFeed(await response.json());
    return published && newer(published.version, bundledDownload.version) ? published : bundledDownload;
  } catch {
    return bundledDownload;
  }
}
