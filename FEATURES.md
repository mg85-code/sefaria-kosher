# Sefaria feature parity checklist

Rule for every feature: allowlist only. Anything not approved is hidden or blocked.
JPS old and new out. Reform, Conservative, Hadar, YCT out.
Modern Orthodox and Zohar/Kabbalah held out until Mendel says otherwise.
Metsudah English is provisional, pending Mendel approval.

## How Sefaria works, and why (from developers.sefaria.org)
- A sefer is an **Index** (title, categories, schema, authors). An edition or
  translation is a **Version** of that Index. That is why filtering must check
  both: an approved sefer can still carry a blocked translation (JPS), and an
  approved version title can sit on a blocked sefer.
- A **Ref** (Genesis 1:1, Berakhot 2a) is the one address for every segment.
  Schema (JaggedArrayNode, addressTypes like Talmud daf/amud) tells the app how
  refs are built, so Contents, Previous/Next, and continuous scroll all come
  from the same structure. The texts API returns next/prev refs, so the reader
  never guesses what comes after a section.
- **Links** are a graph between segments: commentaries, cross-references,
  parallel passages. Tapping a verse asks the links API for that exact segment,
  which is why commentary opens in place instead of a separate search.
- **Calendars** returns daily learning (parsha, Daf Yomi, Tanya Yomi...) as refs,
  so Today is just a filtered list of refs to open.
- **Search** is Elasticsearch over segments. Each hit carries ref, version,
  lang, and categories, which is what makes strict client-side filtering
  possible: check title and version before anything renders.
- **Topics and Sheets** mix sources of every kind on one page, with no per-item
  version control strong enough for our rule. That is why they stay out.
- **Lexicon** (words API) is a dictionary keyed by Hebrew headword, used for
  double-tap lookup.

## Done in v4
- Full-text search inside seforim (POST /api/search-wrapper, CORS verified live
  2026-12-16). Every hit is filtered before rendering: title must be in the
  approved index and pass the allowlist with the hit categories, and the
  version must be approved (Hebrew, or Metsudah English). Snippets come only
  from hits that passed both checks. Leakage tests with mock JPS, Zohar,
  Sacks, Steinsaltz, and Modern Commentary hits render zero of them.
- Continuous scroll: next section loads inline with a divider, title and URL
  update, "Keep reading" button fallback, auto-append on scroll.
- Commentary English where an approved Metsudah English version exists
  (for example Rashi Chumash, Metsudah Publications), labeled with version.
  Otherwise Hebrew only, labeled. Versions are checked first, so a blocked
  English version is never even requested for display.
- Author pages from approved index titles and categories (Rashi, Rambam,
  Alter Rebbe, Chofetz Chaim, and every approved "X on ..." commentator),
  plus "By author" button on Contents from the raw index authors field.
- Today checkmarks: mark each item done, count for today, day streak, total
  finished. Saved on device.
- Saved page with tags: add tags, filter chips, remove. History page with
  clear. Settings page: language, layout, nikud, theme Day/Night/Auto, text
  size, all saved. Help/About page with the kosher rule and attribution.
- Download page: Android app button (/dl/kosher-sefaria.apk), install steps,
  PWA install prompt handling with Add to Home screen fallback.
- Share: Share Seforim button and reader Share use the phone share sheet,
  WhatsApp fallback, copy-link fallback. Share text carries the ref and link.
- WhatsApp card: Open Graph and Twitter meta with a 1200x630 og-image.png
  (cream/navy/gold, Seforim, Kosher Sefaria, ספרים), favicon, apple-touch-icon,
  theme-color.
- Print view cleaned: no nav, controls, or buttons; text and title only.
- Design refined: warmer cards, bigger reader type, clearer bottom sheet,
  five-item bottom nav (Home, Library, Today, Saved, More), quick tiles,
  day/night contrast checked.
- Filter v4: allowlist synced (Metsudah anywhere in a version title counts,
  since titles vary), popup unchanged in spirit, zip rebuilt.

