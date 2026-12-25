import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import type { ReactNode } from "react";
import { SiteFrame } from "../site-frame";
import { getKeyTrekDownload } from "./release";

export const revalidate = 300;

// KeyTrek 1.9 is only in the Microsoft Store. The .exe on this page comes from the update feed and is older (see release.ts).
const STORE_URL = "https://apps.microsoft.com/detail/9MXCWTDKVFWS";

export const metadata: Metadata = {
  title: "KeyTrek: Touch Typing and Live Duels for Windows",
  description:
    "Learn touch typing on an expedition up Everest, then race a friend live. 30 short lessons, typing tests, weak-key practice and arcade challenges. Free from the Microsoft Store for Windows 10 and 11.",
  alternates: { canonical: "/keytrek" },
  openGraph: {
    title: "KeyTrek: learn to type, then race a friend",
    description: "A free touch-typing app for Windows by Arshad Khan. 30 short lessons, and live typing duels with friends.",
    url: "/keytrek",
    images: [{ url: "/images/keytrek-1-9-duel-race.webp", width: 1600, height: 900, alt: "A live KeyTrek duel: your typing on the left, your friend's on the right" }],
  },
};

const duelPoints = [
  ["Invite with a link or a code", "Send it to a friend however you like. When they open it, you are friends in KeyTrek and can race."],
  ["Only friends you added", "There are no random opponents. Friends see your nickname, your rank, your duel wins and whether you are online, never your email address."],
  ["Rematch with one tap", "Ask for another race straight away. It starts when you have both said yes."],
  ["A head start for a slower friend", "Let them begin 4, 8 or 12 words ahead, just for fun. Those duels don't count on the weekly board or in your score."],
  ["Chat before and after", "The chat closes while you race. You can turn it off, report a message or block somebody. Links can't be sent."],
  ["A weekly board", "See who has the most duel wins among you and your friends. It starts fresh every Monday. You also see your all-time score against each friend."],
];

// The six legs of the climb, as in the app (CAMPS in src/content/expedition.ts, ZONES in src/content/course.ts).
const legs = [
  ["01", "Base Camp", "5,364\u00a0m", "Home row", "The trek in to Base Camp. Set your posture and learn the home row, where every reach starts and ends."],
  ["02", "Camp 1", "6,065\u00a0m", "Top row", "Through the Khumbu Icefall. Reach up to the top row while your fingers keep coming home."],
  ["03", "Camp 2", "6,400\u00a0m", "Bottom row, A to Z", "Up the Western Cwm. Curl down to the bottom row and complete the alphabet."],
  ["04", "Camp 3", "7,160\u00a0m", "Capitals and punctuation", "Onto the Lhotse Face. Capital letters and punctuation turn drills into real writing."],
  ["05", "Camp 4", "7,950\u00a0m", "Numbers and symbols", "Across to the South Col. Numbers and symbols, for forms, prices, times and code."],
  ["06", "Summit", "8,849\u00a0m", "Rhythm, speed and stamina", "The summit push. Build rhythm, then speed, then stamina, on full real text."],
];

const features = [
  ["Guided lessons", "Coaching tips, key drills, word drills and real sentences. Each lesson has clear pass targets and up to five stars."],
  ["A keyboard that shows the way", "The on-screen keyboard lights the next key in its finger's colour, including which Shift to use. Turn on blank keycaps when you are ready."],
  ["Stars and a Pro tip", "Every lesson, test and challenge ends with a score of 0 to 5 stars and a Pro tip written for that run."],
  ["A piano under your keys", "A correct key plays the next note of a classical piece on a grand piano. A wrong key buzzes, so you can hear your rhythm."],
  ["Timed typing tests", "One, two, three or five minutes on original passages, with an optional no-Backspace mode and a record for each length."],
  ["Weak keys and your own text", "A heatmap of the keys you miss most, with drills made just for them. Or paste in any text and practise on that."],
  ["Arcade challenges", "Rockfall, Rhythm Trail and Ghost Sprint: short games that train speed, evenness and racing your own best."],
  ["Ranks, streaks and badges", "Nine skill ranks from Iron to Legend, earned in typing tests at 95% accuracy or better. Keep a daily streak and collect seventeen badges."],
  ["Live typing meter", "An optional always-on-top widget shows your real speed in any program, with today's average and best. It is off until you turn it on."],
  ["Your progress comes with you", "It is saved to your free account. Sign in on another Windows PC and your stars, rank and streak are there."],
];

