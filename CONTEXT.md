# 🖤 PROJECT CONTEXT — Birthday Experience for My Love

> This file holds the FULL story and plan for this project.
> If you open this folder on another computer or in a new Claude session,
> read this file first and you will know everything.

---

## 💡 What this project is
A **birthday website** for a girl the creator has **feelings for** — NOT a
normal website, and NOT (yet) his girlfriend.

⚠️ TRUE PREMISE (important — build from this, honestly):
- They are **friends**, not a couple. There are **no "couple memories"** —
  the site must NOT pretend they are together ("our memories", "I love you",
  "always yours" etc. are being removed / rewritten).
- They have **drifted** and don't talk much now. Before, she "kind of liked"
  him too.
- Her **birthday is the moment** he's using to finally be honest and **tell
  her how he feels** (more than friends). It is a sincere **confession**.
- The power is **HONESTY, not pretending.** Sincere + a little playful. It
  should feel like a gift she keeps, and give her room — never pressure her.
- He's nervous: this could change everything. Goal: she feels surprised and
  touched, not cornered.

It must still be a deep, emotional **experience**, carried by music.

## 🎯 The vision (very important)
- It is **NOT a scroll page.** ❌ scrolling
- It is a **step-by-step journey.** ✅ one step at a time.
- She does something → it responds → the next step unlocks.
- She **cannot skip ahead.** Each moment must be earned by her action
  (tap, answer a question, find something, light a candle, choose, etc.).
- **Music** plays through the whole thing and sets the emotion.
- Every step is hand-built and emotional. Ends with a final moment she
  will never forget.
