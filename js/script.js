/* =================================================================
   THE JOURNEY ENGINE
   -----------------------------------------------------------------
   Shows ONE moment at a time. She cannot skip. Each moment unlocks
   the next only when she acts (tap the light, tap a button, or
   press & hold the heart). Music begins on her very first tap.
================================================================= */

(function journey() {
  const stage    = document.getElementById('stage');
  const steps    = Array.from(document.querySelectorAll('.step'));
  const audio    = document.getElementById('bgMusic');

  let current = 0;          // which moment she is on (0-based)
  let locked  = false;      // true during a transition, so taps don't double-fire

  /* ---- move to a moment ---- */
  function goTo(index) {
    if (index < 0 || index >= steps.length || index === current || locked) return;
    locked = true;

    steps[current].classList.remove('active');
    current = index;
    const arrived = steps[current];
    arrived.classList.add('active', 'entering');
    // on the letter, hush the drifting sparkles so it feels peaceful
    document.body.classList.toggle('on-letter', arrived.classList.contains('step--letter'));
    // ignore taps on the just-arrived page briefly, so the tap that brought us
    // here can't pass through and trigger it (e.g. open the book on its own)
    setTimeout(() => { arrived.classList.remove('entering'); }, 480);

    // let the fade finish before accepting the next tap
    setTimeout(() => { locked = false; }, 650);
  }

  function next() { goTo(current + 1); }

  /* =================================================================
     BACKGROUND MUSIC — hidden, no icon, no controls. Browsers block
     audio until the user interacts, so it starts on her first tap and
     then loops quietly through every page.
  ================================================================= */
  let musicStarted = false;

  function startMusic() {
    if (musicStarted || !audio) return;
    audio.volume = 0.6;
    audio.play().then(() => {
      musicStarted = true;
      document.removeEventListener('pointerdown', startMusic);
    }).catch(() => { /* song not added yet, or needs a gesture — retry next tap */ });
  }
  // begin on the very first interaction anywhere (the cake tap also calls this)
  document.addEventListener('pointerdown', startMusic);

  /* =================================================================
     THE INTERACTIONS
  ================================================================= */

  // 1) PAGE 1 — tap the cake, then the teasing yes / no
  const coverStep = document.querySelector('.step--cover');
  const cake      = document.querySelector('.js-cake');
  const ask       = document.querySelector('.js-ask');
  const askMsg    = document.querySelector('.js-askmsg');
  const yesBtn    = document.querySelector('.js-yes');
  const noBtn     = document.querySelector('.js-no');

  if (cake && ask) {
    let caked = false;
    cake.addEventListener('click', () => {
      if (caked) return; caked = true;
      startMusic();
      // stage 1: the home scene fades + eases away
      if (coverStep) coverStep.classList.add('asking');
      // stage 2: remove it, then the question glides up clean + centred
      setTimeout(() => {
        if (coverStep) coverStep.classList.add('asked');
        ask.hidden = false;
      }, 560);
    });
  }

  if (yesBtn) yesBtn.addEventListener('click', () => next());

  if (noBtn && askMsg) {
    // she can press "no" a few times — it only begs harder, then gives in 😆
    const begs = [
      "haha nope 😏 you don't get a choice here, Shadha",
      "that 'no' button? it's broken 😭 only yes works",
      "come on Shadha… just click yes, pleaseee 🥺"
    ];
    const noLabels = ["still no 😤", "nope 🙄", "no 😬"];
    let n = 0;

    noBtn.addEventListener('click', () => {
      if (n < begs.length) {
        askMsg.textContent = begs[n];
        noBtn.textContent  = noLabels[n] || "no";
        n++;
        if (yesBtn) yesBtn.style.transform = 'scale(' + (1 + n * 0.14) + ')';
        noBtn.style.transform = 'scale(' + Math.max(0.55, 1 - n * 0.15) + ')';
      } else {
        askMsg.textContent = "okay… i hid the 'no' button 😭 i'm sorry — just click yes 🥺";
        noBtn.disabled = true;
        noBtn.style.display = 'none';
        if (yesBtn) yesBtn.style.transform = 'scale(1.25)';
        // NO auto-advance — the surprise only opens when she taps YES.
      }
    });
  }

  // (kept for safety if an older ".js-start" button is ever used)
  const startEl = document.querySelector('.js-start');
  if (startEl) startEl.addEventListener('click', () => { startMusic(); next(); });

  // 2) any simple "continue" button
  document.querySelectorAll('.js-next').forEach((btn) => {
    btn.addEventListener('click', next);
  });

  // 3) press & hold the heart (moment 3)
  const holdEl = document.querySelector('.js-hold');
  if (holdEl) {
    const HOLD_MS = 1800;
    let timer = null;

    const begin = (e) => {
      e.preventDefault();
      holdEl.classList.add('holding');
      timer = setTimeout(() => {
        holdEl.classList.remove('holding');
        next();
      }, HOLD_MS);
    };
    const cancel = () => {
      holdEl.classList.remove('holding');
      if (timer) { clearTimeout(timer); timer = null; }
    };

    holdEl.addEventListener('pointerdown', begin);
    holdEl.addEventListener('pointerup', cancel);
    holdEl.addEventListener('pointerleave', cancel);
    holdEl.addEventListener('pointercancel', cancel);
  }

  // 4) "start again" on the finale
  const replayEl = document.querySelector('.js-replay');
  if (replayEl) {
    replayEl.addEventListener('click', () => goTo(0));
  }

  /* The finale (the letter) is intentionally CALM — no confetti, no heart
     burst, no drifting sparkles. She needs peace and quiet to read it. */

})();


