"use client";

import Link from "next/link";
import { useEffect, useSyncExternalStore } from "react";

const KEYS = ["code", "sb_flow_id", "error", "error_code", "error_description"] as const;

type Result = { kind: "waiting" } | { kind: "none" } | { kind: "ok"; link: string } | { kind: "error"; link: string; message: string };

function read(): Result {
  const all = new URLSearchParams(window.location.search);
  new URLSearchParams(window.location.hash.replace(/^#/, "")).forEach((v, k) => { if (!all.has(k)) all.set(k, v); });
  const out = new URLSearchParams();
  for (const k of KEYS) {
    const v = all.get(k);
    if (v) out.set(k, v.slice(0, 400));
  }
  const link = `ridgeline://auth?${out.toString()}`;
  if (out.get("error")) {
    const cancelled = out.get("error") === "access_denied" && !out.get("error_code");
    return { kind: "error", link, message: cancelled ? "Google sign-in was cancelled." : out.get("error_description") || "Google sign-in didn't finish." };
  }
  return out.get("code") ? { kind: "ok", link } : { kind: "none" };
}

const WAITING: Result = { kind: "waiting" };
let cached: Result | null = null;
// Read once: after it is read, the code is taken out of the address bar.
const snapshot = () => (cached ??= read());
const serverSnapshot = () => WAITING;
const subscribe = () => () => {};

export function SignedIn() {
  const r = useSyncExternalStore(subscribe, snapshot, serverSnapshot);

  useEffect(() => {
    // Take the one-time code out of the address bar and history, then hand it to the app.
    if (r.kind === "ok" || r.kind === "error") {
      window.history.replaceState(null, "", window.location.pathname);
      window.location.href = r.link;
    }
  }, [r]);

  return (
    <main className="rl-return">
      <div className="rl-return-card" role="status" aria-live="polite">
        <p className="rl-return-brand"><span aria-hidden="true">▲</span> Ridgeline Typing</p>
        {r.kind === "waiting" && <h1>One moment…</h1>}
        {r.kind === "ok" && <>
          <h1>You&apos;re signed in.</h1>
          <p>Returning you to Ridgeline Typing. If your browser asks, choose <b>Open Ridgeline Typing</b>.</p>
          <a className="button rl-button" href={r.link}>Open Ridgeline Typing</a>
          <p className="rl-return-small">Once the app opens, you can close this tab. Nothing happened? Make sure Ridgeline Typing 1.6 or later is installed, then press the button above.</p>
        </>}
        {r.kind === "error" && <>
          <h1>Sign-in didn&apos;t finish.</h1>
          <p>{r.message}</p>
          <a className="button rl-button" href={r.link}>Back to Ridgeline Typing</a>
          <p className="rl-return-small">In the app, you can try again or sign in with an email code instead.</p>
        </>}
        {r.kind === "none" && <>
          <h1>Nothing to finish here.</h1>
          <p>This page completes Google sign-in for the Ridgeline Typing app. Start signing in from the app&apos;s Account screen.</p>
          <Link className="button rl-button" href="/ridgeline-typing">About Ridgeline Typing</Link>
        </>}
        <p className="rl-return-small"><Link href="/ridgeline-typing/privacy">Privacy policy</Link></p>
      </div>
    </main>
  );
}