## Done in v3 (ease and convenience)
- Continue first on Home, one tap back to exact ref and line; place saved per sefer while scrolling
- Bottom nav frozen on phone, big tap targets (44px), focus rings
- Live search suggestions as you type, approved only; recent searches; forgiving spelling
- Today cached for instant open, first items prefetched when idle
- Reader: sticky Back/Contents/Save bar, reading progress, big Previous/Next
- Tap verse/Gemara line: commentary bottom sheet; Contents drawer over reader
- Back uses real history; deep links; scroll restored
- PWA: installable, manifest and icons, service worker, last-read text offline
- Filter: popup On status, one-press clean Seforim or filtered Sefaria

## Done in v2
- Library browse by category, subcategory chips with counts, search in section
- Search approved titles, Hebrew titles, aliases, ref jump (Bereshis 1:1, Brachos 2a)
- Contents picker from schema: chapters, daf/amud, simanim, parts, siddur sections
- Text: Hebrew, English, Both; side by side or stacked; nikud; font; night mode
- Tap a segment: commentaries and links by type, approved only
- Hebrew versions picker, approved versions only; dictionary double-tap
- Today: parsha, Daf Yomi, Halakhah Yomit, Tanya Yomi, Daily Mishnah, Daily Rambam
- Continue, Saved, notes, highlights, share, copy, print, keyboard shortcuts
- Blocked place page; index cached on device
- Filter extension for original Sefaria: hides blocked links, results, versions, Sheets

## Parity matrix
| Sefaria feature | Status | Note |
|---|---|---|
| Library browse / table of contents | Done | Approved categories only |
| Title and ref search | Done | Aliases, Hebrew, typo tolerance |
| Full-text search | Done v4 | Hard title+version filter, leakage-tested |
| Reader, versions picker | Done | Approved versions only |
| English translation | Partial | Metsudah only, provisional; else Hebrew labeled |
| Commentary panel per segment | Done | Bottom sheet, English where Metsudah exists |
| Cross-references / links graph | Done | By type, approved only |
| Continuous scroll | Done v4 | Inline next section + button |
| Calendars / daily learning | Done | Filtered refs, checkmarks v4 |
| Dictionary / lexicon | Done | Double-tap Hebrew word |
| Authors | Done v4 | From approved titles/categories |
| Saved, notes, highlights, history | Done | Local only, tags v4 |
| Settings | Done v4 | Language, layout, nikud, theme auto, size |
| Share / deep links | Done | WhatsApp card v4 |
| Topics | Blocked for now | Topic pages mix unapproved sources; rebuild only if provably filtered |
| Sheets | Blocked | User content, cannot be strictly filtered |
| Account and sync | Later | Needs backend and Mendel decision; no fake account |
| Public notes / social | Blocked | Unfiltered user content |
| Chrome Web Store filter | Later | Needs store listing so install is one press |
| More English translations | Later | Each needs approval and license check |

## Blocked by kosher rule
- Sheets, public notes, social features: unfiltered user content.
- Reform, Conservative, Hadar, YCT, egalitarian sources: hidden and blocked.
- JPS translations old and new: hidden and blocked.
- Modern Orthodox and Zohar/Kabbalah: held out until Mendel decides.
- Unapproved translations and versions: never shown in picker, search, or text.

## Still needs work (honest, in order)
1. Real-device testing on Mendel phone; live full-text search feel and speed.
2. More approved English translations and commentary English, after approval and license check.
3. Topics rebuilt from approved seforim only, if it can be proven safe.
4. Account and sync across devices (saved, notes, highlights, place, streak).
5. Chrome Web Store listing for one-press filter install.
6. Swipe between sections; richer author bios from approved sources only.

## Done in v5 (audit fix list, Mendel approved "do it all")
- Printed-sefer design on every screen: paper white, ink, burgundy binding
  accent, double rules, Hebrew masthead first, underlined search, contents
  rows with dotted leaders, burgundy verse numbers, plain text nav. No pills,
  icon tiles, hero, or cream/navy/gold classic AI look.
- Stranger-simple home: Continue, search, Today, Library. Authors, History,
  Settings, Get app, Help, and Share live in More. Plain words:
  "Sefaria, only kosher seforim."
- Hebrew-first names in masthead, headings, Today, Library, search
  suggestions and results, browse, contents, reader title, authors, history,
  and full-text results. English second.
