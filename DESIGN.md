# DESIGN.md: opendatingprotocol.com

Reading this as: a one-page project site for the Open Dating Protocol, for two audiences (builders first, people who date second), in **Persuade** mode, seen on a laptop by a developer who just followed the GitHub link, or on a phone by someone who clicked a link in a chat. Vibe: a lit window at night, a home that stays on, plain-spoken.

Hero: **Layered** (Persuade page, Layered is the floor). Legal pages: **Flat**, because they are Read pages.

## The brief

Quoted from the task (2026-12-19, D-486):

- Michael's angle: "dating apps close and take people's profiles, matches and chats with them; with the protocol, an app closing does not take your profile." That is the opening idea. No company that closed is named.
- Michael's framing, from today: "dating data should be decentralized and not owned by individual companies, so the market is levelled, democratized, for new companies."
- Origin, his words: his personal AI, Godspeed Mission Control, put his interests together (dating, virtual reality, AI, decentralized technology from his blockchain background) and came up with the Open Dating Protocol. One short "who started it" line.
- Never claim to be the first dating app on AT Protocol. At least one other dating project exists. What this adds is shared rules so any app can use the same profile.
- Spaces data is protected by access control on the hosts, not end-to-end encryption. Say so.

**What must the visitor believe by the end?** A dating profile can live in its owner's account, and every app that joins can use it, so an app closing does not take it.

**What do they do next?** Builders: "Code on GitHub" (primary), "Run your own home" (secondary). People who date: "Visit Cherishly" and the Together Test.

**The one thing to remember.** A small house with one lit window, tethered to a profile card while app windows around it come and go.

**Real assets.** None (no photos, no logo). Everything is drawn: a profile card built from the protocol's real field names and shared values, app windows, a home. No people, no stock imagery. (Visual material: drawn object plus a real command a builder can run.)

**Facts we were given** (everything on the page is one of these or is marked in Claims to confirm): README.md, spec/PROTOCOL.md (draft 0.4), deploy/self-host/FULL-HOME.md, apps/cherry-seed, LICENSE (Apache 2.0) of the protocol repository; the first home pds.opendatingprotocol.com with accounts.opendatingprotocol.com; Cherishly as first client and the Together Test; the contact address; the operator data in porchlight's legal.ts.

## Plan v1 (first instinct)

**Thesis:** a lamp left on. Deep teal night, one amber window, a profile card that stays put while apps drift past.

**Visual material:** drawn SVG/CSS objects: profile card (real field labels and shared values: About, Open to: dating, friendship; Where: in person, vrchat), a small house with a lit window, rounded app windows.

**Colour:** committed. Deep teal `#0c3834` (the hero and the statement band carry a third of the page), pale mint canvas, ink near-black teal, one amber accent `#f2b04c`.

**Type:** Bricolage Grotesque (display, optical size axis), Schibsted Grotesk (text), monospace for the install command.

**Sections:**
1. Hero (layered). Desktop: type left, composition right. Phone: type on top, composition below.
2. Why now: two side-by-side diagrams, "Today" and "With the protocol".
3. How it works: three equal cards with icons (account, apps, app closes).
4. The market statement on the teal band.
5. For builders: code on GitHub, Cherry Seed, run your own home (a code block).
6. For people who date: two cards, Cherishly and the Together Test.
7. What is true today: a list of limits.
8. Who started it, footer.

**Hero planes:** far = small faint app windows; subject = profile card with a tether to the house; near = large blurred app windows at the edges; atmosphere = grain; type on top. Far moves least, near most, pointer offset on desktop.

**First viewport:** the card and house are the loudest thing, the wordmark sits above the headline.

**One bold move:** the house with the lit window, tethered to the card.

**Motion:** the parallax, and the app windows fading as you scroll while the house stays.

## Review (Step 3, against calibration.md)