/* =================================================================
   VINTAGE LETTER — tap the sealed letter to open it + reveal the words
================================================================= */
(function vintageLetter() {
  const env      = document.querySelector('.js-env');
  const flap     = document.querySelector('.js-vletter-open');
  const letter   = document.querySelector('.js-vletter-paper');
  const scroller = document.querySelector('.step--letter .vl-scroll');
  const textBox  = document.querySelector('.step--letter .vletter-text');
  const more     = document.querySelector('.js-more');
  const hint     = document.querySelector('.js-env-hint');
  const tag      = document.querySelector('.step--letter .tag');
  const lastBtn  = document.querySelector('.js-to-video');
  if (!env || !flap || !letter) return;

  let opened = false;

  // the "one last thing" button only appears AFTER she has read the letter,
  // so she can never skip the words to jump ahead. (Called once.)
  let lastShown = false;
  function revealLast() {
    if (lastShown || !lastBtn) return;
    lastShown = true;
    lastBtn.classList.add('show');
  }

  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  // ---- the letter WRITES ITSELF, character by character, slowly ----
  async function writeLetter() {
    if (!textBox || !scroller || prefersReduced) return;   // reduced motion: leave it shown

    const paras = [].slice.call(textBox.querySelectorAll('p'));
    const roses = textBox.querySelector('.vletter-rose');
    if (!paras.length) return;

    // reserve the page height NOW (text still present) so the gilded frame
    // doesn't grow while the words are being written
    const cap = Math.round(window.innerHeight * 0.76);
    scroller.style.height = Math.min(scroller.scrollHeight, cap) + 'px';

    // stash each paragraph's words, then blank them out
    const data = paras.map((p) => ({ p: p, s: p.textContent }));
    data.forEach((d) => { d.p.textContent = ''; });
    if (roses) roses.style.opacity = '0';

    const caret = document.createElement('span');
    caret.className = 'vl-caret';

    let cancelled = false, finished = false;

    function keepCaretInView() {
      const cr = caret.getBoundingClientRect();
      const sr = scroller.getBoundingClientRect();
      const btm = cr.bottom - sr.top + scroller.scrollTop;
      const target = btm - scroller.clientHeight * 0.72;
      if (target > scroller.scrollTop) scroller.scrollTop = target;
    }
    function finishNow() {
      if (finished) return;
      cancelled = true; finished = true;
      data.forEach((d) => { d.p.textContent = d.s; });
      if (caret.parentNode) caret.remove();
      if (roses) { roses.style.transition = 'opacity .7s ease'; roses.style.opacity = ''; }
      revealLast();   // she chose to finish writing → let her move on
    }
    // let her tap the letter to finish writing instantly (then read at her pace)
    letter.addEventListener('click', () => { if (opened) finishNow(); });

    const BASE = 42;   // ms per character — slow, like writing by hand
    for (const d of data) {
      if (cancelled) break;
      const tn = document.createTextNode('');
      d.p.appendChild(tn);
      d.p.appendChild(caret);
      for (let k = 0; k < d.s.length; k++) {
        if (cancelled) break;
        const ch = d.s[k];
        tn.nodeValue += ch;
        keepCaretInView();
        let wait = BASE;
        if (ch === ' ')                              wait = 20;
        else if (ch === '.' || ch === '!' || ch === '?') wait = BASE + 480;   // breathe after a sentence
        else if (ch === ',' || ch === ';')          wait = BASE + 230;
        await sleep(wait);
      }
      if (cancelled) break;
      await sleep(520);   // a pause between paragraphs
    }
    if (!cancelled) {
      caret.remove();
      if (roses) { roses.style.transition = 'opacity .9s ease'; roses.style.opacity = ''; }
      revealLast();   // the letter has fully written itself out
    }
  }

  flap.addEventListener('click', () => {
    if (opened) return; opened = true;

    env.classList.remove('is-idle');   // stop the gentle float (so we measure clean)

    // Work out where the OPENED letter should land so it ends up VERTICALLY
    // CENTERED on the screen — regardless of how long the letter is.
    const envTop   = env.getBoundingClientRect().top;
    const full     = letter.scrollHeight;                     // full content height
    const cap      = Math.round(window.innerHeight * 0.76);   // matches .vl-scroll max-height
    const shown    = Math.min(full, cap);
    const finalTop = Math.max(14, (window.innerHeight - shown) / 2);
    env.style.setProperty('--final-ty', (finalTop - envTop) + 'px');

    env.classList.add('opening');      // 1 — the flap swings open
    if (hint) hint.classList.add('gone');
    if (tag)  tag.classList.add('gone');

    // 2 — the letter slides up and out of the envelope (to its centered spot)
    setTimeout(() => env.classList.add('rising'), 470);
    // 3 — the letter unfolds; then it writes itself out, letter by letter
    setTimeout(() => {
      env.classList.add('unfolded');
      setTimeout(writeLetter, 700);
      // reduced motion shows the whole letter at once (writeLetter is skipped),
      // so reveal the button after a short beat to read it
      if (prefersReduced) setTimeout(revealLast, 1100);
    }, 1300);
  });
})();