- Reader clarity: Tools renamed Reading, Today checkmark labeled Done,
  search examples and all tap targets 44px or more, sheet and drawer slide.
- Desktop and tablet: top text nav instead of phone bottom nav, home with
  Today and a sticky Library side column, wider reader column, two-column
  browse. Not a stretched phone column.
- Speed: search suggestions debounced 160ms with a result cache, browse
  search debounced, next section prefetched when idle, text responses cached
  in memory, index and Today cached on device, service worker cache v5.
- WhatsApp card, icons, manifest, filter popup, and APK splash/theme redone
  in the printed-sefer style. APK version 5 (5.0), same signing key and
  package, hosted at /dl/kosher-sefaria.apk.

## Done in v6 (Mendel: v5 unclear, like original Sefaria)
- Clear Sefaria-like design: white cards, teal actions, category color bars,
  bottom nav with icons and labels, one main action per screen, short labels,
  no extra words. Home asks "What do you want to learn?" with Search first,
  then Today, then Library.
- Source audit Dec 16, 2026: approved 2,155 -> 5,680 of 6,677 titles; verify pass Dec 16, 2026 -> 5,730 (classic Haggadah/Halakhah/Midrash/Geonim commentaries back in; Reggio and Linear editions held out).
  Classic kosher categories wrongly excluded are back: Tanach Rishonim and
  Acharonim (Ibn Ezra, Rabbeinu Bahya, Ralbag, Chatam Sofer...), Mishnah
  Acharonim, Bavli and Yerushalmi Acharonim, Mishneh Torah and Shulchan
  Arukh nos'ei keilim (Magen Avraham, Kesef Mishneh...), Tur and its
  commentaries, Chassidus other works (Bnei Yissaschar...), Responsa
  Rishonim and Acharonim, Halacha Acharonim, classic liturgy and mussar.
  Held out for Mendel: Shadal, Reggio, Rav Kook Shabbat HaAretz, Koren and
  Linear siddurim, Sacks, Machzor Yom Ha'atzmaut, Flames of Faith,
  Sha'arei Torat guides, Modern Responsa, Zohar/Kabbalah, Modern Orthodox.
  Suspicious-title scan of approved list: zero Sacks/Steinsaltz/JPS/Reform/
  Conservative/Koren.
- Translation selector in reader: Hebrew text and English translation
  dropdowns, approved versions only, choice remembered per sefer, clear
  note when only one approved English (Metsudah) or none. JPS and blocked
  versions never listed.
- New: swipe left/right between sections, search filter chips by category,
  Daily plans page, Topics page from approved seforim only, author search,
  Saved folders (was tags), Backup export/import and notes export.
- Accessibility: focus outlines, 44px targets, reduced motion, night mode,
  text size, RTL Hebrew, plain empty/loading/error states.
- Account sync not faked: Backup export/import instead. Transliteration and
  audio: no approved source verified, not added.
- Icons, WhatsApp card, APK v6 same signing key, filter v6 zip in repo.

## Verify pass Dec 16, 2026 (v6.1)
- Live checked: home, library, today, saved, more, plans, topics, backup, settings, help, download, history, authors, reader, contents, search, full-text, translation selector, commentary, note, save, night. Mock-API browser test 45 checks.
- Fixed: No English now hides English even if API returns it; service-worker guard for webviews without SW; Reggio/Linear held; classic commentaries approved (5,730 total).
- APK v6 hosted, WhatsApp card live, GitHub pushed.

## Done in v7 (Mendel Dec 16 evening: dark and white as night/day, direction 3 too babyish)
- Day look = direction 2 light minimal premium: white, black, lots of air,
  left-aligned "What do you want to learn?", gray pill search, Today as clean
  rows with check circles, big black Continue button, Library as plain chips.
- Night look = direction 1 dark classy: black, warm white, one amber accent.
  No direction-3 category colors anywhere.
- Applied to all screens: home, library, today, saved, more, reader,
  commentary sheet, contents, search, authors, topics, plans, settings,
  help, download, backup. Few words, clear buttons, organized text:
  Hebrew first, English under it on phone, translation selector at top of
  reader (Hebrew text + English translation, approved only, remembered).