- **Three equal cards with icons for "How it works"** is the calibration §3 structure default (identical icon, heading, text). Replaced by one vertical sequence: big numerals in the margin (a real sequence, so numbers are earned), hairline rules, no cards, no icons.
- **Two cards for the people-who-date section** are the same default in a smaller size. Replaced by one band with unequal weight: Cherishly gets the button, the Together Test gets a text link and one line.
- **Why-now as two equal diagrams side by side** is a split with equal weight and hides the point. Replaced by an unequal pair: "Today" is small and muted, "With the protocol" is large and carries the page's one lit window.
- **Glow.** The lit window with a halo is the neon-glow default (§5). The window is a flat amber shape, light is shown by contrast with the dark ground only, no blur halo.
- **Monospace as a costume** (§5): kept only for the real install command, nowhere else. No mono labels, no mono dates.
- **Eyebrows, section numbers, scroll cue, version stamps** (§4): none. The status section says "draft" in a sentence, because it is information the reader needs, not a stamp.
- **Dark with one bright accent** (§1.2, dark and acid): deep teal plus warm amber is not acid green or vermilion, and the page is not dark all the way down: the hero, statement band and footer are teal, everything between is pale mint. The reason is the subject (a home with a lit window), not "tech is dark". Kept, with this reason.
- **Fonts.** Bricolage Grotesque and Schibsted Grotesk are not on the default list (§2). No serif.
- **Overcorrection (§8).** Risk: a teal field with type only. Mitigation: the hero has a drawn subject, planes and overlap, the "why" section has a real diagram, the builder section has a real command.
- **Twin test.** The plan I would make for another protocol site (Matrix, Nostr): dark hero, a network diagram, a GitHub button, three feature cards. This page differs in the one place that matters: the story is told with a person-sized object (a card) and a home, and the hero's first line is about a human loss (an app closing), not the architecture. The card/house/closing-app trio matches nothing else in the category.
- **Removal tests.** Hide the hero art: the headline still works, but the page would be a headline on teal; the art is the memorable part, so the art must stay and be strong. Hide the nav: the wordmark still names the project.
- **Label consistency.** One label per intent: "Code on GitHub" (hero, builders section, footer), "Run your own home" (hero, builders section).

## Plan v2 (built from this)

**Thesis:** a lamp left on. Apps are windows that light up and go dark; your profile is the thing that stays, in a home of its own.

**Visual material:** (1) The hero composition, drawn in CSS and inline SVG: the profile card, the home, app windows. (2) A drawn diagram of "Today" against "With the protocol". (3) The real install command in a code block.

**Colour (six roles, committed):**
- canvas `#eef3f0`, surface `#f9fbfa`
- ink `#0f2422`, ink-soft `#3f5755`
- deep `#0c3834` (hero, statement, footer), deeper `#082b28`
- accent amber `#f2b04c`, accent-ink `#1b1306`
- on-deep `#eaf2ef`, on-deep-soft `#a9c7c0`, lines `#c5d4ce` / `#1f524c`

**Type:** Bricolage Grotesque for headlines (opsz axis, tight tracking), Schibsted Grotesk for text, system monospace for the command only. Sentence case everywhere.

**Sections (desktop / phone, rough):**

1. Hero. Job: say what is lost when an app closes and what the protocol changes. Takeaway: "my profile can stay."
   ```
   desktop                                   phone 390
   [mark Open Dating Protocol]  nav          [mark]          [menu-less nav row]
   Dating apps close.        .----card--.    Dating apps close.
   Your profile shouldn't.   | About    |    Your profile shouldn't.
   lede (20 words)           | Open to  |    lede
   [Code on GitHub] link     '----------'    [Code on GitHub]
        far panels  near panels  house       [Run your own home]
                                              .--card--. (peeks in view)
   ```
2. Why now. Job: show the difference in one glance. Takeaway: an app can close, the profile does not. Wide diagram (large) with a small muted diagram above it. Short honest line: matches and chats stay with the app that holds them.
3. How it works. Job: three steps. Takeaway: you hold it, you allow apps, an app closing is survivable. A vertical sequence with big numerals.
4. The market line. Job: the bigger idea. Takeaway: nobody should own the data, so new apps can start fair. A statement on teal, set large, no metrics.
5. Build on it. Job: the builder's next step. Takeaway: it is open, runnable, one command. Text on the left, the command block and link rows (hairlines) on the right; stacked on phone.
6. Date. Job: send people who date somewhere useful. Takeaway: there is an app to try and a free test to try first. One band.
7. What is true today. Job: honesty. Takeaway: draft, beta, access control not end-to-end encryption, deleting has limits. A definition list.
8. Who started it, footer (Impressum, Privacy, contact, licence).

