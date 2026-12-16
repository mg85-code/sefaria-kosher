# Sefaria feature parity checklist

Rule for every feature: allowlist only. Anything not approved is hidden or blocked.
JPS old and new out. Reform, Conservative, Hadar, YCT out.
Modern Orthodox and Zohar/Kabbalah held out until Mendel says otherwise.
Metsudah English is provisional, pending Mendel approval.

## Done in v2
- Library browse by category, subcategory chips, search inside a section
- Search approved titles, Hebrew titles, aliases (Bereshis, Brachos), basic typo tolerance
- Ref jump from search (Bereshis 1:1, Brachos 2a)
- Contents picker from each sefer structure: chapters, daf/amud, simanim, parts, siddur sections
- Text reading: Hebrew, English, Both; side by side or stacked
- Nikud on/off (also removes cantillation marks)
- Font size, night mode, settings saved on device
- Tap a verse or Gemara line: connections panel for that exact segment
- Commentaries by segment, approved only, read inline or open full place
- Cross-references and other links by type, approved only
- Hebrew versions picker, approved versions only
- Dictionary lookup: double tap a Hebrew word
- Today: parsha, Daf Yomi, Halakhah Yomit, Tanya Yomi, Daily Mishnah, Daily Rambam, filtered
- Continue reading, Saved places, history on this device
- Notes and highlights per place, saved on this device
- Share, copy place, print view
- Keyboard: slash search, arrows previous/next, plus/minus font, Escape home
- Previous/next at bottom, direct place links, blocked place page
- About line for a sefer in Contents, version and license shown
- Index cached on device for faster repeat opens
- Filter extension: hides blocked links, search results, version items, Sheets; blocked page with way back; popup


## Done in v3 (ease and convenience)
- Continue first on Home, one tap back to exact ref and line; place saved per sefer while scrolling
- Bottom nav frozen on phone: Home, Library, Today, Saved; big tap targets (44px), focus rings
- Live search suggestions as you type, approved only: titles, Hebrew, aliases, exact ref (Bereshis 1:1)
- Recent searches chips; clear search button; keyboard arrows/Enter/Escape in suggestions
- Forgiving spelling: Bereshis/Bereishit, Brachos/Berakhot, Shabbos/Shabbat and more aliases
- Today cached for instant open, first items prefetched when idle
- Reader: sticky Back/Contents/Save bar, reading progress bar, big sticky Previous/Next on phone
- Tap verse/Gemara line: commentary bottom sheet over the page, close and you are exactly where you were
- Contents drawer over reader, no losing your place; Start reading becomes Continue when a place is saved
- Back uses real history; deep links for ref, contents, library, today, saved; scroll restored
- PWA: installable, manifest and icons, service worker caches shell and Sefaria responses, last-read text offline
- Library subcategory chips show counts; Saved gives a clear message when empty; toast on save
- Filter v3: popup shows On status, one-press clean Seforim or filtered Sefaria, simpler install/update steps

## Still needs tons of work (honest, in order)
1. Full text search inside seforim, only with proven strict filtering of every result and version
2. More approved English translations and commentary English, after approval and license check
3. Continuous scroll into next chapter/daf, and swipe between sections
4. Account and sync across devices (saved, notes, highlights, place)
5. Author pages and topics rebuilt from approved seforim only
6. Chrome Web Store listing so the filter installs in one press, no Developer mode
7. Real-device testing on Mendel phone, and live Sefaria API retest when rate limit clears

## Partial
- Full text search inside seforim: not used yet. Search is titles, Hebrew titles, aliases, and places.
  Reason: strict filtering of every result and version needs more testing.
- English translations: Metsudah Chumash only where available. Other seforim are Hebrew only for now.
- Commentary English: Hebrew only for now.
- Continuous scroll into next chapter: Previous/Next buttons instead.
- Author pages: about line only, no author library yet.
- Topics: not shown. Topic pages mix approved and unapproved sources.
- Account, sync, public notes: local on this device only. No fake account.

## Blocked by kosher rule
- Sheets: blocked. User sheets can contain anything and cannot be strictly filtered yet.
- Reform, Conservative, Hadar, YCT, egalitarian sources: hidden and blocked.
- JPS translations old and new: hidden and blocked.
- Modern Orthodox and Zohar/Kabbalah: held out until Mendel decides.
- Unapproved translations and versions: never shown in picker, search, or text.

## Later, if Mendel wants
- Full text search with strict result filtering
- More approved English translations after approval and license check
- Author pages with approved seforim only
- Topics rebuilt from approved seforim only
- Account and sync across devices
- Chrome Web Store listing so filter installs in one press