/* =================================================================
   HIDE THE LOADER once everything is ready.
   Reveals on full load — but NEVER lets a slow or heavy media file keep
   her stuck on the ribbon: a fallback timer always lets her in.
================================================================= */
(function revealWhenReady() {
  const loader = document.getElementById('loader');
  let done = false;
  function go() {
    if (done) return; done = true;
    if (loader) loader.classList.add('hidden');
    // "ready" unlocks the cinematic entrance animations (so they play AFTER
    // the loader clears, not hidden behind it)
    document.body.classList.add('ready');
  }
  window.addEventListener('load', () => setTimeout(go, 650));
  setTimeout(go, 3500);               // safety net — she's never left waiting
})();


/* =================================================================
   AMBIENT — a few faint sparkles slowly drifting up, always
================================================================= */
(function ambient() {
  const layer = document.createElement('div');
  layer.className = 'ambient';
  layer.setAttribute('aria-hidden', 'true');

  const chars = ['✨', '✦', '🤍'];
  for (let i = 0; i < 5; i++) {
    const s = document.createElement('span');
    s.className = 'amb';
    s.textContent = chars[i % chars.length];
    s.style.left = (Math.random() * 96) + 'vw';
    s.style.fontSize = (0.55 + Math.random() * 0.9) + 'rem';
    s.style.animationDuration = (16 + Math.random() * 16) + 's';
    s.style.animationDelay = (-Math.random() * 22) + 's';   // negative = already mid-drift
    layer.appendChild(s);
  }
  // live inside the stage so on desktop the sparkles stay within the framed
  // keepsake (the framed #stage clips them) rather than across the whole screen
  (document.getElementById('stage') || document.body).appendChild(layer);
})();