const decisions = [
  ["Accuracy before speed", "Altitude grows with accuracy squared, so a fast run full of mistakes earns little. Passing a lesson needs both its accuracy and speed targets."],
  ["Only practise what you've learned", "Generated drills use only the keys taught so far. An automated check runs over every lesson to keep it that way."],
  ["Mistakes you can see", "By default a wrong key is marked and the cursor waits for the right one. A carry-on mode lets confident typists fix errors with Backspace instead."],
  ["Friends, not strangers", "You race and chat only with people you added. A duel never changes your lessons, your stars or your rank."],
];

const steps: [string, ReactNode][] = [
  ["Get it from the Microsoft Store", <>Open <a href={STORE_URL} target="_blank" rel="noreferrer">KeyTrek in the Microsoft Store</a> on a Windows 10 or 11 PC and install it there. Windows shows no warning, and the Store keeps KeyTrek up to date.</>],
  ["Sign in", "Use Google, or a code sent to your email. The account is free, and there is no KeyTrek password to remember."],
  ["Find your starting point", "KeyTrek begins with posture tips and a one-minute baseline check, then suggests where to start."],
  ["Invite a friend", "Open Duels, pick a nickname and send a friend your link or code. They need KeyTrek 1.9 or later on their own Windows PC."],
  ["Climb a little every day", "Set a daily goal in Settings, and turn on the live typing meter if you like. Your progress is saved to your account."],
];

const faqs: [string, ReactNode][] = [
  ["Microsoft Store or .exe: which one should I get?", "The Microsoft Store. It has the newest version, with Duels, and Windows shows no warning. The .exe on this page is an older version without Duels."],
  ["Who can I race?", "Only friends you have added. Send a friend your link or code. When they open it, you are friends in KeyTrek and can race. You both need KeyTrek 1.9 or later, each on your own Windows PC. There are no random opponents."],
  ["Do I need the internet?", "For duels, always. For everything else, only to sign in the first time. After that lessons, tests and challenges also work offline. When you are online again, KeyTrek saves your progress to your account."],
  ["Is the chat safe?", <>You can chat only with friends you added, before and after a race. Links can&apos;t be sent, and common bad words in English and Hindi are hidden. A filter can&apos;t catch everything, so you can report a message, block somebody or turn the chat off. A person reads every report. Messages are deleted after 7 days, and a reported one is kept until it has been checked. See the <Link href="/keytrek/chat-rules">chat rules</Link>.</>],
  ["Why don't I see Duels?", <>You have an older version, or the .exe from this page. Duels came with version 1.9, and that is only in the Microsoft Store. <a href={STORE_URL} target="_blank" rel="noreferrer">Get KeyTrek from the Store</a>, or update it there. If you are signed in to the .exe, use the same account in the Store version and your progress comes with you.</>],
  ["Is KeyTrek free?", "Yes. Every lesson, test, challenge and duel is free. From version 1.8, KeyTrek needs a free account: sign in with Google or a code sent to your email."],
  ["Is this Ridgeline Typing?", "Yes. Ridgeline Typing became KeyTrek in version 1.6. If you still have the old app, it updates itself to the new name, and your progress, settings and live meter carry over. For Duels, get KeyTrek from the Microsoft Store."],
  ["Why does Windows warn me about the .exe?", "The .exe is not code-signed, so Microsoft SmartScreen does not recognise the publisher. Choose More info, then Run anyway. The checksum on this page lets you confirm the file is the one I published. KeyTrek from the Microsoft Store shows no such warning."],
  ["How do updates work?", "The Microsoft Store updates the Store version. The .exe has its own updater: it downloads a new .exe version in the background and checks its fingerprint, and you click Restart to update. Your progress stays."],
  ["Does the live typing meter record what I type?", "No. It only counts key presses as a character, Backspace or something else. Which key you pressed is never stored or sent, so no text or password can be rebuilt from it. Its totals never leave your PC."],
  ["Which keyboard layouts work?", "You can type with any Latin keyboard layout. The on-screen keyboard and finger hints follow US QWERTY. The lessons are in English."],
  ["Is there a Mac or phone version?", "No. KeyTrek runs only on Windows 10 and 11 PCs, 64-bit."],
  ["How do I uninstall it?", "Open Windows Settings, then Apps, and uninstall KeyTrek. Your progress is saved to your account, so it comes back when you install KeyTrek again and sign in. The .exe also leaves a copy in your user folder."],
];