**Hero planes:**
- far (rate 0.5 of scroll, lags): four small app windows at 45 to 60 percent opacity with a hairline border, one ghosted and dashed (an app that closed), thin lines from card to the live ones.
- subject (rate 0.25): the profile card, tilted -2.5deg, with a dashed tether down to the home (an SVG house with one flat amber window). Card, tether and house are one plane and stay connected.
- near (rate -0.25, moves faster than the page): three large blurred app windows cropped by the hero edge at the far right and bottom. Never over words.
- atmosphere: grain on the deep teal, a vertical gradient.
- type: on top, left on desktop; above the art on phone.
- scroll payoff: as the hero leaves, the near and far app windows fade and drift away while the card and the house stay in view longest, and the window in the house brightens by contrast.
- pointer (fine pointers only): far 3px, subject 8px, near 18px.
- phone: type first, art below, less travel (60 percent of desktop), card centred about 250px wide.
- reduced motion: no movement, the composition is complete at rest.

**First viewport:** the wordmark and house card carry identity, the headline carries the idea, the primary button is visible without scrolling on desktop and phone. Four text elements: wordmark, headline, lede, buttons.

**The one bold move:** the lit window. Nothing else on the page is amber at that size.

**Motion:** the hero parallax is the authored moment. Everything else: hover and press feedback, the copy button saying "Copied".

## Claims to confirm

Things the page says that are inferred, framed by us or not directly stated in the source files. Michael or the owner of the protocol confirms each before the page goes live.

1. "Dating apps close." (and the idea that an app closing takes profiles, matches and chats with it) is stated as a general fact of the market, without naming any company. It is Michael's framing.
2. "Matches and chats stay with the app that held them. The profile is the part you can carry." The source says apps keep likes, matches and chats under their own rules and only the profile and listings are portable. Michael's wording was that an app closing does not take your profile; the page does not promise the chats.
3. The market statement ("a new app does not have to win a database before it can compete") is our wording of Michael's "levelled, democratized, for new companies". Check the wording.
4. "Other dating projects exist on AT Protocol" (from the brief, "at least one"). The page does not name them.
5. "Cherishly is the first app that uses it, and a client, not the owner of the standard." Source: README ("Cherishly is the first client, not the owner of the standard"). Whether Cherishly is currently open to all (or invite only) is not said on the page.
6. "The Together Test is a free questionnaire about what you want from a relationship." "Free" is from the brief; the description is from the Together Test's own tool description.
7. "Cherry Seed" description: "nobody swipes: you like a profile with a first message, and when the liked account likes back, you match and can chat" is from apps/cherry-seed/README.md. "Open-source" matches the repository's Apache 2.0 licence once it is public; its own README says "see LICENSE once published".
8. The code repository goes public today (brief). The page links to https://github.com/MichaelZelbel/open-dating-protocol and to files in `main`; those links 404 until it is public.
9. The origin line: "Michael Zelbel's personal AI, Godspeed Mission Control, put his interests together ... and came up with the Open Dating Protocol." From his words today. Naming him as the person behind it is a decision for him.
10. Draft number "0.4" comes from the title of spec/PROTOCOL.md ("draft 0.4").
11. Legal: Impressum and privacy policy are adapted from the Porchlight (Cherishly) pages and use exactly OPERATOR and LEGAL_UPDATED from legal.ts. The operator is a UK limited company while the site is run from Germany; the imprint keeps the model's German wording (Section 5 DDG). The privacy policy's date (19 December 2026) is our choice, since the model's LEGAL_UPDATED (17 November 2026) predates this site. GitHub's postal address, its role as processor and the data-transfer basis (EU-US Data Privacy Framework or standard contractual clauses) are stated from general knowledge of GitHub's published terms, not verified against GitHub's current statement today. A lawyer or Michael should read both pages once.
12. "Apache 2.0": the repository has the Apache 2.0 LICENSE.

## Verification log

(filled in after the build: check script runs, screenshots, reviewers)
