// Build the site into the repository root. The server serves the committed output and runs no build.
//   node build.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SITE, LINKS, OPERATOR as O, LEGAL_UPDATED, PRIVACY_UPDATED, NAV, COMMAND } from "./src/data.mjs";

const root = path.dirname(fileURLToPath(import.meta.url));
const out = (p, s) => {
  const f = path.join(root, p);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, s);
};

// Cache-busting by content hash, so replaced files never serve stale.
const hash = (p) => {
  const b = fs.readFileSync(path.join(root, p));
  let h = 0;
  for (const c of b) h = (h * 31 + c) >>> 0;
  return h.toString(36);
};

// ---------- assets ----------
const css = fs.readFileSync(path.join(root, "src/style.css"), "utf8");
const js = fs.readFileSync(path.join(root, "src/site.js"), "utf8");
out("assets/site.css", css);
out("assets/site.js", js);
for (const f of fs.readdirSync(path.join(root, "src/fonts"))) {
  if (f.endsWith(".woff2")) fs.copyFileSync(path.join(root, "src/fonts", f), path.join(root, "assets/fonts", f));
}
const CSS = `/assets/site.css?v=${hash("assets/site.css")}`;
const JS = `/assets/site.js?v=${hash("assets/site.js")}`;

// ---------- shared pieces ----------
const mark = (cls = "mark") => `<svg class="${cls}" viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path d="M4.5 15.2 16 5l11.5 10.2V27h-23z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><rect x="12.6" y="15.6" width="6.8" height="7.4" rx="1" fill="var(--accent)"/></svg>`;

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

function head({ title, description, path: p, robots = "", ogTitle }) {
  const url = SITE.origin + p;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${description}">
${robots ? `<meta name="robots" content="${robots}">\n` : ""}<meta name="theme-color" content="#0c3834">
<meta name="color-scheme" content="light">
<link rel="canonical" href="${url}">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png">
<link rel="icon" type="image/png" sizes="512x512" href="/icon-512.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${SITE.name}">
<meta property="og:title" content="${esc(ogTitle || title)}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE.origin}/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Open Dating Protocol: dating apps close, your profile shouldn\u2019t.">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(ogTitle || title)}">
<meta name="twitter:description" content="${description}">
<meta name="twitter:image" content="${SITE.origin}/og.png">
<link rel="preload" href="/assets/fonts/bricolage-grotesque-latin-opsz-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/schibsted-grotesk-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${CSS}">
</head>`;
}

const wordmark = `<a class="wordmark" href="/" aria-label="${SITE.name}, home">${mark()}<span>${SITE.name}</span></a>`;

const nav = (home) =>
  `<nav class="nav" aria-label="Page sections">${NAV.map((n) => `<a href="${home ? n.href.slice(1) : n.href}">${n.label}</a>`).join("")}</nav>`;

const footer = `<footer class="footer">
  <div class="wrap footer__grid">
    <div class="footer__brand">
      ${wordmark}
      <p>Shared rules for dating apps on AT Protocol. Open source under the <a href="${LINKS.license}">Apache License 2.0</a>.</p>
    </div>
    <nav class="footer__links" aria-label="Site">
      <a href="${LINKS.repo}">Code on GitHub</a>
      <a href="/impressum/">Impressum</a>
      <a href="/privacy/">Privacy</a>
      <a href="mailto:${SITE.email}">${SITE.email}</a>
    </nav>
  </div>