- Must work **perfectly on her phone** (that is where she'll open it).

### Example of the step flow (just an idea, not final)
1. Dark screen, one soft light: "Before you open this… press here." → she taps
2. Music begins. A question: "Do you remember the first time we met?" → she answers
3. Her answer brings a memory alive — photo + a few words + feeling
4. A small thing she must DO → unlocks the next moment
5. … continues … → final message

---

## 🛠️ Tech
- Plain **HTML + CSS + JavaScript** (no framework needed to open it — just double-click).
- Fonts: Cormorant Garamond, Great Vibes, Poppins.
- Style chosen: **Romantic & elegant** (soft rose, cream, gold).

## 📁 Folder structure
```
the websit dec 7/
├── index.html        ← main page
├── CONTEXT.md        ← THIS file (the full plan)
├── README.md         ← simple how-to guide
├── css/style.css     ← design
├── js/script.js      ← interactions
├── images/           ← her photos (name them 1.jpg, 2.jpg …)
└── music/            ← the song (name it song.mp3)
```
> STATUS (updated): Scroll skeleton REPLACED → then re-skinned.
> The look is now a **playful SCRAPBOOK** (inspired by a reference the creator
> shared: a "Birthday Surprise interactive website" with episodes, letters,
> polaroids, film strips, games, virtual gifts). Light cream paper, washi tape,
> polaroids, handwritten + marker fonts, stickers.
> It is still a **locked step-by-step journey** — one page at a time, she
> CANNOT skip; each page unlocks the next when she acts. Music throughout.
>
> HER NAME: full name **Fathima Shadha**; she is called **Shadha** — use
> "Shadha" EVERYWHERE in the displayed content. (Turning **20** — "20" sticker used.)
>
> The **4** scrapbook pages right now:
>   1. THE HOME PAGE — a FULL collage: "Happy Birthday" + her CHILDHOOD photo
>      (her_child_image.png) centre, "20" balloon, cat, cakes, flower, hearts
>      filling every side. "tap the cake" → music starts → teasing ask:
>      "see your surprise?" YES 🎁 / "not interested" 😒. Pressing NO begs
>      harder (yes grows, no shrinks) then gives in after ~6s and opens. 
>   2. THE SURPRISE — a HANDWRITTEN DIARY (per a detailed spec the creator
>      gave: notebook look, handwritten cursive fonts, ruled aged paper,
>      polaroids + washi tape, wooden-table bg, mahogany/cream palette,
>      mobile-first). A closed mahogany notebook on a wooden table ("a little
>      diary for Shadha · open me"). Tap → the cover swings open → handwritten
>      pages she turns by SWIPE or tap: 1) Happy Birthday (+polaroid),
>      2) A Little About You, 3) Little Things (+polaroid), 4) A Wish For You,
>      5) One Last Thing → last page reveals "continue →" to the letter.
>      Page photos go in images/book/ (uses age-20.jpg, age-15.jpg now).
>      Page words are PLACEHOLDERS in js/script.js (diary PAGES array).
>      Built VANILLA JS/CSS (NOT React — keeps "just open it"). The spec
>      referenced an attached image Claude could NOT see — can match it closer
>      once that image + any paper/flower assets are given. (Replaced the
>      life flip-book.)
>   3. THE LETTER — a VINTAGE aged-paper letter, kept CALM/peaceful (no
>      confetti, no sparkles — "she needs peace"). Shown CLOSED as a real
>      ENVELOPE (kraft paper, pocket seams, red WAX SEAL "S" on the flap,
>      "tap to open ♡"). Tap the flap → it swings open (rotateX) → the folded
>      letter SLIDES UP and OUT of the envelope → then UNFOLDS to full size
>      while the envelope dissolves away. Reveals: "For You" cursive title
>      (Great Vibes), typewriter body (Special Elite) "Dear Shadha… ( your
>      words will live here )", sign-off, a roses bouquet in the corner, then
>      "start again". The envelope is built with layered divs: .env-back (z1),
>      .env-letter (z2), .env-front pocket that MASKS the letter (z3), .env-flap
>      (z4). JS (vintageLetter IIFE) toggles .opening → .rising → .unfolded on
>      .js-env with timed steps; "start again" resets it to CLOSED. REAL words
>      coming later; creator may add pressed-flower / paper-texture assets.
>      LETTER WORDS were rewritten (Dec 2026) to a grounded, sincere
>      confession — no clichés, gives her room — signed "with love, Salman".
>      At the bottom a dark "one last thing ♡" button (.last-thing /
>      .js-to-video) appears ONLY after she's read the letter → page 4.
>   4. THE FINAL VIDEO — an all-DARK (black) closing page (.step--video).
>      Tapping "one last thing" turns the screen dark, FADES OUT the song,
>      holds on black for 3s showing a soft breathing heart (so it never
>      looks frozen), then the clip FADES IN and plays WITH its own sound
>      (a cinematic vignette frames it). Tap video = pause/resume; on end a
>      ↻ replay button appears. Phone autoplay-with-sound is unlocked by
>      "priming" the video (silent play+pause) inside her tap, since a 3s
>      timer would otherwise lose the gesture. Built in the finalVideo IIFE
>      (js/script.js). VIDEO FILE goes at video/for-you.mp4 (creator to add;
>      vertical/portrait reads best on her phone).
>
> LIVE / POLISH PASS (Dec 2026):
>   • TOUCH & TILT depth — the scene reacts to the mouse (desktop) and to
>     tilting the phone (mobile). Elements carry data-par (parallax drift)
>     or data-tilt (3D lean); a rAF engine (parallax IIFE) eases CSS vars
>     --par-x/--par-y and --tiltX/--tiltY. iOS motion permission is asked on
>     her first tap. The LETTER page is deliberately left still (peaceful).
>   • FINALE bokeh — the dark video page has a canvas field of warm drifting
>     bokeh; tapping during the finale blooms little hearts (a wish). Her
>     name "Shadha" shimmers in gold script. All in the finalVideo IIFE.
>   • PC / LAPTOP — on screens ≥820px the whole thing is framed as a centred
>     portrait keepsake (#stage becomes a phone-shaped card w/ bezel + warm
>     vignette bg); mobile stays full-screen. See @media (min-width:820px).
>   • LOADER never hangs — reveals on load OR a 3.5s fallback (revealWhenReady
>     IIFE). Video is preload="metadata" so a big clip can't block startup.
>
> REMOVED: the old "Episode 2" film-strip / press-&-hold page (creator's call).
>
> ⭐ STILL TO ADD (from the reference, planned one-by-one): more EPISODES,
>    INTERACTIVE GAMES, VIRTUAL GIFTS, more photo collages. This is ~5% done
>    per the creator — it will grow into a big, rich experience.
>
> How it is built:  index.html = the pages (clearly marked EDIT #1..#9),
> css/style.css = scrapbook look, js/script.js = engine (locking, music,
> hold-to-continue, finale confetti). Photos go in images/ as
> cover.jpg, 1.jpg, 2.jpg, 3.jpg, 4.jpg (empty slots show "add a photo").
>
> STICKERS: creator drops sticker images (even .jpg with a background) in
> images/stickers/. Claude removes the background (edge flood-fill via Pillow
> in a scratchpad venv) → transparent PNGs in images/stickers/. Raw files
> moved to images/_originals/.
> Current PNGs: title-colorful (page-1 title), cat (page-1), main-cake
> (page-1 tap-cake), heart-balloons + pink-flower (page-1 scatter),
> roses (letter page). Not placed yet: camera (for photo page), age-number
> ("20" — CONFIRM her age), cake-sketch (alt cake), title-pink (alt title),
> sticker-sheet (a full sheet of many stickers — could be cut into singles).
> The inspiration mockup lives in reference/birthday-surprise-reference.jpg.
>
> LAYOUT: pages are COLLAGE / side-by-side (not centered straight stacks) —
> overlapping angled polaroids on one side, torn-paper note on the other,
> scattered stickers. Done on page-1 (cover) and page-2 (memory).

---

## 📝 What I (the creator) still need to provide
- [ ] 🎵 The **song** (name + artist) — everything moves with it (music/song.mp3)
- [x] 💭 My real **feelings** — the LETTER words are IN (the real confession,
      signed "With love, Salman"). Her name = Shadha, kept throughout.
- [x] 🖤 **Her name** + what I call her — Fathima Shadha, called **Shadha**.
- [ ] 📖 The **diary** page words (family / friends) — still placeholder.
- [ ] 📸 **Photos** for the diary pages (images/book/, images/her/).
- [x] 📅 Birthday **date** — born **7 Dec 2006**; turns **20** on **7 Dec 2026**, 12:00 AM.

> NOTE: The final-letter REAL words are now pasted into index.html
> (`.vletter-text`). The letter is long, so it lives in a fixed gilded frame
> and SCROLLS inside (`.vl-scroll`, max-height 76vh, fade edges); the frame +
> monogram stay put, roses are a centered closing flourish. The "start again"
> button was removed; the opened letter is vertically centered (JS measures it).

## ✅ Decisions made so far
- Location: `/Users/122salman/Documents/the websit dec 7`
- Look: **playful SCRAPBOOK** (chosen by creator) — cream paper, polaroids,
  washi tape, handwriting + marker fonts, stickers, film strips, letters.
  (An earlier dark & candle-lit version was built, then replaced by this.)
- Inspiration: a shared reference image — "Birthday Surprise interactive
  website" (episodes w/ funny titles, letters, polaroids, interactive games,
  virtual gifts). Make it ROMANTIC (girlfriend, not best friend) + playful.
- Format: step-by-step unlockable journey (NOT scroll) — **engine built**.
- Flow (chosen): **one step at a time, LOCKED** — she can never skip.
- The "locks" are NOT puzzles. No right/wrong answers. Each page is an
  **act she does** (press to open, tap next, hold the heart) that unlocks
  the next. Gentle, emotional.
- Scope: BIG & rich, built in stages, one piece at a time. Currently ~5%.
- Birthday: **December 7, 2026** (12:00 AM) — CONFIRMED by creator (matches the
  "dec 7" folder). The diary's first page shows a **December 2026 calendar with
  the 7th circled** ("your day ♡"). Dec 7, 2026 is a Monday.

## 👉 Next step (what the creator still needs to give)
1. 🎵 The **song** (name + artist) — the whole journey is paced to it.
2. 🖤 **Her name** + what you call her (goes in EDIT #2 and #5).
3. 💭 The **real words** for each of the 4 moments (your story/feelings) —
   they replace the placeholders at EDIT #3, #4, #6.
4. 📸 **Photos** into images/ (we can add photos into any moment).
5. 📅 Confirm the **date**.
Once the song + words arrive, we refine the 4 moments and can add more.