/* =================================================================
   HANDWRITTEN DIARY  —  closed notebook → tap to open → turn pages
================================================================= */
(function diary() {
  const diaryEl = document.querySelector('.js-diary');
  if (!diaryEl) return;

  const cover     = document.querySelector('.js-nb-open');
  const spread    = document.querySelector('.js-spread');
  const leafL     = document.querySelector('.js-leafL');
  const leafR     = document.querySelector('.js-leafR');
  const leafT     = document.querySelector('.js-leafT');
  const leafFront = document.querySelector('.js-leafFront');
  const leafBack  = document.querySelector('.js-leafBack');
  const foot      = document.querySelector('.js-nb-foot');
  const cont      = document.querySelector('.step--memory .js-next');

  const DATE = '07 · 12 · 2006';   // EDIT — her birthday (7 Dec 2006)

  /* EDIT — the diary, TWO pages per entry (l = left page, r = right page).
     Photos go in images/book/. Replace the words with your real ones. */
  const PAGES = [
    // 1 — LEFT: December 2026 calendar with her birthday (the 7th) circled.
    //     RIGHT: happy birthday + "this book is all about you".
    { l: '<div class="dp dp-cal">' +
         '<h3 class="cal-title">December<br>2026</h3>' +
         '<div class="cal-grid">' +
           '<span class="cal-dow">S</span><span class="cal-dow">M</span><span class="cal-dow">T</span><span class="cal-dow">W</span><span class="cal-dow">T</span><span class="cal-dow">F</span><span class="cal-dow">S</span>' +
           '<span></span><span></span><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span>' +
           '<span>6</span><span class="cal-mark">7</span><span>8</span><span>9</span><span>10</span><span>11</span><span>12</span>' +
           '<span>13</span><span>14</span><span>15</span><span>16</span><span>17</span><span>18</span><span>19</span>' +
           '<span>20</span><span>21</span><span>22</span><span>23</span><span>24</span><span>25</span><span>26</span>' +
           '<span>27</span><span>28</span><span>29</span><span>30</span><span>31</span>' +
         '</div>' +
         '<p class="cal-note">your day ♡</p></div>',
      r: '<div class="dp dp-center"><h2 class="nb-h nb-h--sm">happy birthday,<br>Shadha <span class="nb-heart">♡</span></h2>' +
         '<span class="nb-rule"></span>' +
         '<img class="nb-cake" src="images/stickers/cake-sketch.png" alt="">' +
         '<p class="nb-msg">this whole book is all about <em>you</em> 🤍</p></div>' },

    // 2 — Her family (+ family photo)
    { l: '<div class="dp"><h2 class="nb-h">your<br>family</h2><span class="nb-rule"></span>' +
         '<p class="nb-msg">the people who made you<br>who you are.</p></div>',
      r: '<div class="dp"><figure class="nb-polaroid"><span class="nb-washi"></span><img src="images/book/family.jpg" alt="" onerror="this.closest(\'.nb-polaroid\').classList.add(\'noimg\')"><figcaption>your family ♡</figcaption></figure></div>' },

    // 3 — Her best friends (+ friends photo)
    { l: '<div class="dp"><h2 class="nb-h">your<br>people</h2><span class="nb-rule"></span>' +
         '<p class="nb-msg">the ones who know you best — lucky them.</p></div>',
      r: '<div class="dp"><figure class="nb-polaroid"><span class="nb-washi"></span><img src="images/her/her_fridns.jpg" alt="" onerror="this.closest(\'.nb-polaroid\').classList.add(\'noimg\')"><figcaption>your best friends</figcaption></figure></div>' },

    // 4 — the little things that make her, her (+ her photo)
    { l: '<div class="dp"><h2 class="nb-h">so very<br>you</h2><span class="nb-rule"></span>' +
         '<figure class="nb-polaroid"><span class="nb-washi"></span><img src="images/her/shadha.png" alt="" onerror="this.closest(\'.nb-polaroid\').classList.add(\'noimg\')"><figcaption>you ♡</figcaption></figure></div>',
      r: '<div class="dp"><p class="nb-msg msg-long">I’ve seen how you carry yourself. you’re brave — you stay strong even when things are hard, and not many people can do that. everything you have today, you built it yourself, step by step.</p></div>' },

    // 5 — a wish for her future (→ continue to the letter)
    { l: '<div class="dp"><h2 class="nb-h">a wish<br>for you <span class="nb-heart">♡</span></h2><span class="nb-rule"></span></div>',
      r: '<div class="dp"><p class="nb-msg msg-long">this year, I hope your dreams get closer, your hard work pays off, and you get the success you deserve. I’ll always be proud of you — and here for you, every step. 🤍</p></div>' },
  ];

  const leftHTML  = (i) => PAGES[i].l;
  const rightHTML = (i) => PAGES[i].r;

  let idx = 0, animating = false, opened = false;

  function paint() {
    leafL.innerHTML = leftHTML(idx);
    leafR.innerHTML = rightHTML(idx);
    if (idx === PAGES.length - 1 && cont) cont.hidden = false;
  }

  cover.addEventListener('click', () => {
    if (opened) return; opened = true;
    cover.classList.add('opening');
    spread.hidden = false; if (foot) foot.hidden = false; paint();
    spread.style.opacity = '0'; spread.style.transform = 'scale(.9)';
    setTimeout(() => {
      spread.style.transition = 'opacity .6s ease, transform .6s cubic-bezier(.2,.75,.3,1)';
      spread.style.opacity = '1'; spread.style.transform = 'scale(1)';
    }, 180);
    setTimeout(() => { cover.style.display = 'none'; }, 760);
  });

  // turn the right page over to reveal the next spread (dir +1 fwd, -1 back)
  function turn(dir) {
    const to = idx + dir;
    if (animating || to < 0 || to >= PAGES.length) return;
    animating = true;
    if (foot) foot.classList.add('gone');
    spread.classList.add('zooming');
    if (dir > 0) {
      leafFront.innerHTML = rightHTML(idx);
      leafBack.innerHTML  = leftHTML(to);
      leafR.innerHTML     = rightHTML(to);
      leafT.hidden = false;
      leafT.style.transition = 'none'; leafT.style.transform = 'rotateY(0deg)'; void leafT.offsetWidth;
      leafT.classList.add('turning');
      leafT.style.transition = ''; leafT.style.transform = 'rotateY(-180deg)';
    } else {
      leafFront.innerHTML = rightHTML(to);
      leafBack.innerHTML  = leftHTML(idx);
      leafL.innerHTML     = leftHTML(to);
      leafT.hidden = false;
      leafT.style.transition = 'none'; leafT.style.transform = 'rotateY(-180deg)'; void leafT.offsetWidth;
      leafT.classList.add('turning');
      leafT.style.transition = ''; leafT.style.transform = 'rotateY(0deg)';
    }
    setTimeout(() => {
      idx = to; paint();
      leafT.classList.remove('turning'); spread.classList.remove('zooming');
      leafT.style.transition = 'none'; leafT.style.transform = 'rotateY(0deg)'; leafT.hidden = true;
      animating = false;
    }, 1000);
  }

  /* slide (drag / swipe) OR tap a side — works with touch + mouse */
  let downX = null, moved = false;
  spread.addEventListener('pointerdown', (e) => { if (animating) return; downX = e.clientX; moved = false; try { spread.setPointerCapture(e.pointerId); } catch (_) {} });
  spread.addEventListener('pointermove', (e) => { if (downX !== null && Math.abs(e.clientX - downX) > 8) moved = true; });
  spread.addEventListener('pointerup', (e) => {
    if (downX === null) return;
    const dx = e.clientX - downX; downX = null;
    if (Math.abs(dx) > 40) turn(dx < 0 ? 1 : -1);
    else if (!moved) { const r = spread.getBoundingClientRect(); turn(e.clientX > r.left + r.width / 2 ? 1 : -1); }
  });
  spread.addEventListener('pointercancel', () => { downX = null; });

  document.addEventListener('keydown', (e) => {
    if (spread.hidden) return;
    if (e.key === 'ArrowRight') turn(1);
    else if (e.key === 'ArrowLeft') turn(-1);
  });
})();