</footer>`;

const tail = `<script src="${JS}" defer></script>\n</body>\n</html>\n`;

// ---------- home page ----------
function appWin(cls) {
  return `<div class="win ${cls}"><span class="win__pill"></span><span class="win__av"></span><i style="--w:78%"></i><i style="--w:52%"></i><span class="win__chips"><b></b><b></b></span></div>`;
}

const home = `${head({
  title: "Open Dating Protocol: your dating profile, in your own account",
  ogTitle: "Open Dating Protocol: dating apps close, your profile shouldn\u2019t",
  description: SITE.description,
  path: "/",
})}
<body class="page-home">
<a class="skip" href="#main">Skip to content</a>
<div class="hero" id="top">
  <header class="header">
    <div class="wrap header__row">
      ${wordmark}
      ${nav(true)}
    </div>
  </header>

  <div class="hero__art" role="img" aria-label="A dating profile card tethered to a small house with one lit window. App windows around it fade away while the card and the house stay.">
    <div class="layer layer--far" data-depth="far">
      ${appWin("win--a")}
      ${appWin("win--b")}
      ${appWin("win--c")}
      ${appWin("win--ghost")}
    </div>
    <div class="layer layer--subject" data-depth="subject">
      <div class="subject">
        <svg class="reads" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M96 40 C 118 30, 130 18, 148 6" vector-effect="non-scaling-stroke"/>
          <path d="M98 62 C 120 64, 128 78, 144 92" vector-effect="non-scaling-stroke"/>
        </svg>
        <div class="card">
          <div class="card__top">
            <span class="card__avatar" aria-hidden="true"></span>
            <div>
              <p class="card__name">Your profile</p>
              <p class="card__where">in your own account</p>
            </div>
          </div>
          <div class="card__row"><span class="card__label">About</span><span class="card__text"><i style="--w:92%"></i><i style="--w:68%"></i></span></div>
          <div class="card__row"><span class="card__label">Open to</span><span class="chips"><b>dating</b><b>friendship</b></span></div>
          <div class="card__row"><span class="card__label">Where</span><span class="chips"><b>in person</b><b>vrchat</b></span></div>
        </div>
        <span class="tether" aria-hidden="true"></span>
        <div class="house">
          <svg viewBox="-16 0 152 112" aria-hidden="true" focusable="false"><path d="M-16 104H136" stroke="var(--on-deep-soft)" stroke-width="2" opacity="0.55"/><path d="M12 54 60 12l48 42v48H12z" fill="var(--deeper)" stroke="var(--on-deep)" stroke-width="3" stroke-linejoin="round"/><rect x="44" y="56" width="32" height="34" rx="4" fill="var(--accent)"/></svg>
          <span class="house__label">Your account</span>
        </div>
      </div>
    </div>
    <div class="layer layer--near" data-depth="near">
      ${appWin("win--n1")}
      ${appWin("win--n2")}
      ${appWin("win--n3")}
    </div>
  </div>

  <div class="wrap hero__copy">
    <h1>Dating apps close.<br>Your profile shouldn\u2019t.</h1>
    <p class="lede">Shared rules for dating apps. Your profile lives in your own account, and any app you approve can use it.</p>
    <div class="actions">
      <a class="btn btn--primary" href="${LINKS.repo}">Code on GitHub</a>
      <a class="btn btn--ghost" href="#build">Run your own home</a>
    </div>
  </div>
</div>