- Mendel decision Dec 16, 2026: Steinsaltz in (incl. William Davidson
  Talmud English), Koren in (translations and siddurim/machzorim), Lord
  Jonathan Sacks in (all his works on Sefaria). "Don't cancel out everyone."
  Still out: Reform, Conservative, Hadar, JPS old and new. Still held:
  Zohar/Kabbalah, Shadal, Reggio, Rav Kook Shabbat HaAretz, Machzor
  Yom Ha'atzmaut, Flames of Faith, Sha'arei Torat guides, Modern Responsa,
  non-Koren Linear editions.
- Re-audit against live Sefaria index Dec 16, 2026: 5,933 approved of
  6,677 titles (was 5,730). Steinsaltz 163 titles, Sacks 37, Koren 3
  siddur/machzor titles, plus Koren/Steinsaltz/Sacks English versions in
  the translation selector. Suspicious-title scan: zero JPS, Reform,
  Conservative, Hadar, Etz Hayim, Mishkan, Zohar, Kabbalah, Shadal, Reggio.
- English approved now: Metsudah, Steinsaltz/William Davidson, Koren,
  Jonathan Sacks. Selector order Metsudah, Steinsaltz, Koren, Sacks.
- WhatsApp card, icons, manifest, filter popup redone black/white/amber.
  APK v7 (7.0), same package and signing key, hosted /dl/kosher-sefaria.apk.
  Filter v7.0 zip in repo, not sent to Mendel.
- Tested mock-API headless browser 30/30: home, Today done, suggestions,
  reader Hebrew/English, selector (Metsudah/Steinsaltz/Koren, no JPS),
  commentary Rashi no Zohar, save, tools, contents drawer, night, library,
  more/settings/help/download/backup/plans/topics/authors/history/saved,
  browse, full-text no blocked leakage. Screenshots day+night inspected;
  critical-eye fixes: Today rows not cards, done check circle, Library
  chips not tall, headings not under top bar, selector above text.
- Still open for Mendel: Zohar/Kabbalah, Shadal/Reggio and other held
  items above, final name/domain, GitHub Pages one-step enablement,
  phone feel check.

## v7.1 (Dec 16, 2026 evening, Mendel phone feedback)
- Reader default Hebrew only; Both only if chosen. Stored Both migrated.
- Hebrew spacing/bidi fixed across Today, rows, headings, reader.
- Search magnifying glass; smaller home heading; "only kosher seforim"
  moved to brand line and footer.
- Library drill-down like Sefaria: Tanach > Chumash/Neviim/Kesuvim/Targum/
  Rishonim/Acharonim/Modern; Talmud > Bavli/Yerushalmi > sedorim > masechtos;
  mefarshim under each sefer in Contents; breadcrumbs; counts labeled.
- Back top-left; Previous/Next static at bottom with target names.
- One Aa Reading sheet: Language, English translation (short names),
  Hebrew text, Text size slider, Nikud, Taamim (new, off by default), Night,
  Share/Copy/Print. No nested buttons.
- Obvious English translation selector in reader. Root cause of missing
  selector/text: wrong versions endpoint (/api/versions 404); fixed to
  /api/texts/versions. Timeout 15s + one retry; clear Loading text.
- Verse/segment numbers clear small pills in every language mode.
- Commentary picker: no pills. Searchable grouped list rows (Targum/
  Rishonim/Acharonim/Modern), names in chosen language only, deduped with
  parts count, selected row highlighted with check and stays, sheet height
  stable (verified same height tapping through), name shown above text.
- Download page clear: 1 Android app, 2 Install on phone, 3 Computer
  filter for original Sefaria.org with Download filter button
  (/dl/kosher-sefaria-filter.zip hosted live) and plain Chrome steps.
- Comparative pass vs Sefaria/Torah Texts: added Taamim toggle, Today
  prev/next day, Random sefer, copy segment text, commentary count.
  Not added: Sheets (blocked by kosher rule), account sync (Backup instead),
  audio/transliteration/manuscripts (no approved source verified),
  compare-texts and richer topics graph (later).
