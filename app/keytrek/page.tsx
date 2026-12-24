import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { SiteFrame } from "../site-frame";
import { getKeyTrekDownload } from "./release";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "KeyTrek — Touch-Typing Tutor for Windows",
  description:
    "Download KeyTrek for Windows: 30 original lessons across six mountain worlds, typing tests, weak-key review, arcade challenges and a live typing meter. Works offline.",
  alternates: { canonical: "/keytrek" },
  openGraph: {
    title: "KeyTrek — Learn to type without looking",
    description: "A touch-typing expedition for Windows by Arshad Khan. Free download, works offline.",
    url: "/keytrek",
    images: [{ url: "/images/keytrek.webp", width: 1280, height: 800, alt: "KeyTrek lesson screen with the on-screen keyboard" }],
  },
};

const worlds = [
  ["01", "Basecamp", "Home row", "Set your posture and learn the home row, where every reach starts and ends."],
  ["02", "Pine Valley", "Top row", "Reach up to the top row while your fingers keep coming home."],
  ["03", "Granite Steps", "Bottom row", "Curl down to the bottom row and complete the alphabet."],
  ["04", "Echo Pass", "Capitals & punctuation", "Capital letters and punctuation turn drills into real writing."],
  ["05", "Cipher Ridge", "Numbers & symbols", "Numbers and symbols, for forms, prices, times and code."],
  ["06", "Summit Run", "Speed & stamina", "Build rhythm, then speed, then stamina, on full real text."],
];

const features = [
  ["Guided lessons", "Coaching tips, key drills, word drills and real sentences. Each lesson has clear pass targets and up to five stars."],
  ["A keyboard that shows the way", "The on-screen keyboard lights the next key in its finger's colour, including which Shift to use. Turn on blank keycaps when you are ready."],
  ["Timed typing tests", "One, two, three or five minutes on original passages, with an optional no-Backspace mode and a record for each length."],
  ["Weak-key review", "A heatmap of the keys you miss most, weighted towards recent practice, with drills generated just for them."],
  ["Arcade challenges", "Rockfall, Rhythm Trail and Ghost Sprint: short games that train speed, evenness and racing your own best."],
  ["Altitude, ranks and streaks", "Earn altitude for accurate typing, climb seven ranks, keep a daily streak and collect seventeen badges."],
  ["Live typing meter", "An optional always-on-top widget shows your real speed in any program, with today's average and best."],
  ["Sync and self-updates", "Your progress is saved to your free account and follows you to any computer. New versions download by themselves and install in place."],
];

const decisions = [
  ["Accuracy before speed", "Altitude grows with accuracy squared, so a fast run full of mistakes earns little. Passing a lesson needs both its accuracy and speed targets."],
  ["Only practise what you've learned", "Generated drills use only the keys taught so far. An automated check runs over every lesson to keep it that way."],
  ["Mistakes you can see", "By default a wrong key is marked and the cursor waits for the right one. A carry-on mode lets confident typists fix errors with Backspace instead."],
];

const steps = [
  ["Download the installer", "Use the button on this page on a Windows 10 or 11 PC. The file is about 80 MB."],
  ["Open it from Downloads", "It installs for your Windows user only, with no administrator rights, and adds Start menu and desktop shortcuts. If Windows shows “Windows protected your PC”, choose More info, then Run anyway."],
  ["Find your starting point", "KeyTrek begins with posture tips and a one-minute baseline check, then suggests where on the map to start."],
  ["Climb a little every day", "Set a daily goal in Settings, and turn on the live typing meter whenever you like. Your progress is saved to your account."],
];

const faqs = [
  ["Is this Ridgeline Typing?", "Yes. Ridgeline Typing became KeyTrek in version 1.6. The app updates itself to the new name, and your progress, settings and live meter carry over."],
  ["Is KeyTrek free?", "Yes. Every lesson, test and challenge is free. From version 1.8, KeyTrek starts with a free account: sign in with Google or a code sent to your email."],
  ["Does it need the internet?", "Only to sign in the first time. After that lessons, tests and games work offline. When you are online, KeyTrek syncs your progress and checks for updates."],
  ["Why does Windows warn me when I open the installer?", "The installer is not code-signed yet, so Microsoft SmartScreen does not recognise the publisher. Choose More info, then Run anyway. The checksum on this page lets you confirm the file is the one I published. Installing from the Microsoft Store avoids this warning."],
  ["How do updates work?", "The app checks for a new version in the background, downloads it and verifies its fingerprint. Click Restart to update and KeyTrek updates in place and reopens. You never need to uninstall, and your progress stays."],
  ["Does the live typing meter record what I type?", "No. It only counts key presses as a character, Backspace or something else. Which key you pressed is never stored or sent, so no text or password can be rebuilt from it. Its totals never leave your PC."],
  ["Which keyboard layouts work?", "You can type with any Latin keyboard layout. The on-screen keyboard and finger hints currently follow US QWERTY."],
  ["Is there a Mac version?", "Not yet. The current app is built for 64-bit Windows 10 and 11."],
  ["How do I uninstall it?", "Open Windows Settings, then Apps, and uninstall KeyTrek. Your progress is kept in your user folder, so it is still there if you install again."],
];