<main id="main">
<section class="section why" id="why" aria-labelledby="why-h">
  <div class="wrap why__grid">
    <div class="why__text">
      <h2 id="why-h">Today, the app owns your profile.</h2>
      <p>When a dating app closes, it can take your profile, your matches and your chats with it. You start again from nothing.</p>
      <p>With Open Dating Protocol, your profile lives in your own AT Protocol account. Apps read it with your permission. An app can close. Your profile stays.</p>
      <p class="why__note">Your chats can go along now, too. Likes and matches without a chat stay behind.</p>
    </div>
    <div class="why__figs">
      <figure class="fig fig--today">
        <svg viewBox="0 0 480 160" role="img" aria-labelledby="fig1-t">
          <title id="fig1-t">Today: three apps, each holding its own copy of your profile. One app has closed, and its copy is gone with it.</title>
          ${[0, 1, 2]
            .map((i) => {
              const x = 8 + i * 156;
              const ghost = i === 2;
              const label = ghost
                ? `<text x="74" y="116" text-anchor="middle" class="fg-label fg-label--small">An app that</text><text x="74" y="136" text-anchor="middle" class="fg-label fg-label--small">has closed</text>`
                : `<text x="74" y="124" text-anchor="middle" class="fg-label fg-label--small">${["An app", "Another app"][i]}</text>`;
              return `<g transform="translate(${x} 8)"><rect width="148" height="148" rx="14" class="fg-box${ghost ? " fg-box--today-ghost" : ""}"/><rect x="18" y="20" width="112" height="70" rx="9" class="fg-card${ghost ? " fg-card--ghost" : ""}"/>${ghost ? "" : `<circle cx="40" cy="42" r="9" class="fg-dot"/><rect x="58" y="36" width="56" height="6" rx="3" class="fg-bar"/><rect x="58" y="48" width="38" height="6" rx="3" class="fg-bar"/><rect x="30" y="68" width="88" height="6" rx="3" class="fg-bar"/>`}${label}</g>`;
            })
            .join("")}
        </svg>
        <figcaption>Today: every app keeps its own copy of your profile. When an app closes, its copy goes with it.</figcaption>
      </figure>
      <figure class="fig fig--protocol">
        <svg viewBox="0 0 480 390" role="img" aria-labelledby="fig2-t">
          <title id="fig2-t">With the protocol: one profile in your own account. Two apps read it. A third app has closed, and the profile is still there.</title>
          <g class="fg-lines">
            <path d="M80 74 C 80 124, 190 128, 207 172"/>
            <path d="M240 74 L 240 146"/>
            <path class="fg-dead" d="M400 74 C 400 124, 290 128, 273 172"/>
          </g>
          <g transform="translate(10 8)"><rect width="140" height="66" rx="14" class="fg-box"/><text x="70" y="40" text-anchor="middle" class="fg-label">An app</text></g>
          <g transform="translate(170 8)"><rect width="140" height="66" rx="14" class="fg-box"/><text x="70" y="40" text-anchor="middle" class="fg-label">Another app</text></g>
          <g transform="translate(330 8)"><rect width="140" height="66" rx="14" class="fg-box fg-box--ghost"/><text x="70" y="30" text-anchor="middle" class="fg-label fg-label--ghost fg-label--small">An app that</text><text x="70" y="53" text-anchor="middle" class="fg-label fg-label--ghost fg-label--small">has closed</text></g>
          <g transform="translate(120 140)">
            <path d="M8 92 120 8 232 92v108H8z" class="fg-home"/>
            <rect x="36" y="104" width="168" height="84" rx="12" class="fg-card"/>
            <circle cx="64" cy="130" r="12" class="fg-dot"/>
            <rect x="86" y="122" width="70" height="8" rx="4" class="fg-bar"/>
            <rect x="86" y="138" width="48" height="8" rx="4" class="fg-bar"/>
            <rect x="52" y="162" width="136" height="8" rx="4" class="fg-bar"/>
            <text x="120" y="236" text-anchor="middle" class="fg-label fg-label--on">Your account</text>
          </g>
        </svg>
        <figcaption>With the protocol: one profile, in your account. Apps read it. If one closes, the profile stays.</figcaption>
      </figure>
    </div>
  </div>
</section>

<section class="section how" id="how" aria-labelledby="how-h">
  <div class="wrap">
    <h2 id="how-h">How it works</h2>
    <ol class="steps">
      <li>
        <span class="steps__n" aria-hidden="true">1</span>
        <div>
          <h3>Your profile lives in your account.</h3>
          <p>The original is a record in a private space on the home server of your AT Protocol account, not in an app\u2019s database. It can describe one adult, a couple or a group.</p>
        </div>
      </li>
      <li>
        <span class="steps__n" aria-hidden="true">2</span>
        <div>
          <h3>Apps you approve can read it.</h3>
          <p>Only apps on the space\u2019s approved list can read the profile. Two approved apps can use the same profile, and the owner can add or remove an app.</p>
        </div>
      </li>
      <li>
        <span class="steps__n" aria-hidden="true">3</span>
        <div>
          <h3>An app closes. The profile stays.</h3>
          <p>Your profile is still in your account, ready for the next app that joins. You do not rebuild it from scratch.</p>
        </div>
      </li>
    </ol>
  </div>
</section>

<section class="statement" aria-labelledby="statement-h">
  <div class="wrap statement__inner">
    <h2 id="statement-h">Dating data should not belong to individual companies.</h2>
    <p>When profiles live in people\u2019s own accounts and the rules are shared and open, a new app does not need to win a database first. It can compete on how well it helps people meet.</p>
  </div>
</section>

