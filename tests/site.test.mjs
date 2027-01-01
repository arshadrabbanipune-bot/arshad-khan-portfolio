import assert from "node:assert/strict";
import { access, readFile, stat } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, root), "utf8");

test("homepage preserves the portfolio and presents the three featured projects", async () => {
  const page = await read("app/page.tsx");
  assert.match(page, /Industrial Design/);
  assert.match(page, /NIT Rourkela/);
  assert.match(page, /Imposter Arcade/);
  assert.match(page, /Imposter Night/);
  assert.match(page, /Northstar/);
  assert.match(page, /Enhancer.io/);
  assert.match(page, /href="\/enhancer-io"/);
  assert.match(page, /KeyTrek/);
  assert.match(page, /href="\/keytrek"/);
  assert.ok(page.indexOf("Imposter Arcade") < page.indexOf("Northstar"));
  assert.doesNotMatch(page, /Find the Imposter/);
});

test("game guide documents the verified offline flow and privacy rules", async () => {
  const page = await read("app/imposter-arcade/page.tsx");
  for (const statement of [
    "5–15 players",
    "either connect all players' phones to the host Windows laptop's hotspot",
    "connect the host Windows laptop and all phones to the same router",
    "Internet access is not required",
    "Imposter Arcade Host.exe",
    "allow access on Private networks",
    "Nothing is installed on their phones",
    "exactly one player",
    "three-minute limit",
    "do not participate",
    "current portable host package is built for 64-bit Windows 10/11",
  ]) assert.match(page, new RegExp(statement.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  assert.match(page, /Find the Imposter/);
  assert.ok(page.indexOf("Imposter Night") < page.indexOf("Find the Imposter"));
  assert.match(page, /imposter-intro\.mp4/);
  assert.doesNotMatch(page, /outro\.mp4/);
});

test("original character direction avoids named third-party character designs", async () => {
  const source = (await Promise.all([read("app/page.tsx"), read("app/imposter-arcade/page.tsx"), read("app/globals.css")])).join("\n");
  assert.doesNotMatch(source, /Among Us|Squid Game/i);
  assert.match(source, /crimson masked Impostor, teal Doctor, and neutral Players/);
  assert.doesNotMatch(source, /They are not based on characters/);
});

test("follow developer control opens the supplied Instagram QR", async () => {
  const [frame, follow, styles] = await Promise.all([read("app/site-frame.tsx"), read("app/follow-developer.tsx"), read("app/globals.css")]);
  assert.match(frame, /<FollowDeveloper \/>/);
  assert.match(follow, /Follow developer/);
  assert.match(follow, /@ARSHAD19__X/);
  assert.match(follow, /instagram-qr-arshad19-x\.jpg/);
  assert.match(follow, /aria-modal="true"/);
  assert.match(styles, /\.follow-backdrop[^}]*height:100dvh/);
  assert.match(styles, /\.follow-backdrop[^}]*overflow-y:auto/);
  assert.match(styles, /\.follow-qr[^}]*aspect-ratio:1/);
  assert.match(styles, /\.follow-qr img[^}]*object-position:50% 34%/);
  await access(new URL("public/images/instagram-qr-arshad19-x.jpg", root));
});

test("all local portfolio and downloadable game assets exist", async () => {
  const paths = [
    "public/images/arshad-khan.jpg",
    "public/images/imposter-feature-hero.png",
    "public/images/imposter-night-mode.png",
    "public/images/find-the-imposter-mode.png",
    "public/media/imposter-intro.mp4",
    "public/downloads/Imposter-Arcade-1.3-Final.zip",
    "public/og.png",
    "public/images/enhancer-workspace.webp",
    "public/images/enhancer-file-tools.webp",
    "public/images/keytrek-1-9-lesson.webp",
    "public/images/keytrek-1-9-expedition-map.webp",
    "public/images/keytrek-1-9-duel-race.webp",
    "public/images/keytrek-1-9-duel-result.webp",
    "public/images/keytrek-1-9-duels-board.webp",
  ];
  await Promise.all(paths.map((path) => access(new URL(path, root))));
  const zip = await stat(new URL("public/downloads/Imposter-Arcade-1.3-Final.zip", root));
  assert.ok(zip.size > 49_000_000 && zip.size < 55_000_000);
});

