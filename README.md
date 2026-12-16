# Seforim · Kosher Sefaria

Live: https://sefaria-kosher.web.app

Sefaria, only kosher seforim. Text is shown live from Sefaria, not copied.
Only approved kosher seforim appear in browse, search, text, commentaries, and links.

v5 is the printed-sefer design: paper white, ink, burgundy binding accent,
Hebrew first everywhere, simple home (Continue, search, Today, Library),
plain text nav, real desktop layout, labeled Done checkmarks, and faster
debounced/cached search. It keeps full-text search inside approved seforim
(hard title and version filter), continuous scroll, commentary English
where a Metsudah version exists, author pages, Today checkmarks and streak,
Saved tags, History, Settings, Help, a Download page with the Android APK,
and a WhatsApp share card (`og-image.png`, 1200x630, source `og-image.svg`).

Also included: a Chrome filter for the original Sefaria site, in `filter/`.
It keeps the original Sefaria pages and hides what is not on the approved list.

## Rules
- Allowlist only. Anything not approved is hidden or blocked.
- No Reform, Conservative, Hadar, or YCT sources.
- JPS translations, old and new, are out.
- Modern Orthodox and Zohar/Kabbalah are held out until approved.
- English is Metsudah where available, provisional pending approval. Otherwise Hebrew only.
- Sheets are blocked.

## Files
- `index.html`, `allowlist.js`, `manifest.webmanifest`, `sw.js`, icons, `og-image.svg`: the platform (installable PWA). GitHub Pages can serve this folder as is. `og-image.png` is hosted on Firebase (the GitHub push tool is text-only).
- `filter/`: Chrome extension and userscript for sefaria.org. See `filter/INSTALL.txt`.
- `allowlist.js`: the shared approved list. Platform and filter use the same rules.
- `FEATURES.md`: feature parity checklist, done, partial, blocked, later.

## Adding a sefer
Only after approval: add the exact title or classic prefix in `allowlist.js`,
copy the same file into `filter/`, rebuild the filter zip, redeploy.

This project is not made by Sefaria. Text and links: Sefaria (sefaria.org).
Version license is shown with each text.