<section class="section build" id="build" aria-labelledby="build-h">
  <div class="wrap build__grid">
    <div class="build__text">
      <h2 id="build-h">Build an app on it, or run a home.</h2>
      <p>The protocol is an open draft: a written specification, published record definitions called Lexicons, and code under the Apache License 2.0.</p>
      <p>Cherry Seed is an open sample dating app, exported from Cherishly\u2019s code without Cherishly\u2019s closed parts. Nobody swipes. You like a profile with a first message, and when that person likes you back, you match and can chat.</p>
      <p>The first home runs at <span class="nowrap">pds.opendatingprotocol.com</span>, with an account service at <span class="nowrap">accounts.opendatingprotocol.com</span>.</p>
      <p><a class="btn btn--primary" href="${LINKS.repo}">Code on GitHub</a></p>
    </div>
    <div class="build__side">
      <h3>Run your own home</h3>
      <p>Take a fresh Ubuntu 24.04 server, a domain you control and a mail account for sending. Point three DNS records at the server, run the installer and answer its questions. It sets up an account server, a private dating space, HTTPS and daily local backups.</p>
      <p>A home needs at least one dating app that checks that its members are adults. If you have no app yet, <a href="${LINKS.cherrySeedServer}">install Cherry Seed and a home together</a> on the same server instead.</p>
      <div class="code" data-copy>
        <pre tabindex="0" aria-label="Install commands"><code>${COMMAND.join("\n")}</code></pre>
        <button type="button" class="code__copy" data-copy-btn aria-label="Copy the install commands">Copy</button>
      </div>
      <ul class="rows">
        <li><a href="${LINKS.spec}"><span>Read the protocol draft</span><span class="rows__hint">Fields, access and removal</span></a></li>
        <li><a href="${LINKS.cherrySeed}"><span>Cherry Seed, the sample app</span><span class="rows__hint">Run it, copy it, change it</span></a></li>
        <li><a href="${LINKS.homeGuide}"><span>The complete home guide</span><span class="rows__hint">DNS, mail, recovery key</span></a></li>
      </ul>
    </div>
  </div>
</section>

<section class="section date" id="date" aria-labelledby="date-h">
  <div class="wrap date__inner">
    <h2 id="date-h">For people who date</h2>
    <p>Cherishly is the first app that uses the protocol. It is a client of the standard, not its owner. It is for adults.</p>
    <p class="date__actions"><a class="btn btn--primary" href="${LINKS.cherishly}">Visit Cherishly</a></p>
    <p class="date__test">To work out what you want first, try the <a href="${LINKS.togetherTest}">Together Test</a>. It is a free questionnaire about what you want from a relationship.</p>
  </div>
</section>

<section class="section truth" id="truth" aria-labelledby="truth-h">
  <div class="wrap">
    <h2 id="truth-h">What is true today</h2>
    <dl class="facts">
      <div><dt>A draft</dt><dd>The rules are version 0.5. Within the published record types, new fields are only added as optional ones. A breaking change needs a new record type.</dd></div>
      <div><dt>A beta underneath</dt><dd>It runs on the AT Protocol Spaces public beta, live since 1 December 2026. Bluesky has announced no date for leaving the beta.</dd></div>
      <div><dt>Not end-to-end encrypted</dt><dd>Spaces protects data with access control on the hosts that serve it. It does not encrypt it end to end, and that includes chats. So the people who run your home server are technically able to read your profile and your chats.</dd></div>
      <div><dt>Deleting has limits</dt><dd>When you delete a profile or withdraw access, apps that follow the rules stop showing it and remove it from their own indexes and caches. A home\u2019s backups can keep it for up to 30 days. Nothing can erase a screenshot or a copy someone already made. Deleting your own copy of a chat does not delete the other person\u2019s copy.</dd></div>
      <div><dt>Adults, and less data</dt><dd>Profiles describe adults. Exact location, date of birth and identity documents are not part of the protocol. Chats are, in a space of their own, apart from the profile.</dd></div>
      <div><dt>Not the only one</dt><dd>Another dating project already exists on AT Protocol. This one is about shared rules, so that every app you approve can use the same profile.</dd></div>
    </dl>
  </div>
</section>

<section class="section origin" aria-labelledby="origin-h">
  <div class="wrap"><div class="origin__inner">
    <h2 id="origin-h" class="h-small">Where it came from</h2>
    <p>Michael Zelbel\u2019s personal AI, <a href="${LINKS.godspeed}">Godspeed Mission Control</a>, put his interests together: dating, virtual reality, AI, and the decentralized technology he knows from his blockchain background. The Open Dating Protocol is what it came up with.</p>
  </div></div>
