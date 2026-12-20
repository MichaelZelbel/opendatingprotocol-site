# opendatingprotocol.com

The one-page site of the [Open Dating Protocol](https://github.com/MichaelZelbel/open-dating-protocol), served from the owner's own server (Caddy, which pulls `main` every five minutes).

The files at the root are the output; the server runs no build. To change the site, edit `src/` and `build.mjs`, then run:

    node build.mjs                 # writes index.html, impressum/, privacy/, 404.html, assets/, sitemap.xml, robots.txt
    node tools/make-images.mjs     # only when the logo or link preview changes: favicon set and og.png (needs playwright and Chrome)

Shared facts (operator data for the legal pages, links, the install command) live once in `src/data.mjs`. The operator data is copied exactly from `dev/porchlight/src/lib/legal.ts`.

`DESIGN.md` holds the design read, the plan, the review, and the claims the owner must confirm.

Fonts are self-hosted (Bricolage Grotesque and Schibsted Grotesk, SIL Open Font License, licences in `src/fonts/`). The site sets no cookies and has no analytics.