test("KeyTrek page reads the app's own update feed and checks it like the updater", async () => {
  const [page, release, route] = await Promise.all([
    read("app/keytrek/page.tsx"),
    read("app/keytrek/release.ts"),
    read("app/keytrek/download/route.ts"),
  ]);
  for (const statement of ["30 lessons", "Run anyway", "Windows 10 or 11", "never stored or sent", "SHA-256"]) {
    assert.match(page, new RegExp(statement));
  }
  assert.match(release, /releases\/win\/latest\.json/);
  assert.match(release, /revalidate: 300/);
  assert.match(release, /origin !== new URL\(feedUrl\)\.origin/);
  assert.match(release, /\\\.exe\$/);
  assert.match(route, /getKeyTrekDownload/);
  assert.doesNotMatch(page, /Ask for the installer/);
  assert.match(page, /download=\{download\.fileName\}/);
});

test("KeyTrek page has the six legs of the app and nothing left from version 1.3", async () => {
  const [page, home] = await Promise.all([read("app/keytrek/page.tsx"), read("app/page.tsx")]);
  // Camps, altitudes and skills as in the app (CAMPS in src/content/expedition.ts).
  for (const [camp, altitude, skill] of [
    ["Base Camp", "5,364", "Home row"],
    ["Camp 1", "6,065", "Top row"],
    ["Camp 2", "6,400", "Bottom row, A to Z"],
    ["Camp 3", "7,160", "Capitals and punctuation"],
    ["Camp 4", "7,950", "Numbers and symbols"],
    ["Summit", "8,849", "Rhythm, speed and stamina"],
  ]) assert.ok(page.includes(`"${camp}", "${altitude}\\u00a0m", "${skill}"`), camp);
  assert.match(page, /Nine skill ranks from Iron to Legend/);
  assert.match(page, /seventeen badges/);
  for (const source of [page, home]) {
    assert.doesNotMatch(source, /(?<!rl-)worlds?\b|Basecamp|Pine Valley|Granite Steps|Echo Pass|Cipher Ridge|Summit Run|VERSION 1\.3 <span>DESIGNED|any computer|keytrek\.webp|keytrek-course-map/i);
    // "Works offline" is only true for lessons, tests and challenges, so it never stands alone.
    assert.doesNotMatch(source, />Works offline<|Works offline\./);
  }
  assert.equal(page.match(/ACTUAL APP CAPTURE · VERSION 1\.9/g).length, 3);
  assert.doesNotMatch(page, /—/);
});

test("KeyTrek pictures have the size the page gives them", async () => {
  const page = await read("app/keytrek/page.tsx");
  const images = [...page.matchAll(/<Image src="\/(images\/[^"]+\.webp)" alt="([^"]+)" width=\{(\d+)\} height=\{(\d+)\}/g)];
  assert.equal(images.length, 5);
  for (const [, path, alt, width, height] of images) {
    const bytes = await readFile(new URL(`public/${path}`, root));
    assert.equal(bytes.toString("latin1", 12, 16), "VP8 ", path); // lossy WebP: the size is at bytes 26 and 28
    assert.deepEqual([bytes.readUInt16LE(26) & 0x3fff, bytes.readUInt16LE(28) & 0x3fff], [Number(width), Number(height)], path);
    assert.ok(alt.length > 40, path);
  }
});

test("KeyTrek page shows Duels high up and says what they need", async () => {
  const page = await read("app/keytrek/page.tsx");
  const duels = page.slice(page.indexOf('id="duels"'), page.indexOf('id="story"'));
  assert.ok(page.indexOf('id="duels"') > 0 && page.indexOf('id="duels"') < page.indexOf('id="story"'));
  assert.ok(page.indexOf('href="#duels">01 Duels') > 0);
  for (const image of ["duel-race", "duel-result", "duels-board"]) assert.ok(duels.includes(`/images/keytrek-1-9-${image}.webp`), image);
  assert.ok(duels.indexOf("duel-race") < duels.indexOf("duel-result"));
  for (const statement of [
    "KeyTrek 1.9 or later from the Microsoft Store",
    "The .exe on this page has no Duels",
    "An internet connection and a free KeyTrek account",
    "on their own Windows PC",
    'href="/keytrek/chat-rules"',
  ]) assert.ok(duels.includes(statement), statement);
  for (const statement of ["There are no random opponents", "never your email address", "turn it off, report a message or block somebody", "fresh every Monday", "all-time score against each friend"]) {
    assert.ok(page.includes(statement), statement);
  }
  for (const question of ["Who can I race?", "Do I need the internet?", "Is the chat safe?", "Why don't I see Duels?"]) assert.ok(page.includes(question), question);
});