/* =================================================================
   THE LAST PAGE  —  a black screen; the words type themselves out,
   quietly, with no sound.
   -----------------------------------------------------------------
   She taps "one last thing ♡" on the letter; the screen goes black and
   the words appear one by one over TYPE_SECONDS, as if being written
   out for her to read.
================================================================= */
(function lastPage() {
  const toBtn = document.querySelector('.js-to-video');      // "one last thing ♡"
  const box   = document.querySelector('.js-last-words');
  if (!toBtn || !box) return;
  const scroller = box.closest('.video-inner');   // the scroll surface

  /* ---- you can tweak this ---- */
  const TYPE_SECONDS = 34;   // how long the words take to fully appear
  /* ---------------------------- */

  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // split every paragraph into per-character spans. They are all laid out
  // from the start (just invisible), so the centered block never jumps as
  // the words appear — they simply fade on in place.
  const paras = [].slice.call(box.querySelectorAll('p'));
  const chars = [];
  paras.forEach((p) => {
    const text = p.textContent;
    p.textContent = '';
    for (const ch of text) {
      const s = document.createElement('span');
      s.className = 'ch';
      s.textContent = ch;
      p.appendChild(s);
      chars.push(s);
    }
  });
  const total = chars.length;

  const caret = document.createElement('span');
  caret.className = 'last-caret';

  let shown = 0, done = false, raf = null, t0 = 0, started = false;

  function placeCaret(n) {
    if (n >= total) { if (caret.parentNode) caret.remove(); return; }
    const next = chars[n];
    if (next && caret.nextSibling !== next) next.parentNode.insertBefore(caret, next);
  }
  function reveal(n) {
    n = n < 0 ? 0 : n > total ? total : n;
    if (n > shown) { for (let i = shown; i < n; i++) chars[i].classList.add('on'); shown = n; }
    placeCaret(n);
    keepActiveInView();
  }
  function finish() {
    if (done) return; done = true;
    if (raf) cancelAnimationFrame(raf);
    for (let i = shown; i < total; i++) chars[i].classList.add('on');
    shown = total;
    if (caret.parentNode) caret.remove();
    // settle on the closing line so the last words are on screen
    if (scroller && scroller.scrollHeight > scroller.clientHeight + 1) {
      try { scroller.scrollTo({ top: scroller.scrollHeight, behavior: 'smooth' }); }
      catch (_) { scroller.scrollTop = scroller.scrollHeight; }
    }
  }

  // gently scroll so the word being "spoken" stays in view (only scrolls
  // DOWN, following the voice; does nothing when the quote already fits).
  function keepActiveInView() {
    if (!scroller || scroller.scrollHeight <= scroller.clientHeight + 1) return;
    const anchor = caret.parentNode ? caret : chars[shown - 1];
    if (!anchor) return;
    const sRect = scroller.getBoundingClientRect();
    const aRect = anchor.getBoundingClientRect();
    const rel  = aRect.bottom - sRect.top;     // how far down the active char is
    const band = sRect.height * 0.6;           // keep it around 60% of the way down
    if (rel > band) scroller.scrollTop += (rel - band);
  }

  // a plain wall-clock drives the typing — the words appear over TYPE_SECONDS.
  function clock() { return (Date.now() - t0) / 1000; }

  function tick() {
    if (done) return;
    const frac = clock() / TYPE_SECONDS;
    reveal(Math.round((frac < 0 ? 0 : frac > 1 ? 1 : frac) * total));
    if (frac >= 1) { finish(); return; }
    raf = requestAnimationFrame(tick);
  }

  function begin() {
    if (started) return; started = true;
    document.body.classList.add('on-video', 'on-last');
    t0 = Date.now();
    if (prefersReduced) { reveal(total); if (caret.parentNode) caret.remove(); return; }
    raf = requestAnimationFrame(tick);
  }

  // her tap on "one last thing ♡" brings us here (that same tap also
  // advances the page in the journey engine, since the button is a .js-next)
  toBtn.addEventListener('click', begin);
})();