export default async function KeyTrekPage() {
  const download = await getKeyTrekDownload();
  const details = [download.version, "Windows 10/11 · 64-bit", download.size, ".exe"].join(" · ");

  // Microsoft's official Store badge (web component). Store ID from Partner Center.
  const storeBadge = <ms-store-badge productid="9MXCWTDKVFWS" productname="KeyTrek" window-mode="full" theme="light" animation="on" language="en-us" cid="keytrek-page" />;

  const button = (className: string) => (
    <a className={`button rl-button ${className}`} href={download.href} download={download.fileName} data-download aria-describedby="rl-installer-details">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4" />
      </svg>
      Download .exe for Windows
    </a>
  );

  return <SiteFrame><main className="rl-case">
    <section className="rl-hero shell">
      <Link className="back-link" href="/#work">← RETURN TO FEATURED WORK</Link>
      <div className="rl-hero-grid">
        <div className="rl-intro">
          <p className="eyebrow rl-accent">TOUCH-TYPING TUTOR FOR WINDOWS</p>
          <h1>Key<span>Trek</span></h1>
          <h2 className="rl-tagline">Learn to type without looking.</h2>
          <p className="rl-lede">A touch-typing expedition from the home row to the summit. Thirty original lessons, honest feedback and small daily climbs that add up.</p>
          <div className="tag-row"><span>30 lessons</span><span>6 worlds</span><span>Works offline</span><span>Free</span></div>
        </div>
        <div className="rl-download-card" aria-label="Windows download">
          <p className="eyebrow rl-accent">WINDOWS DESKTOP APP</p>
          <div className="rl-store-badge">{storeBadge}</div>
          <p className="rl-or">or download the installer directly</p>
          {button("rl-download-button")}
          <p className="rl-installer-details" id="rl-installer-details">{details}</p>
          <div className="rl-download-links">
            <a href="#install">Installation &amp; requirements ↓</a>
            <a href="#faq">Questions ↓</a>
          </div>
        </div>
      </div>
      <figure className="rl-hero-image">
        <Image src="/images/keytrek.webp" alt="KeyTrek lesson: live speed, accuracy and combo above the practice line, with a colour-coded on-screen keyboard" width={1280} height={800} sizes="(max-width: 900px) 100vw, 1180px" preload />
        <figcaption>ACTUAL APP CAPTURE · VERSION 1.3 <span>DESIGNED &amp; BUILT BY ARSHAD KHAN</span></figcaption>
      </figure>
      <dl className="rl-facts">
        <div><dt>My role</dt><dd>Product design &amp; development</dd></div>
        <div><dt>Platform</dt><dd>Windows 10 &amp; 11 desktop</dd></div>
        <div><dt>Course</dt><dd>30 lessons in 6 worlds</dd></div>
        <div><dt>Built with</dt><dd>React · TypeScript · Electron</dd></div>
      </dl>
    </section>

    <nav className="game-nav" aria-label="KeyTrek page sections">
      <div className="shell"><a href="#story">01 Story</a><a href="#climb">02 The climb</a><a href="#features">03 Features</a><a href="#privacy">04 Privacy</a><a href="#install">05 Install</a><a href="#faq">06 FAQ</a><a href="#download">07 Download</a></div>
    </nav>

    <section className="case-section shell" id="story"><div className="case-grid"><aside className="case-sidebar"><p className="eyebrow rl-accent">{"// THE STARTING POINT"}</p><h2>Practice that feels like progress.</h2></aside><div className="case-content"><p>Most people learn to type by staring at the keys. Unlearning that takes weeks of repetition, and most typing tutors make those weeks feel like homework. I wanted practice that keeps you coming back while staying honest about accuracy.</p><p>KeyTrek turns the course into a mountain expedition. Every lesson is a step up the trail, every accurate word adds altitude, and the map shows exactly how far you have climbed. Underneath the theme is a careful typing engine that measures speed and accuracy the same way every time.</p><div className="fact-grid"><div className="fact"><span>Lessons</span><strong>30 original lessons</strong></div><div className="fact"><span>Tests</span><strong>1, 2, 3 and 5 minutes</strong></div><div className="fact"><span>Account</span><strong>Free, email or Google</strong></div><div className="fact"><span>Core principle</span><strong>Accuracy before speed</strong></div></div></div></div></section>

    <section className="case-section shell" id="climb">
      <div className="section-heading"><div><p className="eyebrow rl-accent">{"// SIX WORLDS, ONE TRAIL"}</p><h2>From Basecamp<br />to the summit.</h2></div><p>Each lesson opens when the one before it is passed. Finished lessons stay open, so you can return and earn more stars.</p></div>
      <ol className="rl-worlds">{worlds.map(([number, name, keys, body]) => <li key={name}><span>{number}</span><div><h3>{name}</h3><b>{keys}</b><p>{body}</p></div></li>)}</ol>
      <figure className="rl-screen"><Image src="/images/keytrek-course-map.webp" alt="KeyTrek course map: a mountain trail from Basecamp to Summit Run above the Basecamp lessons with their stars and best speeds" width={1280} height={800} sizes="(max-width: 900px) 100vw, 1180px" /><figcaption>THE COURSE MAP <span>STARS, BEST SPEEDS AND THE NEXT STEP AT A GLANCE</span></figcaption></figure>
    </section>

    <section className="case-section shell" id="features">
      <div className="section-heading"><div><p className="eyebrow rl-accent">{"// WHAT'S IN THE PACK"}</p><h2>Everything you need<br />to learn and improve.</h2></div><p>Lessons build the skill. Tests, reviews and games keep it sharp.</p></div>
      <div className="rl-feature-grid">{features.map(([title, body], index) => <article className="rl-feature" key={title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{body}</p></article>)}</div>
    </section>

    <section className="case-section shell"><div className="case-grid"><aside className="case-sidebar"><p className="eyebrow rl-accent">{"// DESIGN DECISIONS"}</p><h2>A game that<br />doesn&apos;t lie.</h2></aside><div className="rl-decisions">{decisions.map(([title, body], index) => <article key={title}><span>0{index + 1}</span><div><h3>{title}</h3><p>{body}</p></div></article>)}</div></div></section>

    <section className="case-section shell" id="privacy"><div className="case-grid"><aside className="case-sidebar"><p className="eyebrow rl-accent">{"// PRIVATE BY DEFAULT"}</p><h2>Your typing stays yours.</h2></aside><div className="case-content"><p>Your lessons, results and settings are saved on your PC, and you can export a backup or reset everything from Settings. Until you sign in, nothing about you is sent anywhere.</p><p>From version 1.8, KeyTrek starts with a free account, so your progress follows you to any computer. Sign in with a code sent to your email, or with Google. The account keeps your email address, your name if you use Google, and one copy of your progress, merged so the best result from each device wins. You can delete it from the app at any time. The live typing meter&apos;s counts never leave your computer, signed in or not.</p><p><Link className="text-link" href="/keytrek/privacy">Read the privacy policy ↗</Link> <Link className="text-link" href="/keytrek/chat-rules">Chat rules ↗</Link></p></div></div></section>

    <section className="case-section shell"><div className="case-grid"><aside className="case-sidebar"><p className="eyebrow rl-accent">{"// UNDER THE INTERFACE"}</p><h2>One codebase,<br />two apps.</h2></aside><div className="case-content"><p>The same React and TypeScript code runs as a web app and as a Windows desktop app in Electron. The desktop shell blocks every network request except the account server and the update feed.</p><p>Updates are checked against a SHA-256 fingerprint before they run, then installed silently in the same folder so progress and sign-in survive. Accounts and synced progress run on Supabase.</p><div className="tag-row"><span>React</span><span>TypeScript</span><span>Vite</span><span>Electron</span><span>NSIS</span><span>Supabase</span><span>Postgres</span><span>Vitest</span></div></div></div></section>

    <section className="case-section shell" id="install">
      <div className="case-grid"><aside className="case-sidebar"><p className="eyebrow rl-accent">{"// INSTALL KEYTREK"}</p><h2>Ready in a minute.</h2><p className="rl-requirements">Windows 10 or 11, 64-bit · about 300 MB of free space · a physical keyboard</p></aside>
        <div className="steps rl-steps">{steps.map(([title, body]) => <article className="step" key={title}><div><h3>{title}</h3><p>{body}</p></div></article>)}</div>
      </div>
    </section>

    <section className="case-section shell" id="faq"><div className="case-grid"><aside className="case-sidebar"><p className="eyebrow rl-accent">{"// TRAIL NOTES"}</p><h2>Questions before you climb.</h2></aside><div className="faq rl-faq">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></div></section>

    <section className="case-section shell" id="download">
      <div className="rl-download-panel">
        <div>
          <p className="eyebrow rl-accent">{`WINDOWS BUILD · ${download.version.toUpperCase()}`}</p>
          <h2>Start the climb.</h2>
          <p>{`${download.size} installer for Windows 10 and 11. Free, and works offline once you have signed in. Click the button, then open the downloaded file to install.`}</p>
          {download.notes && <p className="rl-notes"><b>What&apos;s new:</b> {download.notes}</p>}
          <details className="rl-checksum"><summary>Installer checksum (SHA-256)</summary><code>{download.sha256}</code></details>
        </div>
        <div className="rl-panel-actions"><div className="rl-store-badge">{storeBadge}</div>{button("")}<a className="text-link" href="mailto:arshadrabbanipune@gmail.com?subject=KeyTrek%20feedback">Send feedback ↗</a></div>
      </div>
    </section>
    <Script type="module" src="https://get.microsoft.com/badge/ms-store-badge.bundled.js" strategy="afterInteractive" />
  </main></SiteFrame>;
}
