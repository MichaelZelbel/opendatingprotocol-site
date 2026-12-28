// One place for the facts every page shares. build.mjs reads this; nothing else repeats them.

export const SITE = {
  name: "Open Dating Protocol",
  origin: "https://opendatingprotocol.com",
  email: "support@opendatingprotocol.com",
  tagline: "Dating apps close. Your profile shouldn\u2019t.",
  description:
    "Open Dating Protocol is a draft set of shared rules for dating apps on AT Protocol. Your dating profile lives in your own account, and any app you approve can use it.",
  built: "2026-12-28",
};

export const LINKS = {
  repo: "https://github.com/MichaelZelbel/open-dating-protocol",
  spec: "https://github.com/MichaelZelbel/open-dating-protocol/blob/main/spec/PROTOCOL.md",
  cherrySeed: "https://github.com/MichaelZelbel/open-dating-protocol/tree/main/apps/cherry-seed",
  cherrySeedServer: "https://github.com/MichaelZelbel/open-dating-protocol/blob/main/deploy/self-host/README.md#cherry-seed",
  homeGuide: "https://github.com/MichaelZelbel/open-dating-protocol/blob/main/deploy/self-host/FULL-HOME.md",
  license: "https://github.com/MichaelZelbel/open-dating-protocol/blob/main/LICENSE",
  cherishly: "https://cherishly.love",
  togetherTest: "https://togethertest.org",
  godspeed: "https://godspeedmissioncontrol.com",
  githubPrivacy:
    "https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement",
};

// Operator data: copied exactly from dev/porchlight/src/lib/legal.ts (OPERATOR, LEGAL_UPDATED).
export const OPERATOR = {
  name: "Zelbel Limited",
  street: "69 Great Hampton Street",
  city: "Birmingham, B18 6EW",
  country: "United Kingdom",
  director: "Michael Zelbel",
  register: "Companies House, England and Wales",
  number: "05981833",
};

export const LEGAL_UPDATED = "17 November 2026";

// This site's privacy policy is new, so it carries its own date (Porchlight's model date predates the site).
export const PRIVACY_UPDATED = "20 December 2026";

export const NAV = [
  { href: "/#why", label: "Why" },
  { href: "/#how", label: "How it works" },
  { href: "/#build", label: "Build" },
  { href: "/#date", label: "Date" },
];

export const COMMAND = [
  "git clone https://github.com/MichaelZelbel/open-dating-protocol.git",
  "sudo bash open-dating-protocol/deploy/self-host/install-home.sh",
];
