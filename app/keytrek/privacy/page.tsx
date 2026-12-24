import type { Metadata } from "next";
import Link from "next/link";
import { SiteFrame } from "../../site-frame";

export const metadata: Metadata = {
  title: "KeyTrek — Privacy policy",
  description: "What KeyTrek keeps, what your account and duels store, who processes it, and how to delete it.",
  alternates: { canonical: "/keytrek/privacy" },
};

const CONTACT = "arshadrabbanipune@gmail.com";
const UPDATED = "24 December 2026";

export default function KeyTrekPrivacyPage() {
  return <SiteFrame><main className="rl-case rl-legal">
    <section className="shell rl-legal-head">
      <Link className="back-link" href="/keytrek">← KEYTREK</Link>
      <p className="eyebrow rl-accent">PRIVACY POLICY</p>
      <h1>Your typing stays yours.</h1>
      <p className="rl-lede">KeyTrek was called Ridgeline Typing before version 1.6. This page explains what the app keeps on your computer, what your account and duels with friends store online, and how to delete it. Last updated {UPDATED}.</p>
    </section>

    <article className="shell rl-legal-body">
      <h2>In short</h2>
      <ul>
        <li>From version 1.8, KeyTrek starts with a free account. It stores your email address, your KeyTrek progress and basic sign-in records, so your progress can follow you to another computer. Until you sign in, your progress and settings never leave your computer.</li>
        <li>Duels, from version 1.9, are your choice. They start only when you pick a nickname. Your friends see that nickname, never your email address.</li>
        <li>Chat messages are deleted after 7 days. If somebody reports one, a person reads it.</li>
        <li>If you sign in with Google, KeyTrek receives only your name, email address and profile picture link. It never sees your Google password, contacts, files or mail.</li>
        <li>Nothing is sold, used for advertising or used to train AI models.</li>
        <li>You can delete your account and everything saved online at any time, from the app.</li>
      </ul>

      <h2>Who is responsible</h2>
      <p>KeyTrek is made by Arshad Khan, an independent developer in Pune, India. For any privacy question or request, email <a href={`mailto:${CONTACT}?subject=KeyTrek%20privacy`}>{CONTACT}</a>.</p>

      <h2>What stays on your computer</h2>
      <p>Your lessons, results, stars, streaks, badges, settings and custom practice texts are saved in the app&apos;s own folder on your PC. You can export a backup or reset everything from Settings.</p>
      <p>The optional live typing meter counts key presses only as a character, a Backspace or something else. It never records which key you pressed, so no text or password can be rebuilt from it, and its totals never leave your computer, signed in or not.</p>

      <h2>What an account stores</h2>
      <ul>
        <li><strong>Your email address</strong>, to send you sign-in codes and to identify your account.</li>
        <li><strong>If you use Google:</strong> the name, email address and profile picture link that Google shares when you agree on Google&apos;s consent screen. KeyTrek asks Google only for this basic profile (the <code>openid</code>, <code>email</code> and <code>profile</code> permissions). The app shows only your name and email address.</li>
        <li><strong>One copy of your KeyTrek progress</strong>, the same information that is saved on your computer, merged so the best result from each computer is kept.</li>
        <li><strong>Sign-in records</strong>, such as when you signed in, your IP address and the type of device, kept by our sign-in provider to protect your account against misuse.</li>
      </ul>
      <p>KeyTrek uses this information only to sign you in, keep your progress in sync and keep your account secure. Other players never see your email address.</p>

      <h2 id="duels">Duels with friends</h2>
      <p>From version 1.9 you can race a friend and chat before and after the race. If you never pick a nickname, nothing in this section is stored about you. If you do, KeyTrek also stores:</p>
      <ul>
        <li><strong>Your nickname and rank</strong>, whether your chat is on, and when you were last online.</li>
        <li><strong>Your friends</strong>, the people you have blocked, and the duel links you make. A link is deleted after 7 days. If you remove or block a friend, your score together and both nicknames are kept in case you become friends again.</li>
        <li><strong>The result of each race</strong>: when it was, who won, and each player&apos;s time, speed and accuracy.</li>
        <li><strong>Your chat messages</strong>, for 7 days.</li>
        <li><strong>Messages that were reported</strong>: a copy with both nicknames and the time. It is also sent by email to Arshad Khan, who reads every report. The copy in the database is kept until the report has been checked.</li>
      </ul>
      <p>Your friends see your nickname, your rank, whether you are online and your duel wins. The friend you race sees the keys you type in that race, as you type them. At the end the app sends those keys to the server, which works out the result. The keys are not stored. KeyTrek never sends what you type in other programs.</p>
      <p>You can turn chat off, block a friend or report a message at any time. See the <Link href="/keytrek/chat-rules">chat rules</Link>.</p>

      <h2>Information from Google</h2>
      <p>KeyTrek&apos;s use and transfer of information received from Google APIs adheres to the <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noreferrer">Google API Services User Data Policy</a>, including the Limited Use requirements. Information from Google is used only to sign you in and show your name in the app. It is not sold, not used for advertising, not used to train AI models, and not read by people except where needed for security or required by law.</p>

      <h2>Who processes your information</h2>
      <ul>
        <li><strong>Supabase</strong> runs the accounts database and sign-in. Your account and everything about duels are stored on servers in Mumbai, India.</li>
        <li><strong>Our email delivery provider</strong> sends sign-in codes to your email address, and sends reported chat messages to Arshad Khan.</li>
        <li><strong>Cloudflare</strong> serves the page that opens when somebody follows a duel link, and the short page that hands Google sign-in back to KeyTrek 1.6. Like any website, it sees your IP address and browser while a page loads. These pages store nothing about you. From version 1.7, Google sign-in comes straight back to the app on your own computer.</li>
        <li><strong>Google</strong>, only if you choose to sign in with Google or connect it to your account.</li>
      </ul>
      <p>The app also checks for new versions by downloading a small public file. That request contains no personal information beyond what any web request carries, such as your IP address.</p>

      <h2>How it is protected</h2>
      <ul>
        <li>All connections use HTTPS encryption.</li>
        <li>The database only lets each account read and change its own progress. In duels, each player gets only what belongs to them and their friends.</li>
        <li>Sign-in codes are single-use and expire after a few minutes. Google sign-in uses PKCE, so a sign-in link is useless to anyone except the app that started it.</li>
        <li>On Windows, the app keeps your sign-in encrypted with Windows&apos; own data protection, so it can&apos;t be reused if the file is copied to another computer.</li>
      </ul>

      <h2>How long it is kept, and deleting it</h2>
      <p>Your account is kept until you delete it. To delete it, open KeyTrek, go to <strong>Account</strong>, choose <strong>Manage</strong>, then <strong>Delete account</strong>. Your account, your linked Google sign-in, the progress saved online, your nickname, your friends and your chat messages are deleted straight away. Two things stay: race results, without your name, because they are part of your friends&apos; scores, and reported messages until they have been checked. Copies may stay in our provider&apos;s routine backups for a short time, until those backups are replaced. The progress on your computer is not touched. You can also ask for deletion by email.</p>

      <h2>Your rights</h2>
      <p>You can ask to see, correct, export or delete the information an account holds about you, and you can withdraw your consent at any time by deleting your account. These rights include those under India&apos;s Digital Personal Data Protection Act, 2023. Email <a href={`mailto:${CONTACT}?subject=KeyTrek%20privacy%20request`}>{CONTACT}</a> and you will get a reply within 30 days. If you are not satisfied with the answer, you can complain to the Data Protection Board of India.</p>

      <h2>Children</h2>
      <p>If you are under 18, please ask a parent or guardian before you create an account or play duels. Parents can email <a href={`mailto:${CONTACT}?subject=KeyTrek%20privacy`}>{CONTACT}</a> to have a child&apos;s account deleted.</p>

      <h2>Changes to this policy</h2>
      <p>If this policy changes, the date at the top changes too. Important changes will also be announced in the app before they take effect.</p>

      <p className="rl-legal-foot"><Link className="text-link" href="/keytrek">Back to KeyTrek ↗</Link></p>
    </article>
  </main></SiteFrame>;
}