test("The Microsoft Store comes first wherever KeyTrek is offered, and works without Microsoft's script", async () => {
  const [page, home, styles] = await Promise.all([read("app/keytrek/page.tsx"), read("app/page.tsx"), read("app/ridgeline.css")]);
  const store = "https://apps.microsoft.com/detail/9MXCWTDKVFWS";
  assert.ok(page.includes(`const STORE_URL = "${store}"`));
  assert.match(page, /<ms-store-badge productid="9MXCWTDKVFWS"[^>]*>\s*<a className="button rl-button rl-store-link" href=\{STORE_URL\}/);
  assert.match(styles, /ms-store-badge:defined > \.rl-store-link \{ display: none; \}/);
  const markup = page.slice(page.indexOf("return <SiteFrame>"));
  const badges = [...markup.matchAll(/\{storeBadge\}/g)].map((m) => m.index);
  const installers = [...markup.matchAll(/\{exeButton\}/g)].map((m) => m.index);
  assert.equal(badges.length, 2);
  assert.equal(installers.length, 2);
  badges.forEach((at, i) => assert.ok(at < installers[i], `download ${i + 1}`));
  assert.match(page, /The \.exe is an older version without Duels/);
  assert.match(page, /const steps[^;]*?\["Get it from the Microsoft Store"/);
  assert.ok(home.includes(`href="${store}"`));
  assert.doesNotMatch(home, /href="\/keytrek\/download"/);
});

test("KeyTrek installer ships with the site and matches its recorded checksum", async () => {
  const { createHash } = await import("node:crypto");
  const release = await read("app/keytrek/release.ts");
  const file = release.match(/url: "\/(downloads\/[^"]+\.exe)"/)[1];
  const bytes = await readFile(new URL(`public/${file}`, root));
  assert.equal(bytes.length, Number(release.match(/size: ([\d_]+)/)[1].replaceAll("_", "")));
  assert.equal(createHash("sha256").update(bytes).digest("hex"), release.match(/sha256: "([a-f\d]{64})"/)[1]);
  assert.equal(bytes.subarray(0, 2).toString(), "MZ");
});

test("KeyTrek privacy policy covers what Google verification asks for", async () => {
  const page = await read("app/keytrek/privacy/page.tsx");
  for (const statement of ["Google API Services User Data Policy", "Limited Use", "Delete account", "Mumbai, India", "openid", "Digital Personal Data Protection Act", "never leave your computer"]) {
    assert.match(page, new RegExp(statement));
  }
  assert.match(await read("app/keytrek/page.tsx"), /href="\/keytrek\/privacy"/);
});

test("KeyTrek's policy and chat rules cover duels, and nothing still calls the account optional", async () => {
  const [page, policy, rules] = await Promise.all([read("app/keytrek/page.tsx"), read("app/keytrek/privacy/page.tsx"), read("app/keytrek/chat-rules/page.tsx")]);
  for (const statement of ["Duels with friends", "never your email address", "deleted after 7 days", "The keys are not stored", "reported"]) {
    assert.match(policy, new RegExp(statement));
  }
  // The same four rules as in the app (src/duel/ChatPanel.tsx).
  for (const rule of ["Be friendly.", "No links.", "Something not OK?", "Messages don&apos;t stay."]) assert.ok(rules.includes(rule), rule);
  for (const source of [page, policy]) {
    assert.match(source, /href="\/keytrek\/chat-rules"/);
    assert.doesNotMatch(source, /account is optional|optional account|no account needed|without an account|Better Auth/i);
  }
});

test("browser tabs show the site's own icons", async () => {
  const [site, keytrek] = await Promise.all([read("app/layout.tsx"), read("app/keytrek/layout.tsx")]);
  for (const [source, name] of [[site, "arshad-khan"], [keytrek, "keytrek"]]) {
    for (const file of [`${name}.svg`, `${name}-96.png`, `${name}-180.png`]) {
      assert.ok(source.includes(`/icons/${file}`), file);
      await access(new URL(`public/icons/${file}`, root));
    }
  }
  // The blue squares that came with the site's starter template.
  assert.doesNotMatch(site, /favicon\.svg/);
});