- Approved English: Metsudah, Steinsaltz, Koren, Sacks (Mendel Dec 16).
  5,933 approved. JPS/Reform/Conservative/Zohar still out.

## v8 (Dec 16, 2026 night) — one language, order like a frum yid
- ONE language everywhere from the setting (default Hebrew): sefer names, categories, Today, reader title, mefarshim, search, authors, history, plans, topics. No more Hebrew+English duplicated on every row. Both only for reader text when explicitly chosen; saved Both migrated to Hebrew once.
- Hebrew right-aligned like a Hebrew sefer; English left. Category order Tanach, Mishnah, Talmud... reading right to left in Hebrew mode.
- Reader title one language; pasuk numbers from the real place (Vayigash starts 18); Keep reading / Previous / Next correct Hebrew chapter numerals (בראשית מ״ה).
- Smaller neater controls, more air, classy day (white) / night (dark gold), no babyish colors.
- Journeys tested on mock: Today's Chumash Vayigash + Rashi list, Daf Yomi Berakhot 2a + Tosafos, Tanya Yomi, Mishnah, Halacha, Continue, translation selector (Metsudah/Steinsaltz/Koren, no JPS), download page.

## v8.4 loading fix (Dec 16, 2026 night)
- Root cause of "nothing is loading": startup awaited Sefaria's 4MB
  /api/index before Today or the reader could run; a timeout left a
  blank site. Approved index is now bundled as index-data.json
  (5,934 seforim, 113KB gzipped), re-filtered through the allowlist
  in the browser. Regenerate it from /api/index + allowlist.js when
  the allowlist changes.
- Init loads index, Today, and the open page in parallel; one slow
  call cannot blank the site. Today shows last known items instantly.
- Hebrew-only reading skips the versions call and English payload.
  Range chapters load in parallel. Today items prefetch into the
  reader cache when idle. fetchJSON dedupes, 9s timeout, retries
  only transient errors (429/5xx/network) with backoff.
- Service worker seforim-v8.4: separate capped API cache, never
  caches the 4MB index, stale-while-revalidate texts/calendars.
- Suggested seforim on Home; Topics expanded to 18 with counts.
  Sefaria topic pages themselves stay out (mixed sources); topics
  here are rebuilt from approved seforim only.

## v8.8 (Dec 17, 2026, Mendel rule: Reform/Conservative out, everything else in)
- Re-scanned live Sefaria index (6,677 titles): 6,609 approved (was 5,934).
  Restored: Zohar/Kabbalah (incl. Arizal, Ramchal, Baal HaSulam), Modern
  Orthodox, Shadal, Reggio, Kehati, Peninei Halakhah, Rav Kook, Berkovits,
  Sha'arei Torat guides, Modern Responsa, Linear siddurim, Machzor
  Yom Ha'atzmaut, Flames of Faith, dictionaries/reference, Targumim.
  Library now has Kabbalah and Reference tiles.
- Still out: Reform, Conservative, Hadar, egalitarian, YCT/Open Orthodox
  (Lindenbaum), JPS old/new, Everett Fox, Dirshuni, The Torah: A Women's
  Commentary (Reform), Daf Shevui, Rereading the Rabbis.
- Held to ask Mendel: Second Temple (Philo 33, Apocrypha 15, Josephus 3,
  Megillat Ta'anit), BDB dictionary (Christian scholars), wartime/chaplain
  interdenominational responsa. Questionable but in per rule: Cassuto,
  Leibowitz, Mishnat Eretz Yisrael, English/German Mishnah commentary,
  women halacha writers (Tikochinsky, Zimmerman).
- English versions: added Silverstein Rashi, Jachter, Peninei, Kehati.
  Sefaria Community Translation and Septuagint stay out.
- Reader clean: search-in-sefer behind a button, meta line removed,
  commentary sheet Hebrew labels/groups/search, sticky tabs+search,
  list scrolls separately, selected check, smooth sheet.
- Name: Sefaria name/logo are trademarked (developers.sefaria.org);
  "Kosher Sefaria" as brand/domain risky without written permission.
  Suggested: Frum Seforim / Kosher Seforim, "Powered by Sefaria".