/* =================================================================
   LIVING DEPTH — the whole scene reacts to her touch (desktop) and to
   tilting her phone (mobile). Elements marked data-par drift by their
   depth; data-tilt elements lean in 3D. Everything eases, so it feels
   alive and physical, never twitchy.
================================================================= */
(function parallax() {
  const reduce = window.matchMedia &&
                 window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;   // honour reduced-motion — hold everything still

  const pars  = [].map.call(document.querySelectorAll('[data-par]'),
                            (el) => ({ el, d: parseFloat(el.getAttribute('data-par')) || 0 }));
  const tilts = [].map.call(document.querySelectorAll('[data-tilt]'),
                            (el) => ({ el, d: parseFloat(el.getAttribute('data-tilt')) || 6 }));

  let tx = 0, ty = 0;           // target offset, normalised -1..1
  let cx = 0, cy = 0;           // current (eased)
  const tilt = { x: 0, y: 0 };
  window.__tilt = tilt;         // shared with the bokeh lights

  const clamp = (v) => v < -1 ? -1 : v > 1 ? 1 : v;

  // follow the pointer, measured against the stage frame (so on a laptop the
  // depth reacts to the mouse over the keepsake, not the whole monitor)
  const stageEl = document.getElementById('stage');
  window.addEventListener('pointermove', (e) => {
    const r = stageEl ? stageEl.getBoundingClientRect()
                      : { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight };
    tx = clamp(((e.clientX - r.left) / r.width  - 0.5) * 2);
    ty = clamp(((e.clientY - r.top)  / r.height - 0.5) * 2);
  }, { passive: true });

  // follow the phone's tilt — neutral wherever she's holding it
  let baseG = null, baseB = null;
  function onOrient(e) {
    if (e.gamma == null || e.beta == null) return;
    if (baseG == null) { baseG = e.gamma; baseB = e.beta; }
    tx = clamp((e.gamma - baseG) / 24);
    ty = clamp((e.beta  - baseB) / 24);
  }
  function enableTilt() {
    if (window.DeviceOrientationEvent) {
      window.addEventListener('deviceorientation', onOrient, { passive: true });
    }
  }
  // iOS needs permission, granted from a tap → piggy-back on her first touch
  document.addEventListener('pointerdown', function grant() {
    document.removeEventListener('pointerdown', grant);
    const D = window.DeviceOrientationEvent;
    if (D && typeof D.requestPermission === 'function') {
      D.requestPermission().then((s) => { if (s === 'granted') enableTilt(); }).catch(() => {});
    } else {
      enableTilt();
    }
  });

  function loop() {
    cx += (tx - cx) * 0.08;     // ease toward the target → silky, weighty motion
    cy += (ty - cy) * 0.08;
    tilt.x = cx; tilt.y = cy;

    for (const p of pars) {
      p.el.style.setProperty('--par-x', (cx * p.d).toFixed(2) + 'px');
      p.el.style.setProperty('--par-y', (cy * p.d).toFixed(2) + 'px');
    }
    for (const q of tilts) {
      q.el.style.setProperty('--tiltY', ( cx * q.d).toFixed(2) + 'deg');
      q.el.style.setProperty('--tiltX', (-cy * q.d).toFixed(2) + 'deg');
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();