</section>
</main>

${footer}
${tail}`;

// ---------- legal pages ----------
const legal = (title, updated, p, body, desc) => `${head({ title: `${title} | ${SITE.name}`, description: desc, path: p, ogTitle: `${title} | ${SITE.name}` })}
<body class="page-legal">
<a class="skip" href="#main">Skip to content</a>
<header class="header header--solid">
  <div class="wrap header__row">
    ${wordmark}
    <nav class="nav" aria-label="Page sections"><a href="/">Home</a></nav>
  </div>
</header>
<main id="main" class="legal">
  <div class="wrap legal__wrap">
    <h1>${title}</h1>
    <p class="legal__updated">Last updated: ${updated}</p>
    <article>
${body}
    </article>
  </div>
</main>
${footer}
${tail}`;

const mail = `<a href="mailto:${SITE.email}">${SITE.email}</a>`;

const impressum = legal(
  "Imprint (Impressum)",
  LEGAL_UPDATED,
  "/impressum/",
  `
<p>Angaben gem\u00e4\u00df \u00a7 5 DDG / Information according to \u00a7 5 of the German Digital Services Act</p>

<h2>Operator of this website</h2>
<p>${O.name}<br>${O.street}<br>${O.city}<br>${O.country}</p>

<h2>Represented by</h2>
<p>${O.director}, Director</p>

<h2>Register</h2>
<p>Registered in ${O.register}<br>Company number: ${O.number}</p>

<h2>Contact</h2>
<p>Email: ${mail}</p>

<h2>Responsible for the content (\u00a7 18 (2) MStV)</h2>
<p>${O.director}<br>${O.street}, ${O.city}, ${O.country}</p>

<h2>About this website</h2>
<p>This website describes Open Dating Protocol, an open draft of shared rules for dating apps on AT Protocol. This website offers no accounts and no dating service. Dating apps built on the protocol, such as Cherishly, are separate services with their own legal pages.</p>

<h2>Consumer dispute resolution</h2>
<p>We are neither willing nor obliged to take part in dispute resolution proceedings before a consumer arbitration board (\u00a7 36 VSBG). Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>

<h2>Liability for content</h2>
<p>We write the content of this website with care, but we cannot guarantee that it is complete, correct and up to date at all times. As a service provider we are responsible for our own content under the general laws (\u00a7 7 (1) DDG). We are not obliged to monitor information from others that we transmit or store. Nor must we look for circumstances that point to illegal activity (\u00a7\u00a7 8 to 10 DDG). Obligations to remove or block information under the general laws remain unaffected. Liability of that kind begins only when we learn of a specific infringement; when we do, we remove the content without delay.</p>

<h2>Liability for links</h2>
<p>This website links to websites of other providers, for example GitHub, Cherishly and the Together Test. We have no influence on their content, and the provider of each linked page is responsible for it. We remove a link without delay when we learn of an infringement.</p>

<h2>Copyright</h2>
<p>The texts, images and design of this website are protected by copyright. Copying, editing, distributing or any use beyond the limits of copyright law needs the written consent of the operator. The source code of the protocol is a separate matter: it is published under the <a href="${LINKS.license}">Apache License 2.0</a>.</p>

<p>See also: <a href="/privacy/">Privacy policy</a></p>`,
  "Legal notice for opendatingprotocol.com: operator, register, contact and responsibility for content.",
);

const privacy = legal(
  "Privacy policy",
  PRIVACY_UPDATED,
  "/privacy/",
  `
<p>This policy explains which personal data is processed when you visit this website, why, on what legal basis, and what rights you have. The short version: this website sets no cookies, uses no analytics and has no forms. If you only visit, the only data processed is what your browser sends to the server that delivers the page.</p>

<h2>1. Who is responsible</h2>
<p>The controller under the EU General Data Protection Regulation (GDPR) and the UK GDPR is:<br>${O.name}, ${O.street}, ${O.city}, ${O.country}<br>Represented by its director, ${O.director}<br>Email: ${mail}</p>
<p>For any question about privacy, write to ${mail}.</p>

