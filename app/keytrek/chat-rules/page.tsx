import type { Metadata } from "next";
import Link from "next/link";
import { SiteFrame } from "../../site-frame";

export const metadata: Metadata = {
  title: "KeyTrek — Chat rules",
  description: "The rules for chatting in KeyTrek duels, and how to report a message, block somebody or turn the chat off.",
  alternates: { canonical: "/keytrek/chat-rules" },
};

const CONTACT = "arshadrabbanipune@gmail.com";

// The four rules are the same as in the app (ChatRules in src/duel/ChatPanel.tsx).
export default function KeyTrekChatRulesPage() {
  return <SiteFrame><main className="rl-case rl-legal">
    <section className="shell rl-legal-head">
      <Link className="back-link" href="/keytrek">← KEYTREK</Link>
      <p className="eyebrow rl-accent">CHAT RULES</p>
      <h1>Race hard. Be kind.</h1>
      <p className="rl-lede">From version 1.9, two friends can chat in KeyTrek before and after a duel. These rules are also in the app, next to the chat.</p>
    </section>

    <article className="shell rl-legal-body">
      <h2>The rules</h2>
      <ul>
        <li><strong>Be friendly.</strong> Joking about who is faster is fine. Insults and threats aren&apos;t.</li>
        <li><strong>No links.</strong> They can&apos;t be sent in the chat.</li>
        <li><strong>Something not OK?</strong> Report it with the three dots next to the message. A person reads every report.</li>
        <li><strong>Messages don&apos;t stay.</strong> They are deleted after 7 days. A reported one is kept until it has been checked.</li>
      </ul>

      <h2>You are in control</h2>
      <ul>
        <li><strong>Report a message:</strong> click the three dots next to it, then Report.</li>
        <li><strong>Block somebody:</strong> they are no longer your friend and can&apos;t invite you or write to you.</li>
        <li><strong>Turn the chat off:</strong> open Duels in KeyTrek and switch it off. You can still race.</li>
      </ul>
      <p>You can also write to <a href={`mailto:${CONTACT}?subject=KeyTrek%20chat`}>{CONTACT}</a>.</p>

      <p className="rl-legal-foot"><Link className="text-link" href="/keytrek/privacy">Privacy policy ↗</Link></p>
    </article>
  </main></SiteFrame>;
}