export default async function KeyTrekPage() {
  const download = await getKeyTrekDownload();
  // release.ts keeps the first 400 characters of the notes. End at a full sentence instead of in the middle of a word.
  const exeNotes = download.notes.length < 400 ? download.notes : download.notes.replace(/[^.]*$/, "");
  const details = [download.version, "Windows 10/11 · 64-bit", download.size, ".exe"].join(" · ");

  // Microsoft's official Store badge (web component). Store ID from Partner Center. The link inside it is what people see
  // until Microsoft's script has loaded, or always if it is blocked (see .rl-store-link in ridgeline.css).
  const storeBadge = (
    <ms-store-badge productid="9MXCWTDKVFWS" productname="KeyTrek" window-mode="full" theme="light" animation="on" language="en-us" cid="keytrek-page">
      <a className="button rl-button rl-store-link" href={STORE_URL} target="_blank" rel="noreferrer">Get it from the Microsoft Store <span aria-hidden="true">↗</span></a>
    </ms-store-badge>
  );

  const exeButton = (
    <a className="button button-ghost rl-exe-button" href={download.href} download={download.fileName} data-download aria-describedby="rl-installer-details">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4" />
      </svg>
      Download the older .exe
    </a>
  );

  return <SiteFrame><main className="rl-case">
    <section className="rl-hero shell">
      <Link className="back-link" href="/#work">← RETURN TO FEATURED WORK</Link>
      <div className="rl-hero-grid">
        <div className="rl-intro">
          <p className="eyebrow rl-accent">TOUCH-TYPING TUTOR FOR WINDOWS</p>
          <h1>Key<span>Trek</span></h1>
          <h2 className="rl-tagline">Learn to type without looking. Then race a friend.</h2>
          <p className="rl-lede">A touch-typing course built as an expedition up Everest. Thirty short lessons, honest feedback and, new in version 1.9, live typing duels with your friends.</p>
          <div className="tag-row"><span>30 lessons</span><span>Live duels</span><span>Lessons work offline</span><span>Free</span></div>
        </div>
        <div className="rl-download-card" aria-label="Get KeyTrek for Windows">
          <p className="eyebrow rl-accent">NEWEST VERSION · 1.9 WITH DUELS</p>
          <div className="rl-store-badge">{storeBadge}</div>
          <p className="rl-store-note">Free from the Microsoft Store, for Windows 10 and 11 PCs. Windows shows no warning.</p>
          <div className="rl-exe">
            <p className="rl-or">The .exe is an older version without Duels. Windows may warn you when you open it.</p>
            {exeButton}
            <p className="rl-installer-details" id="rl-installer-details">{details}</p>
          </div>
          <div className="rl-download-links">
            <a href="#duels">See Duels ↓</a>
            <a href="#install">How to install ↓</a>
            <a href="#faq">Questions ↓</a>
          </div>
        </div>
      </div>
      <figure className="rl-hero-image">
        <Image src="/images/keytrek-1-9-lesson.webp" alt="KeyTrek lesson called Top row trail: speed, accuracy and combo above the practice line, and an on-screen keyboard in finger colours with the next key, P, lit up" width={1600} height={900} sizes="(max-width: 900px) 100vw, 1180px" preload />
        <figcaption>ACTUAL APP CAPTURE · VERSION 1.9 <span>DESIGNED &amp; BUILT BY ARSHAD KHAN</span></figcaption>
      </figure>
      <dl className="rl-facts">
        <div><dt>My role</dt><dd>Product design &amp; development</dd></div>
        <div><dt>Platform</dt><dd>Windows 10 &amp; 11 PCs</dd></div>
        <div><dt>Course</dt><dd>30 lessons in 6 legs up Everest</dd></div>
        <div><dt>Built with</dt><dd>React · TypeScript · Electron</dd></div>
      </dl>
    </section>

    <nav className="game-nav" aria-label="KeyTrek page sections">
      <div className="shell"><a href="#duels">01 Duels</a><a href="#story">02 Story</a><a href="#climb">03 The climb</a><a href="#features">04 Features</a><a href="#privacy">05 Privacy</a><a href="#install">06 Install</a><a href="#faq">07 FAQ</a><a href="#download">08 Download</a></div>
    </nav>

    <section className="case-section shell" id="duels">
      <div className="section-heading"><div><p className="eyebrow rl-accent">{"// NEW IN 1.9: TYPING DUELS"}</p><h2>Race a friend,<br />live.</h2></div><p>You both get the same text at the same moment. Your typing is on the left, your friend&apos;s is on the right, and you both see who is ahead. A mistake has to be fixed before you can go on. The first to finish the text correctly wins.</p></div>
      <figure className="rl-screen rl-duel-main"><Image src="/images/keytrek-1-9-duel-race.webp" alt="A live duel in KeyTrek. The same text is on both sides: you on the left at 76 words per minute, your friend Riya on the right at 69. A line at the top says you are 2 words ahead." width={1600} height={900} sizes="(max-width: 900px) 100vw, 1180px" /><figcaption>ACTUAL APP CAPTURE · VERSION 1.9 <span>YOU ON THE LEFT, YOUR FRIEND ON THE RIGHT</span></figcaption></figure>
      <div className="rl-duel-shots">
        <figure className="rl-screen"><Image src="/images/keytrek-1-9-duel-result.webp" alt="The end of a duel: You win, with stars, speed and accuracy for both players, a Rematch button, and the chat with Riya beside it" width={1600} height={900} sizes="(max-width: 700px) 100vw, 580px" /><figcaption>AFTER THE RACE <span>RESULT, REMATCH AND CHAT</span></figcaption></figure>
        <figure className="rl-screen"><Image src="/images/keytrek-1-9-duels-board.webp" alt="The Duels page: this week's top climbers with their duel wins, your score against each friend, a button to invite a friend with a link, and a box for a code" width={1600} height={900} sizes="(max-width: 700px) 100vw, 580px" /><figcaption>THE DUELS PAGE <span>THIS WEEK&apos;S WINS AND YOUR FRIENDS</span></figcaption></figure>
      </div>
      <ul className="rl-worlds rl-duel-points">{duelPoints.map(([title, body]) => <li key={title}><div><h3>{title}</h3><p>{body}</p></div></li>)}</ul>
      <div className="rl-duel-needs">
        <div>
          <h3>What you need for a duel</h3>
          <ul>
            <li>KeyTrek 1.9 or later from the Microsoft Store. The .exe on this page has no Duels.</li>
            <li>An internet connection and a free KeyTrek account.</li>
            <li>A friend who also has KeyTrek 1.9 or later, on their own Windows PC.</li>
          </ul>
        </div>
        <div className="rl-duel-links">
          <a className="button rl-button" href={STORE_URL} target="_blank" rel="noreferrer">Get KeyTrek 1.9 <span aria-hidden="true">↗</span></a>
          <Link className="text-link" href="/keytrek/chat-rules">Chat rules ↗</Link>
        </div>
      </div>
    </section>

    <section className="case-section shell" id="story"><div className="case-grid"><aside className="case-sidebar"><p className="eyebrow rl-accent">{"// THE STARTING POINT"}</p><h2>Practice that feels like progress.</h2></aside><div className="case-content"><p>Most people learn to type by staring at the keys. Unlearning that takes weeks of repetition, and most typing tutors make those weeks feel like homework. I wanted practice that keeps you coming back while staying honest about accuracy.</p><p>KeyTrek turns the course into a climb up Everest. Every lesson is a step up the route, every accurate word adds altitude, and the map shows exactly how far you have climbed. Underneath the theme is a careful typing engine that measures speed and accuracy the same way every time.</p><p>Friends are the other reason to come back. In version 1.9 you can race one of them on the same text, and settle who types faster.</p><div className="fact-grid"><div className="fact"><span>Lessons</span><strong>30 original lessons</strong></div><div className="fact"><span>Tests</span><strong>1, 2, 3 and 5 minutes</strong></div><div className="fact"><span>Account</span><strong>Free, email or Google</strong></div><div className="fact"><span>Core principle</span><strong>Accuracy before speed</strong></div></div></div></div></section>

    <section className="case-section shell" id="climb">
      <div className="section-heading"><div><p className="eyebrow rl-accent">{"// SIX LEGS, ONE CLIMB"}</p><h2>From Base Camp<br />to the summit.</h2></div><p>The course follows the South Col route up Everest, and each leg teaches one part of the keyboard. A lesson opens when you pass the one before it. Finished lessons stay open, so you can return and earn more stars.</p></div>
      <ol className="rl-worlds">{legs.map(([number, name, altitude, keys, body]) => <li key={name}><span>{number}</span><div><h3>{name} <small>{altitude}</small></h3><b>{keys}</b><p>{body}</p></div></li>)}</ol>
      <figure className="rl-screen"><Image src="/images/keytrek-1-9-expedition-map.webp" alt="The Expedition map in KeyTrek: leg 4 of 6, Camp 3 at 7,160 metres, with 2 of 4 lessons done, 93 of 150 stars, and the six camps in a row below" width={1600} height={900} sizes="(max-width: 900px) 100vw, 1180px" /><figcaption>ACTUAL APP CAPTURE · VERSION 1.9 <span>PHOTO IN THE APP: ANGELISHERPA, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a></span></figcaption></figure>
    </section>

    <section className="case-section shell" id="features">
      <div className="section-heading"><div><p className="eyebrow rl-accent">{"// WHAT'S IN THE PACK"}</p><h2>Everything you need<br />to learn and improve.</h2></div><p>Lessons build the skill. Tests, weak-key practice and games keep it sharp.</p></div>
      <div className="rl-feature-grid">{features.map(([title, body], index) => <article className="rl-feature" key={title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{body}</p></article>)}</div>
    </section>

    <section className="case-section shell"><div className="case-grid"><aside className="case-sidebar"><p className="eyebrow rl-accent">{"// DESIGN DECISIONS"}</p><h2>A game that<br />doesn&apos;t lie.</h2></aside><div className="rl-decisions">{decisions.map(([title, body], index) => <article key={title}><span>0{index + 1}</span><div><h3>{title}</h3><p>{body}</p></div></article>)}</div></div></section>

    <section className="case-section shell" id="privacy"><div className="case-grid"><aside className="case-sidebar"><p className="eyebrow rl-accent">{"// PRIVATE BY DEFAULT"}</p><h2>Your typing stays yours.</h2></aside><div className="case-content"><p>Your lessons, results and settings are saved on your PC, and you can export a backup or reset everything from Settings. From version 1.8, KeyTrek needs a free account, so your progress is also saved online and comes with you to another Windows PC.</p><p>Sign in with a code sent to your email, or with Google. The account keeps your email address, your name if you use Google, basic sign-in records and one copy of your progress, merged so the best result from each PC wins. You can delete it from the app at any time. The live typing meter&apos;s counts never leave your PC.</p><p>Duels are your choice. They start only when you pick a nickname, and that is the name your friends see. The friend you race sees the keys you type in that race, as you type them. The keys are not stored. Race results are saved, and chat messages are deleted after 7 days unless somebody reports one.</p><p><Link className="text-link" href="/keytrek/privacy">Read the privacy policy ↗</Link> <Link className="text-link" href="/keytrek/chat-rules">Chat rules ↗</Link></p></div></div></section>

    <section className="case-section shell"><div className="case-grid"><aside className="case-sidebar"><p className="eyebrow rl-accent">{"// UNDER THE INTERFACE"}</p><h2>One codebase,<br />two packages.</h2></aside><div className="case-content"><p>KeyTrek is written in React and TypeScript and runs on Windows in Electron. The same code makes the Microsoft Store package and the .exe. The app blocks every network request except those to the KeyTrek account server, which also runs the duels. The .exe may also reach its update feed. The Store version doesn&apos;t need one, because the Store updates it.</p><p>In a duel, each key travels live to your friend&apos;s screen. At the end the database checks what both players typed, works out speed and accuracy, and names the winner. Accounts, synced progress and duels run on Supabase.</p><p>The .exe checks each update against a SHA-256 fingerprint before it runs, then installs it in the same folder so progress and sign-in survive.</p><div className="tag-row"><span>React</span><span>TypeScript</span><span>Vite</span><span>Electron</span><span>MSIX</span><span>NSIS</span><span>Supabase</span><span>Postgres</span><span>Vitest</span></div></div></div></section>

    <section className="case-section shell" id="install">
      <div className="case-grid"><aside className="case-sidebar"><p className="eyebrow rl-accent">{"// INSTALL KEYTREK"}</p><h2>Ready for<br />Base Camp.</h2><p className="rl-requirements">Windows 10 or 11, 64-bit · about 300 MB of free space · a physical keyboard</p></aside>
        <div className="steps rl-steps">
          {steps.map(([title, body]) => <article className="step" key={title}><div><h3>{title}</h3><p>{body}</p></div></article>)}
          <p className="rl-exe-note"><b>Using the .exe instead?</b> It is an older version without Duels. It installs for your Windows user only, with no administrator rights. If Windows shows “Windows protected your PC”, choose More info, then Run anyway.</p>
        </div>
      </div>
    </section>

    <section className="case-section shell" id="faq"><div className="case-grid"><aside className="case-sidebar"><p className="eyebrow rl-accent">{"// TRAIL NOTES"}</p><h2>Questions before you climb.</h2></aside><div className="faq rl-faq">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></div></section>

    <section className="case-section shell" id="download">
      <div className="rl-download-panel">
        <div>
          <p className="eyebrow rl-accent">MICROSOFT STORE · VERSION 1.9</p>
          <h2>Start the climb.</h2>
          <p>Get KeyTrek from the Microsoft Store on a Windows 10 or 11 PC. It is free, it has Duels, and the Store keeps it up to date.</p>
          <details className="rl-checksum">
            <summary>{`About the .exe (${download.version}, ${download.size})`}</summary>
            <p className="rl-notes">It is an older version without Duels. Use it only if you can&apos;t use the Microsoft Store.</p>
            {exeNotes && <p className="rl-notes"><b>What was new in {download.version}:</b> {exeNotes}</p>}
            <p className="rl-notes"><b>Installer checksum (SHA-256):</b></p>
            <code>{download.sha256}</code>
          </details>
        </div>
        <div className="rl-panel-actions"><div className="rl-store-badge">{storeBadge}</div>{exeButton}<a className="text-link" href="mailto:arshadrabbanipune@gmail.com?subject=KeyTrek%20feedback">Send feedback ↗</a></div>
      </div>
    </section>
    <Script type="module" src="https://get.microsoft.com/badge/ms-store-badge.bundled.js" strategy="afterInteractive" />
  </main></SiteFrame>;
}