<h2>2. What this website does not do</h2>
<p>This site sets no cookies and uses no local storage. It uses no analytics, no tracking, no advertising networks and no social media plugins. It has no contact form, no accounts, no newsletter and no comments. The fonts are stored on this site itself, so loading a page sends nothing to a font service. Because there are no cookies, there is no cookie banner and no cookie policy.</p>

<h2>3. Hosting and server logs</h2>
<p>The site runs on a server that we rent from Hetzner Online GmbH, Industriestr. 25, 91710 Gunzenhausen, Germany. The server stands in a data centre in Finland, so the data stays in the EU. When you open a page, your browser automatically sends data that the server needs to deliver it. This is your IP address, the date and time, the page requested, the referring page, and your browser and operating system. We use this data only to deliver the page and to keep the server secure.</p>
<p>The web server keeps no log of visits. Only when a request fails with an error on the server can that error be recorded, together with your IP address, in the server\u2019s system log. Only we can read that log, and it deletes its oldest entries as it fills up.</p>
<p>We do not combine this data with other data. Legal basis: Art. 6 (1) (f) GDPR. Our legitimate interest is a website that works and is secure.</p>

<h2>4. Links to other websites</h2>
<p>This site links to GitHub, Cherishly, the Together Test and Godspeed Mission Control. Nothing is sent to them until you click a link. After that, their own privacy policies apply.</p>

<h2>5. Email</h2>
<p>If you write to ${mail}, we process your email address and the content of your message to answer you. Legal basis: Art. 6 (1) (f) GDPR, our interest in answering questions. We delete the message when the matter is settled, unless the law requires us to keep it.</p>

<h2>6. Transfers outside the EU and UK</h2>
<p>The server is in the EU, and the data stays there.</p>

<h2>7. Your rights</h2>
<p>You have the right to:</p>
<ul>
<li>ask what personal data we hold about you (Art. 15 GDPR)</li>
<li>have incorrect data corrected (Art. 16 GDPR)</li>
<li>have your data deleted (Art. 17 GDPR)</li>
<li>have processing restricted (Art. 18 GDPR)</li>
<li>object at any time to processing based on our legitimate interest, for reasons arising from your particular situation (Art. 21 GDPR)</li>
<li>complain to a data protection supervisory authority (Art. 77 GDPR), in particular in the EU country where you live or work. In the UK this is the Information Commissioner\u2019s Office (ico.org.uk).</li>
</ul>
<p>To use any of these rights, write to ${mail}.</p>

<h2>8. No obligation, no automatic decisions</h2>
<p>You are not obliged to provide personal data to visit this website. We make no automated decisions about you.</p>

<h2>9. Changes to this policy</h2>
<p>We update this policy when the website or the law changes. The date at the top shows the current version.</p>

<p>See also: <a href="/impressum/">Imprint</a></p>`,
  "Privacy policy for opendatingprotocol.com: no cookies, no analytics, and what our server processes when you visit.",
);

// ---------- 404 ----------
const notFound = `${head({ title: `Page not found | ${SITE.name}`, description: "This page does not exist. Go back to the Open Dating Protocol home page.", path: "/404.html", robots: "noindex" })}
<body class="page-legal">
<a class="skip" href="#main">Skip to content</a>
<header class="header header--solid">
  <div class="wrap header__row">
    ${wordmark}
    <nav class="nav" aria-label="Page sections"><a href="/">Home</a></nav>
  </div>
</header>
<main id="main" class="legal">
  <div class="wrap legal__wrap">
    <h1>This page has closed.</h1>
    <p class="lede-dark">It did not live in your own account, so it is gone. Go back to the start, or read the code.</p>
    <p class="actions"><a class="btn btn--primary-dark" href="/">Back to the home page</a> <a class="btn btn--ghost-dark" href="${LINKS.repo}">Code on GitHub</a></p>
  </div>
</main>
${footer}
${tail}`;

// ---------- write ----------
out("index.html", home);
out("impressum/index.html", impressum);
out("privacy/index.html", privacy);
out("404.html", notFound);
out(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${["/", "/impressum/", "/privacy/"]
    .map((p) => `  <url><loc>${SITE.origin}${p}</loc><lastmod>${SITE.built}</lastmod></url>`)
    .join("\n")}\n</urlset>\n`,
);
out("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${SITE.origin}/sitemap.xml\n`);
console.log("built");
