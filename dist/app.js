'use strict';

const courses = [
  {name: 'The Success Blueprint', builds: 'All four pillars · State, Story', tag: 'YOUR FOUNDATION', line: 'Start with your patterns.', image: 'workbook.webp', description: 'Explore the Success Blueprint course alongside its downloadable workbook. Build a practice of noticing your patterns and applying what you learn.'},
  {name: '10 Powerful Skills', builds: 'Career & Business · Structure', tag: 'EXPAND YOUR TOOLKIT', line: 'Make room for new capabilities.', image: 'teaching.webp', description: 'Explore 10 Powerful Skills as part of your course library, with its own downloadable workbook.'},
  {name: 'Self Mastery', builds: 'Fulfillment · Self-Image, Self-Mastery', tag: 'START WITH YOU', line: 'A deeper look inward.', image: 'c-self.webp', description: 'Continue your personal learning with Self Mastery. Work through the online course and its accompanying downloadable workbook.'},
  {name: 'Sales Mastery', builds: 'Career & Business, Wealth · Strategy', tag: 'GROW YOUR PRACTICE', line: 'Build your sales toolkit.', image: 'c-sales.webp', description: 'Access the Sales Mastery online course and its downloadable workbook, and put each lesson into practice.'},
  {name: 'Art of Persuasion', builds: 'Career & Business · Story', tag: 'CONNECT WITH PURPOSE', line: 'Explore the way you communicate.', image: 'c-persuasion.webp', description: 'Discover Art of Persuasion in your course library and use its downloadable workbook to put your learning into practice.'},
  {name: 'Straightline System', builds: 'Career & Business · Systems', tag: 'BUILD YOUR APPROACH', line: 'Bring structure to your learning.', image: 'room.webp', description: 'Study the Straightline System online course with its own downloadable workbook.'},
  {name: 'Time of Your Life', builds: 'Health, Fulfillment · Structure', tag: 'MAKE SPACE FOR MORE', line: 'Your next chapter starts here.', image: 'c-time.webp', description: 'Explore Time of Your Life as part of your membership, with an accompanying downloadable workbook.'}
];

// The single source for what the $199 membership includes: the pricing list and the checkout review both read it.
const inclusions = [
  'All 7 online courses',
  'A downloadable workbook for every course',
  'Power Talks replays',
  'Success Blueprint + Ultimate Mastery live masterminds',
  'All mastermind recordings',
  'Guided meditation and priming',
  'Ultimate Mastery community access'
];

const listItems = items => items.map(item => {
  const li = document.createElement('li');
  li.textContent = item;
  return li;
});

// Course collection: Success Blueprint unlocks course 1; Ultimate Mastery unlocks all seven.
// Chess pieces, one per course, drawn as filled silhouettes.
const icons = [
  '<path d="M12 3.2a3 3 0 0 1 1.9 5.3h1.3v1.7h-1.6c.3 2.5 1.3 4.4 3 5.9H7.4c1.7-1.5 2.7-3.4 3-5.9H8.8V8.5h1.3A3 3 0 0 1 12 3.2z"/><path d="M6 17.5h12a1 1 0 0 1 1 1v1.6a.4.4 0 0 1-.4.4H5.4a.4.4 0 0 1-.4-.4v-1.6a1 1 0 0 1 1-1z"/>',
  '<path fill-rule="evenodd" d="M7.6 16.2c-.1-2.7 1.1-4.3 3.1-5.8-1.4 0-2.6.6-3.5 1.5L5.6 10.6c.5-2.3 1.9-4.3 3.9-5.5L9.8 3l2 1.5c3.6.4 6 3.4 6 7.6v4.1zm4.8-9.5a.9.9 0 1 0 0 1.8.9.9 0 0 0 0-1.8z"/><path d="M6 17.5h12a1 1 0 0 1 1 1v1.6a.4.4 0 0 1-.4.4H5.4a.4.4 0 0 1-.4-.4v-1.6a1 1 0 0 1 1-1z"/>',
  '<path d="M11.2 2h1.6v1.6h1.6v1.6h-1.6v1.6h-1.6V5.2H9.6V3.6h1.6z"/><path d="M7.6 7.6h8.8l-1.5 4.6h1.2v1.5h-1.3c.3 1.1 1 1.8 1.9 2.4H7.3c.9-.6 1.6-1.3 1.9-2.4H7.9v-1.5h1.2z"/><path d="M6 17.5h12a1 1 0 0 1 1 1v1.6a.4.4 0 0 1-.4.4H5.4a.4.4 0 0 1-.4-.4v-1.6a1 1 0 0 1 1-1z"/>',
  '<circle cx="6" cy="5.3" r="1.25"/><circle cx="12" cy="3.4" r="1.25"/><circle cx="18" cy="5.3" r="1.25"/><path d="M6 6.6l2.3 4.9L12 4.8l3.7 6.7L18 6.6l-1.2 6H7.2zM7.5 13.3h9v1.4h-9zm.8 1.9h7.4c.3.9.9 1.6 1.6 2.3H6.7c.7-.7 1.3-1.4 1.6-2.3z"/><path d="M6 17.5h12a1 1 0 0 1 1 1v1.6a.4.4 0 0 1-.4.4H5.4a.4.4 0 0 1-.4-.4v-1.6a1 1 0 0 1 1-1z"/>',
  '<path fill-rule="evenodd" d="M12 2.4a1.3 1.3 0 0 1 1.1 2c2 1.2 3.5 3.4 3.5 5.7 0 1.7-1 3-2.3 3.7l.8 2.2H8.9l.8-2.2C8.4 13.1 7.4 11.8 7.4 10.1c0-2.3 1.5-4.5 3.5-5.7a1.3 1.3 0 0 1 1.1-2zm1.7 4.2-3 3.7.9.7 3-3.7z"/><path d="M6 17.5h12a1 1 0 0 1 1 1v1.6a.4.4 0 0 1-.4.4H5.4a.4.4 0 0 1-.4-.4v-1.6a1 1 0 0 1 1-1z"/>',
  '<path d="M6 3h2.3v2.1h2.5V3h2.4v2.1h2.5V3H18v4.6l-2.1 1.8V15l1.6 1H6.5l1.6-1V9.4L6 7.6z"/><path d="M6 17.5h12a1 1 0 0 1 1 1v1.6a.4.4 0 0 1-.4.4H5.4a.4.4 0 0 1-.4-.4v-1.6a1 1 0 0 1 1-1z"/>',
  '<path fill-rule="evenodd" d="M3.6 9.2h16.8c.6 0 1.1.5 1.1 1.1v8.3c0 .6-.5 1.1-1.1 1.1H3.6c-.6 0-1.1-.5-1.1-1.1v-8.3c0-.6.5-1.1 1.1-1.1zM8 11.2a3.1 3.1 0 1 0 0 6.2 3.1 3.1 0 0 0 0-6.2zm8 0a3.1 3.1 0 1 0 0 6.2 3.1 3.1 0 0 0 0-6.2z"/><path d="M6.4 6.6h3.2v2H6.4zm8.4.6h3v1.4h-3zM7.5 12.3h1v2.6h-1zm8.2 2.4 1.9-1.5.6.7-1.9 1.5z"/>'
];
const lockIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
const collection = document.querySelector('#collection');
const unlockCount = document.querySelector('#unlock-count');
const meter = document.querySelector('.meter span');
const tierButtons = document.querySelectorAll('.tier-switch button');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');

const tiles = courses.map((course, index) => {
  const li = document.createElement('li');
  li.innerHTML = `<button class="unlock" type="button" data-course="${index}"><img class="unlock-photo" src="assets/${course.image}" alt="" loading="lazy" width="600" height="800"><span class="unlock-desat"></span><span class="unlock-shade"></span><span class="unlock-icon"><svg class="piece" viewBox="0 0 24 24" aria-hidden="true">${icons[index]}</svg><span class="lock">${lockIcon}</span></span><span class="unlock-text"><span class="unlock-tag">${course.tag}</span><span class="unlock-name">${course.name}</span><span class="unlock-line">${course.line}</span><span class="unlock-state"></span></span></button>`;
  collection.append(li);
  return li.firstElementChild;
});

function setTier(tier, instant) {
  const all = tier === 'um';
  collection.dataset.tier = tier;
  collection.classList.toggle('instant', instant || reduce.matches);
  tierButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.tier === tier)));
  let order = 0;
  tiles.forEach((tile, index) => {
    const locked = !all && index > 0;
    const unlocking = tile.classList.contains('locked') && !locked;
    tile.classList.toggle('locked', locked);
    tile.classList.remove('unlocking');
    tile.style.setProperty('--d', unlocking ? `${order++ * 50}ms` : '0ms');
    if (unlocking) {
      void tile.offsetWidth; // restart the pop if the switch is flipped quickly
      tile.classList.add('unlocking');
    }
    const state = index === 0 ? 'In Success Blueprint' : locked ? 'Locked' : 'Unlocked';
    tile.querySelector('.unlock-state').textContent = state;
    tile.setAttribute('aria-label', `${courses[index].name}. ${locked ? 'Locked. Unlocks with Ultimate Mastery' : 'Unlocked'}. View course`);
  });
  const count = all ? tiles.length : 1;
  unlockCount.innerHTML = `<strong>${count}</strong> of ${tiles.length} unlocked`;
  meter.style.setProperty('--progress', String(count / tiles.length));
}
let touched = false;
tierButtons.forEach(button => button.addEventListener('click', event => {
  touched = true;
  setTier(button.dataset.tier, event.detail === 0);
}));
setTier('sb', true);

// Play the unlock once, the first time the collection is mostly in view (skipped for reduced motion).
if ('IntersectionObserver' in window && !reduce.matches) {
  const autoplay = new IntersectionObserver(entries => {
    if (!entries[0].isIntersecting) return;
    autoplay.disconnect();
    setTimeout(() => { if (!touched) setTier('um', false); }, 900);
  }, {threshold: 0.6});
  autoplay.observe(collection);
}

document.querySelector('#inclusions').replaceChildren(...listItems(inclusions));
document.querySelector('#review-benefits').replaceChildren(...listItems(inclusions));

// Scroll reveal: content is visible by default; it only hides once this script runs, and shows as it enters view.
const revealed = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const io = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('in');
    io.unobserve(entry.target);
  }), {rootMargin: '0px 0px -8% 0px'});
  revealed.forEach(el => io.observe(el));
}

// Stage scrub: MJ plays frame by frame with scroll, colouring in from a silhouette.
(function stageScrub() {
  const section = document.querySelector('#stage');
  if (!section || reduce.matches || !('IntersectionObserver' in window)) return; // static poster + every line
  const canvas = section.querySelector('.scrub-canvas');
  const ctx = canvas.getContext('2d');
  const end = section.querySelector('.scrub-end');
  const lines = [...section.querySelectorAll('.scrub-line')];
  const count = Number(section.dataset.count);
  const phone = matchMedia('(max-width: 759px)'); // must match the CSS breakpoint for .scrub-figure
  const WINDOW = 12; // frames kept decoded either side of the current one; the rest stay compressed
  let set, images, bitmaps, generation = 0;
  let shown = -1, target = 0, smooth = 0, drawn = -1, ticking = false;
  const last = new Map(); // style values already written, so unchanged ones are skipped

  const write = (el, prop, value) => {
    const key = el === section ? prop : el.dataset.k + prop;
    if (last.get(key) === value) return;
    last.set(key, value);
    if (prop.startsWith('--')) el.style.setProperty(prop, value); else el.style[prop] = value;
  };
  lines.forEach((line, i) => { line.dataset.k = 'l' + i; });
  end.dataset.k = 'e'; canvas.dataset.k = 'c';

  const load = (index, gen) => new Promise(resolve => {
    const img = new Image();
    img.onload = () => { if (gen === generation) { images[index] = img; request(); } resolve(); };
    img.onerror = resolve;
    img.src = `${section.dataset.base}/${set}/${String(index).padStart(3, '0')}.webp`;
  });
  // Decode only the frames around the playhead; close the ones far away so memory stays flat.
  const keepWindow = center => {
    if (!('createImageBitmap' in window)) return;
    for (let i = Math.max(0, center - WINDOW); i <= Math.min(count - 1, center + WINDOW); i++) {
      if (!images[i] || bitmaps.has(i)) continue;
      const gen = generation;
      bitmaps.set(i, null); // pending
      createImageBitmap(images[i]).then(bm => {
        if (gen !== generation || !bitmaps.has(i)) { bm.close(); return; }
        bitmaps.set(i, bm);
        request();
      }, () => bitmaps.delete(i));
    }
    bitmaps.forEach((bm, i) => {
      if (Math.abs(i - center) <= WINDOW + 4) return;
      if (bm) bm.close();
      bitmaps.delete(i);
    });
  };
  const source = i => bitmaps.get(i) || images[i];
  const nearest = index => {
    for (let d = 0; d < count; d++) {
      if (source(index - d)) return [index - d, source(index - d)];
      if (source(index + d)) return [index + d, source(index + d)];
    }
    return [-1, null];
  };
  const size = () => {
    const r = canvas.getBoundingClientRect();
    const ratio = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(r.width * ratio);
    canvas.height = Math.round(r.height * ratio);
    drawn = -1;
  };
  const ramp = (p, from, to, edge = 0.025) => Math.max(0, Math.min(1, (p - from) / edge, (to - p) / edge));
  const progress = () => {
    const travel = section.offsetHeight - innerHeight;
    return Math.max(0, Math.min(1, -section.getBoundingClientRect().top / travel));
  };

  function frame() {
    ticking = false;
    target = progress();
    // Glide toward the scroll position: a mouse-wheel notch jumps ~5 frames, so ease instead of snapping.
    smooth += (target - smooth) * 0.22;
    if (Math.abs(target - smooth) < 0.0004) smooth = target;
    const p = smooth;
    const index = Math.round(p * (count - 1));
    if (index !== shown) { shown = index; keepWindow(index); }
    const [at, img] = nearest(index);
    if (img && at !== drawn) {
      // Fit without distortion, standing on the floor, whatever shape the box is.
      const iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height;
      const scale = Math.min(canvas.width / iw, canvas.height / ih);
      const w = iw * scale, h = ih * scale;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, (canvas.width - w) / 2, canvas.height - h, w, h);
      drawn = at;
    }
    // Colour in over the first two lines; the filter is removed once he is in full colour.
    const c = Math.min(1, p / 0.2);
    write(canvas, 'filter', c < 1 ? `grayscale(${(1 - c).toFixed(3)}) brightness(${(0.6 + 0.4 * c).toFixed(3)})` : 'none');
    lines.forEach(line => write(line, '--o', ramp(p, Number(line.dataset.from), Number(line.dataset.to)).toFixed(3)));
    const e = Math.max(0, Math.min(1, (p - 0.92) / 0.05));
    write(end, '--e', e.toFixed(3));
    write(end, '--ev', e > 0 ? 'visible' : 'hidden');
    if (smooth !== target) request();
  }
  function request() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }

  // Phone and desktop frames are cropped differently; switch sets when the layout switches (e.g. rotation).
  const begin = () => {
    generation++;
    if (bitmaps) bitmaps.forEach(bm => bm && bm.close());
    set = phone.matches ? 'm' : 'd';
    images = Array.from({length: count}, () => null);
    bitmaps = new Map();
    shown = drawn = -1;
    const gen = generation;
    load(0, gen).then(() => {
      if (gen !== generation) return;
      section.classList.add('live');
      size();
      smooth = target = progress();
      request();
      let next = 1;
      const worker = () => gen === generation && next < count ? load(next++, gen).then(worker) : null;
      for (let i = 0; i < 4; i++) worker();
    });
  };

  // Start downloading only when the visitor is near the section, not on page open.
  const near = new IntersectionObserver(entries => {
    if (!entries[0].isIntersecting) return;
    near.disconnect();
    begin();
    addEventListener('scroll', request, {passive: true});
    addEventListener('resize', () => { size(); request(); });
    phone.addEventListener('change', () => { section.classList.remove('live'); begin(); });
  }, {rootMargin: '150% 0px'});
  near.observe(section);
})();

// Next live mastermind. Set the date here when it is confirmed, e.g. {date: '2027-01-24T14:00', place: 'Makati'}.
// Leave date as null and the card says "Date announced soon".
const nextMastermind = {date: null, place: null};
(function renderNextMastermind() {
  const card = document.querySelector('.next-mm');
  if (!card || !nextMastermind.date) return;
  const when = new Date(nextMastermind.date);
  if (Number.isNaN(when.getTime())) return; // a typo in the date keeps the safe default
  const month = new Intl.DateTimeFormat('en', {month: 'short'}).format(when).toUpperCase();
  card.querySelector('.next-mm-month').textContent = month;
  card.querySelector('.next-mm-day').textContent = when.getDate();
  card.querySelector('h3').textContent = new Intl.DateTimeFormat('en', {weekday: 'long', month: 'long', day: 'numeric'}).format(when) + '.';
  const time = new Intl.DateTimeFormat('en', {hour: 'numeric', minute: '2-digit'}).format(when);
  card.querySelector('.next-mm-meta').textContent = [time, nextMastermind.place, 'In person or by live stream'].filter(Boolean).join(' · ');
})();

// Comparison table: on phones, the rows that are new (in Ultimate Mastery or Plus) show first.
(function compareToggle() {
  const table = document.querySelector('#compare-table');
  const more = document.querySelector('.compare-more');
  if (!table || !more) return;
  more.addEventListener('click', () => {
    const open = table.classList.toggle('collapsed') === false;
    more.setAttribute('aria-expanded', String(open));
    more.innerHTML = open ? 'Show fewer rows <span aria-hidden="true">↑</span>' : `Show all ${table.tBodies[0].rows.length} rows <span aria-hidden="true">↓</span>`;
  });
})();

// Phones: join bar appears once the hero and the stage are behind you, and steps aside wherever
// the page already shows a join button (pricing, closing band, footer).
// Member stories: arrows page the rail by what fits; they disable at either end.
(function storyRail() {
  const rail = document.getElementById('story-rail');
  if (!rail) return;
  const prev = document.querySelector('.story-prev');
  const next = document.querySelector('.story-next');
  const page = dir => {
    const card = rail.querySelector('.story');
    const step = card ? card.getBoundingClientRect().width + 16 : rail.clientWidth;
    const fit = Math.max(1, Math.floor((rail.clientWidth - 80) / step));
    rail.scrollBy({left: dir * fit * step, behavior: reduce.matches ? 'auto' : 'smooth'});
  };
  let queued = false;
  const update = () => {
    queued = false;
    const max = rail.scrollWidth - rail.clientWidth - 2;
    prev.disabled = rail.scrollLeft <= 2;
    next.disabled = rail.scrollLeft >= max;
  };
  rail.addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, {passive: true});
  addEventListener('resize', update, {passive: true});
  prev.addEventListener('click', () => page(-1));
  next.addEventListener('click', () => page(1));
  // First measure after the page's first layout, not during script start-up.
  requestAnimationFrame(update);
})();

(function joinBar() {
  const bar = document.querySelector('.join-bar');
  if (!bar || !('IntersectionObserver' in window)) return;
  const zones = ['.hero', '#stage', '#pricing', '.closing', 'footer'].map(s => document.querySelector(s)).filter(Boolean);
  const visible = new Set();
  const update = () => {
    const show = visible.size === 0;
    bar.classList.toggle('show', show);
    bar.inert = !show;
  };
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => e.isIntersecting ? visible.add(e.target) : visible.delete(e.target));
    update();
  });
  zones.forEach(z => io.observe(z));
})();

// Dialogs: open with the CSS entrance, close by playing the exit (same path back) before closing.
const courseDialog = document.querySelector('#course-dialog');
const enrollDialog = document.querySelector('#enroll-dialog');
let opener = null;

// Keyboard users get dialogs without motion. Whether a dialog moves is recorded as a flag
// when it opens (never read back from style, which the browser re-serializes).
function showDialog(dialog, trigger, keyboard) {
  opener = trigger;
  dialog.classList.remove('is-closing');
  dialog.toggleAttribute('data-still', keyboard);
  dialog.showModal();
}
function closeDialog(dialog) {
  if (!dialog.open || dialog.classList.contains('is-closing')) return;
  const animated = !reduce.matches && !dialog.hasAttribute('data-still');
  if (!animated) {
    dialog.close();
    return;
  }
  dialog.classList.add('is-closing');
  // Only the dialog's own exit counts; its children's animations bubble the same event.
  const done = event => {
    if (event.target !== dialog) return;
    dialog.removeEventListener('animationend', done);
    dialog.classList.remove('is-closing');
    dialog.close();
  };
  dialog.addEventListener('animationend', done);
}

// Course detail. On desktop the tile lifts out of the grid: its photo and the white sheet both
// start on the tile's rectangle and grow into place (one container transform), the copy follows,
// and closing reverses the same path and crossfades back into the tile. Every motion starts from
// where things are on screen now, so a close during the open never jumps.
const courseDetail = document.querySelector('#course-detail');
const wide = matchMedia('(min-width: 761px)');
const drawer = 'cubic-bezier(.32,.72,0,1)';
const easeOut = 'cubic-bezier(.23,1,.32,1)';
let current = 0;
let lifted = null;
let pending = null;

const pieceHTML = index => `<svg class="piece" viewBox="0 0 24 24" aria-hidden="true">${icons[index]}</svg><span class="lock">${lockIcon}</span>`;

function copyHTML(index) {
  const course = courses[index];
  const locked = tiles[index].classList.contains('locked');
  const where = index === 0 ? 'In Success Blueprint and Ultimate Mastery' : 'Unlocks with Ultimate Mastery';
  return `<div class="cd-copy">
  <p class="overline cd-in" style="--i:0">${course.tag}</p>
  <h2 id="course-title" class="cd-in" style="--i:1">${course.name}</h2>
  <p class="cd-line cd-in" style="--i:2">${course.line}</p>
  <p class="cd-desc cd-in" style="--i:3">${course.description}</p>
  <ul class="cd-meta cd-in" style="--i:4"><li>Online course</li><li>Downloadable workbook</li><li>${where}</li></ul>
  <p class="cd-map cd-in" style="--i:4"><span class="sample-tag">Sample</span> Builds ${course.builds.replace('&', '&amp;')}</p>
  <div class="cd-actions cd-in" style="--i:5">
    <button class="button" type="button" id="course-to-pricing">${locked ? 'Unlock with Ultimate Mastery' : 'See membership details'} <span aria-hidden="true">→</span></button>
    <div class="cd-nav"><button class="round cd-step" type="button" data-step="-1" aria-label="Previous course"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg></button><span class="cd-count" aria-live="polite">${index + 1} of ${courses.length}</span><button class="round cd-step" type="button" data-step="1" aria-label="Next course"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg></button></div>
  </div>
</div>`;
}

function renderCourse(index) {
  current = index;
  const locked = tiles[index].classList.contains('locked');
  courseDetail.style.setProperty('--dx', '0px');
  courseDetail.style.setProperty('--base', '40ms');
  courseDetail.innerHTML = `<div class="cd-media"><span class="cd-grabber" aria-hidden="true"></span><img class="cd-photo" draggable="false" decoding="async" src="assets/${courses[index].image}" alt="" width="960" height="1200"><span class="cd-piece${locked ? ' is-locked' : ''}">${pieceHTML(index)}</span></div>${copyHTML(index)}`;
}

// The transform that puts `el` (in its laid-out place) onto `rect`, and the matching corner radius.
function onto(el, rect, radius) {
  const to = el.getBoundingClientRect();
  const sx = rect.width / to.width;
  const sy = rect.height / to.height;
  return {transform: `translate(${rect.left - to.left}px, ${rect.top - to.top}px) scale(${sx}, ${sy})`, clipPath: `inset(0 round ${radius / sx}px / ${radius / sy}px)`};
}

// Where the tile is, if any of it is on screen.
function tileRect(index) {
  const rect = tiles[index].getBoundingClientRect();
  return rect.bottom > 0 && rect.top < innerHeight ? rect : null;
}

const canMorph = keyboard => wide.matches && !reduce.matches && !keyboard;

function openCourse(index, trigger, keyboard) {
  courseDetail.classList.toggle('instant', keyboard);
  renderCourse(index);
  const morph = canMorph(keyboard);
  courseDialog.classList.toggle('morph', morph);
  showDialog(courseDialog, trigger, keyboard || morph);
  if (!morph) return;
  const media = courseDialog.querySelector('.cd-media');
  const sheet = courseDialog.querySelector('.cd-sheet');
  const from = tileRect(index);
  const grow = {duration: 320, easing: drawer};
  if (from) {
    lifted = tiles[index];
    lifted.classList.add('lifted');
    // Only the photo travels; the white card forms around its landing spot, and the piece (which sits
    // elsewhere on the tile) appears on arrival.
    media.animate([onto(media, from, 28), {transform: 'none', clipPath: 'inset(0 round 20px)'}], grow);
    media.querySelector('.cd-piece').animate([{opacity: 0, transform: 'scale(.9)'}, {opacity: 1, transform: 'none'}], {duration: 200, delay: grow.duration - 100, easing: easeOut, fill: 'backwards'});
    // A hovered tile shows its photo at 105%; start there so the lift has no jump.
    if (lifted.matches(':hover')) media.querySelector('.cd-photo').animate([{transform: 'scale(1.05)'}, {transform: 'none'}], grow);
  }
  sheet.animate([{opacity: 0, transform: 'scale(.97)', transformOrigin: '50% 50%'}, {opacity: 1, transform: 'none', transformOrigin: '50% 50%'}], {duration: 260, delay: from ? 60 : 0, easing: easeOut, fill: 'backwards'});
  courseDialog.querySelector('.close').animate([{opacity: 0}, {opacity: 1}], {duration: 140, delay: 120, easing: 'ease', fill: 'backwards'});
}


function closeCourse() {
  if (!courseDialog.classList.contains('morph') || reduce.matches) return closeDialog(courseDialog);
  if (courseDialog.classList.contains('is-closing')) return;
  courseDialog.classList.add('is-closing');
  const media = courseDialog.querySelector('.cd-media');
  const sheet = courseDialog.querySelector('.cd-sheet');
  // Start from the on-screen (presentation) position, then let go of any running animation.
  const mediaNow = media.getBoundingClientRect();
  const sheetOpacity = getComputedStyle(sheet).opacity;
  [media, sheet, ...media.querySelectorAll('.cd-photo')].forEach(el => el.getAnimations().forEach(animation => animation.cancel()));
  const to = tileRect(current);
  // The copy leaves first (from whatever opacity it has reached), then the photo and sheet travel.
  const back = {duration: 240, easing: drawer, fill: 'both'};
  courseDialog.querySelectorAll('.cd-copy, .close').forEach(el => el.animate([{opacity: 0}], {duration: 60, easing: 'ease', fill: 'forwards'}));
  let done;
  if (to) {
    const tile = tiles[current];
    if (lifted && lifted !== tile) lifted.classList.remove('lifted');
    lifted = tile;
    tile.classList.add('lifted');
    sheet.animate([{opacity: sheetOpacity, transformOrigin: '50% 50%'}, {opacity: 0, transform: 'scale(.97)', transformOrigin: '50% 50%'}], {duration: 140, easing: 'ease', fill: 'forwards'});
    media.querySelector('.cd-piece').animate([{opacity: 0}], {duration: 80, easing: 'ease', fill: 'forwards'});
    done = media.animate([{...onto(media, mediaNow, 20), opacity: 1}, {opacity: 1, offset: .7}, {...onto(media, to, 28), opacity: 0}], back).finished;
    // The tile fades up underneath as the photo lands, so its title and icon arrive softly.
    tile.animate([{opacity: 0}, {opacity: 1}], {duration: 100, delay: 150, easing: 'ease', fill: 'backwards'});
    tile.classList.remove('lifted');
  } else {
    sheet.animate([{opacity: 1}, {opacity: 0, transform: 'scale(.97)'}], {...back, duration: 160});
    done = media.animate([{opacity: 1}, {opacity: 0, transform: 'scale(.97)'}], {...back, duration: 160}).finished;
  }
  opener = tiles[current];
  done.then(() => {
    courseDialog.classList.remove('is-closing');
    courseDialog.close();
    courseDialog.getAnimations({subtree: true}).forEach(animation => animation.cancel());
  });
}

// Next/previous: the new photo crossfades over the old one, the piece swaps with a small settle,
// and the copy slides out the way you came and the new copy in from the other side.
function finishStep() {
  if (!pending) return;
  const {exit, index, dir} = pending;
  pending = null;
  exit.cancel();
  courseDetail.style.setProperty('--dx', `${dir * 16}px`);
  courseDetail.style.setProperty('--base', '0ms');
  courseDetail.querySelector('.cd-copy').outerHTML = copyHTML(index);
}

function stepCourse(dir, animated) {
  finishStep();
  const index = (current + dir + courses.length) % courses.length;
  opener = tiles[index];
  if (!animated || reduce.matches) {
    courseDetail.classList.add('instant');
    renderCourse(index);
    return;
  }
  courseDetail.classList.remove('instant');
  current = index;
  const media = courseDetail.querySelector('.cd-media');
  const old = [...media.querySelectorAll('.cd-photo')];
  const photo = Object.assign(document.createElement('img'), {className: 'cd-photo is-next', draggable: false, decoding: 'async', src: `assets/${courses[index].image}`, alt: '', width: 960, height: 1200});
  media.querySelector('.cd-piece').before(photo);
  photo.animate([{opacity: 0, transform: 'scale(1.04)'}, {opacity: 1, transform: 'none'}], {duration: 220, easing: easeOut}).finished
    .then(() => old.forEach(img => img.remove()), () => {});
  const piece = media.querySelector('.cd-piece');
  piece.classList.toggle('is-locked', tiles[index].classList.contains('locked'));
  piece.innerHTML = pieceHTML(index);
  piece.firstElementChild.animate([{opacity: 0, transform: 'scale(.8)'}, {opacity: 1, transform: 'none'}], {duration: 180, easing: easeOut});
  const exit = courseDetail.querySelector('.cd-copy').animate([{opacity: 1, transform: 'none'}, {opacity: 0, transform: `translateX(${-dir * 12}px)`}], {duration: 60, easing: easeOut, fill: 'forwards'});
  const step = {exit, index, dir};
  pending = step;
  exit.finished.then(() => { if (pending === step) finishStep(); }, () => {});
}

courseDialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') stepCourse(event.key === 'ArrowRight' ? 1 : -1, false);
});
// Phone sheet: drag the photo down to dismiss. It tracks the finger 1:1, resists upward drags,
// and a quick flick dismisses even when it is short.
(function sheetDrag() {
  let id = null;
  let startY = 0;
  let y = 0;
  let last = [];
  const offset = () => (y >= 0 ? y : -Math.sqrt(-y) * 3);
  courseDialog.addEventListener('pointerdown', event => {
    if (wide.matches || event.button !== 0 || !event.target.closest('.cd-media') || courseDialog.scrollTop > 0) return;
    id = event.pointerId;
    startY = event.clientY;
    y = 0;
    last = [{y: 0, t: event.timeStamp}];
    courseDialog.getAnimations().forEach(animation => animation.cancel());
    courseDialog.setPointerCapture(id);
  });
  courseDialog.addEventListener('pointermove', event => {
    if (event.pointerId !== id) return;
    y = event.clientY - startY;
    last = [...last.slice(-4), {y, t: event.timeStamp}];
    courseDialog.style.transform = `translateY(${offset()}px)`;
  });
  const release = event => {
    if (event.pointerId !== id) return;
    id = null;
    const first = last[0];
    const velocity = (y - first.y) / Math.max(1, event.timeStamp - first.t); // px per ms, recent moves only
    const from = {transform: `translateY(${offset()}px)`};
    courseDialog.style.transform = '';
    if (y > 120 || (y > 10 && velocity > 0.5)) {
      courseDialog.classList.add('dismissing');
      courseDialog.animate([from, {transform: 'translateY(100%)'}], {duration: 240, easing: drawer, fill: 'forwards'}).finished.then(() => {
        courseDialog.close();
        courseDialog.classList.remove('dismissing');
        courseDialog.getAnimations().forEach(animation => animation.cancel());
      });
    } else if (y !== 0) {
      courseDialog.animate([from, {transform: 'none'}], {duration: 320, easing: drawer});
    }
  };
  courseDialog.addEventListener('pointerup', release);
  courseDialog.addEventListener('pointercancel', release);
})();

courseDialog.addEventListener('close', () => {
  finishStep();
  lifted?.classList.remove('lifted');
  lifted = null;
});

function openEnroll(trigger, keyboard) {
  showStep('enroll-form');
  showDialog(enrollDialog, trigger, keyboard);
}

document.addEventListener('click', event => {
  const courseButton = event.target.closest('[data-course]');
  // A click with detail 0 came from Enter or Space, not a pointer.
  const keyboard = event.detail === 0;
  if (courseButton) openCourse(Number(courseButton.dataset.course), courseButton, keyboard);
  const stepButton = event.target.closest('.cd-step');
  if (stepButton) stepCourse(Number(stepButton.dataset.step), event.detail !== 0);
  const joinButton = event.target.closest('[data-join]');
  if (joinButton) openEnroll(joinButton, keyboard);
  const closeButton = event.target.closest('[data-close]');
  if (closeButton) closeButton.closest('dialog') === courseDialog ? closeCourse() : closeDialog(closeButton.closest('dialog'));
  if (event.target.closest('#course-to-pricing')) {
    courseDialog.close();
    opener = null;
    document.querySelector('#pricing').scrollIntoView({behavior: reduce.matches ? 'instant' : 'smooth'});
    document.querySelector('#pricing [data-join]').focus({preventScroll: true});
  }
});

[courseDialog, enrollDialog].forEach(dialog => {
  // Click on the backdrop closes.
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog === courseDialog ? closeCourse() : closeDialog(dialog);
  });
  // Escape plays the same exit as the close button.
  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    dialog === courseDialog ? closeCourse() : closeDialog(dialog);
  });
  dialog.addEventListener('close', () => opener?.focus({preventScroll: true}));
});

// Checkout preview steps
function showStep(id) {
  ['enroll-form', 'review', 'complete'].forEach(name => {
    const step = document.getElementById(name);
    step.hidden = name !== id;
    step.classList.toggle('enter-step', name === id);
  });
  enrollDialog.scrollTop = 0;
}

const form = document.querySelector('#enroll-form');
form.addEventListener('submit', event => {
  event.preventDefault();
  const name = form.elements.name.value.trim();
  if (!name) {
    form.elements.name.setCustomValidity('Please enter your name.');
    form.elements.name.reportValidity();
    return;
  }
  form.elements.name.setCustomValidity('');
  document.querySelector('#review-name').textContent = name;
  document.querySelector('#review-email').textContent = form.elements.email.value.trim();
  showStep('review');
  document.querySelector('#finish-preview').focus({preventScroll: true});
});
form.elements.name.addEventListener('input', event => event.target.setCustomValidity(''));

document.querySelector('#edit-details').addEventListener('click', () => {
  showStep('enroll-form');
  form.elements.name.focus({preventScroll: true});
});
document.querySelector('#finish-preview').addEventListener('click', () => {
  showStep('complete');
  document.querySelector('#complete button').focus({preventScroll: true});
});

// ── How Ultimate Mastery works: sample app previews you can touch. All data here is illustrative. ──
const pillars = {
  wealth: {name: 'Wealth', goal: 'Build a three-month emergency fund', quests: ['Track every expense for two weeks'], history: [4, 5, 5, 5]},
  career: {name: 'Career & Business', goal: 'Communicate with clients more confidently', quests: ['Prepare for and start one meaningful client conversation', 'Ask two clients for honest feedback'], history: [5, 5, 5, 6]},
  health: {name: 'Health', goal: 'Walk three times a week', quests: ['Walk Monday, Wednesday and Saturday mornings'], history: [5, 4, 4, 4]},
  fulfillment: {name: 'Fulfillment', goal: 'One evening a week with family', quests: [], history: [7, 7, 6, 7]}
};
const firstQuest = {
  wealth: 'Track every expense for one week, then review it on Sunday.',
  career: 'Prepare for and start one conversation you’ve been putting off.',
  health: 'Walk for twenty minutes on three mornings this week.',
  fulfillment: 'Plan one evening this week with someone who matters to you.'
};
const textEl = (tag, text) => { const el = document.createElement(tag); el.textContent = text; return el; };
const settle = el => { if (!reduce.matches) el.animate([{opacity: .35}, {opacity: 1}], {duration: 180, easing: easeOut}); };

// ── Stat charts: a radar with A–E grade rings, for the 4 Pillars (4 points) or the 7S (7 points). ──
const sevenS = {state: 'State', story: 'Story', strategy: 'Strategy', structure: 'Structure', selfImage: 'Self-Image', selfMastery: 'Self-Mastery', systems: 'Systems'};
const sevenNumbers = Object.fromEntries(Object.keys(sevenS).map((k, i) => [k, String(i + 1)]));
const pillarNames = Object.fromEntries(Object.entries(pillars).map(([k, p]) => [k, p.name]));
const pillarShort = Object.fromEntries(Object.entries(pillars).map(([k, p]) => [k, p.name.replace(' & Business', '')]));
const learnSample = {state: 6, story: 4, strategy: 7, structure: 5, selfImage: 5, selfMastery: 6, systems: 3};
const gradeOf = v => (v >= 9 ? 'A' : v >= 7 ? 'B' : v >= 5 ? 'C' : v >= 3 ? 'D' : 'E');
const SVGNS = 'http://www.w3.org/2000/svg';
let chartCount = 0;
function statChart(svg, labels, names = labels) {
  const keys = Object.keys(labels);
  const n = keys.length, C = 160, CY = 172, R = 104, uid = `sc${++chartCount}`;
  const at = (i, r) => {
    const a = -Math.PI / 2 + i * 2 * Math.PI / n;
    return [C + Math.cos(a) * r, CY + Math.sin(a) * r];
  };
  const el = (tag, attrs, parent = svg) => {
    const node = document.createElementNS(SVGNS, tag);
    Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
    parent.append(node);
    return node;
  };
  const shape = (r, i0 = 0) => keys.map((_, i) => at(i, typeof r === 'function' ? r(keys[i]) : r).join(',')).join(' ');
  const grad = el('radialGradient', {id: `${uid}-fill`, cx: C, cy: CY, r: R, gradientUnits: 'userSpaceOnUse'}, el('defs', {}));
  el('stop', {offset: '0', class: 'sc-stop-in'}, grad);
  el('stop', {offset: '1', class: 'sc-stop-out'}, grad);
  // Circular grade rings (A outermost, E innermost) and a faint orbit through the grade badges.
  el('circle', {class: 'sc-orbit', cx: C, cy: CY, r: R + 30});
  [1, .8, .6, .4, .2].forEach((f, i) => el('circle', {class: 'sc-ring' + (i % 2 ? ' alt' : ''), cx: C, cy: CY, r: R * f}));
  keys.forEach((_, i) => el('line', {class: 'sc-axis', x1: C, y1: CY, x2: at(i, R)[0], y2: at(i, R)[1]}));
  ['A', 'B', 'C', 'D', 'E'].forEach((g, i) => { el('text', {class: 'sc-scale', x: C + 6, y: CY - R * (1 - i * .2) + 12}).textContent = g; });
  const ghost = el('polygon', {class: 'sc-ghost'});
  const area = el('polygon', {class: 'sc-area', fill: `url(#${uid}-fill)`});
  const dots = keys.map(() => el('circle', {class: 'sc-dot', r: 4.5}));
  const tags = keys.map((k, i) => {
    const [x, y] = at(i, R + 30);
    const g = el('g', {class: 'sc-label', transform: `translate(${x.toFixed(1)} ${y.toFixed(1)})`});
    const below = Math.sin(-Math.PI / 2 + i * 2 * Math.PI / n) > .3;
    el('text', {class: 'sc-name', y: below ? 36 : -24}, g).textContent = labels[k];
    el('circle', {class: 'sc-badge', r: 15}, g);
    return {g, grade: el('text', {class: 'sc-grade', y: 6}, g)};
  });
  return {
    draw(values, focus) {
      area.setAttribute('points', shape(k => R * values[k] / 10));
      keys.forEach((k, i) => {
        const [x, y] = at(i, R * values[k] / 10);
        dots[i].setAttribute('cx', x.toFixed(1));
        dots[i].setAttribute('cy', y.toFixed(1));
        tags[i].grade.textContent = gradeOf(Math.round(values[k]));
        tags[i].g.classList.toggle('focus', k === focus);
      });
      svg.setAttribute('aria-label', 'Stat chart: ' + keys.map(k => `${names[k]} ${Math.round(values[k])} out of 10, grade ${gradeOf(Math.round(values[k]))}`).join('; '));
    },
    ghost(values) { ghost.setAttribute('points', shape(k => R * values[k] / 10)); }
  };
}
// Opens a chart out from a small shape to its values, once (skipped for reduced motion).
function growChart(chart, target, focus, done) {
  if (reduce.matches) { chart.draw(target, focus); done?.(); return; }
  const t0 = performance.now();
  const step = now => {
    const p = Math.min(1, (now - t0) / 700), k = 1 - Math.pow(1 - p, 3);
    chart.draw(Object.fromEntries(Object.entries(target).map(([key, v]) => [key, 2 + (v - 2) * k])), focus);
    if (p < 1) requestAnimationFrame(step); else done?.();
  };
  requestAnimationFrame(step);
}

(function growthApp() {
  const cards = document.querySelectorAll('#growth-app .pillar-card');
  const detail = document.querySelector('#pillar-detail');
  const svg = document.querySelector('#growth-chart svg');
  if (!detail || !svg) return;
  const chart = statChart(svg, pillarShort, pillarNames);
  const now = Object.fromEntries(Object.entries(pillars).map(([k, p]) => [k, p.history.at(-1)]));
  chart.ghost(Object.fromEntries(Object.entries(pillars).map(([k, p]) => [k, p.history.at(-2)])));
  let focus = 'career';
  chart.draw(now, focus);
  cards.forEach(card => card.addEventListener('click', () => {
    const p = pillars[card.dataset.pillar];
    focus = card.dataset.pillar;
    cards.forEach(c => c.setAttribute('aria-pressed', String(c === card)));
    chart.draw(now, focus);
    detail.querySelector('.pd-goal').textContent = p.goal;
    const list = detail.querySelector('.pd-quests');
    list.replaceChildren(...(p.quests.length ? p.quests.map(q => textEl('li', q)) : [textEl('li', 'No active quests. Create one when you’re ready.')]));
    list.classList.toggle('empty', !p.quests.length);
    settle(detail);
  }));
  // The Learn tab's 7S chart opens out the first time the tab is shown.
  const learn = document.querySelector('#learn-chart svg');
  const seven = statChart(learn, sevenNumbers, sevenS);
  seven.draw(learnSample, null);
  let grown = false;
  document.querySelector('#app-phone').addEventListener('screen', e => {
    if (e.detail === 'learn' && !grown) { grown = true; growChart(seven, learnSample, null); }
  });
})();

// The sample conversation plays once at reading pace the first time the MJ AI tab is shown.
// Bubbles keep their space while hidden. Reduced motion: the whole conversation is simply there.
(function chatPlay() {
  const chat = document.querySelector('#chat');
  const replay = document.querySelector('#chat-replay');
  const phone = document.querySelector('#app-phone');
  if (!chat || reduce.matches) return;
  const parts = [...chat.querySelectorAll('.msg, .msg-action')];
  const gaps = [0, 900, 1000, 1000, 800];
  let timers = [], played = false, finished = false, onAI = false;
  const play = () => {
    timers.forEach(clearTimeout);
    parts.forEach(m => m.classList.add('pending'));
    finished = false;
    replay.hidden = true;
    let at = 250;
    timers = parts.map((m, i) => setTimeout(() => {
      m.classList.remove('pending');
      if (i === parts.length - 1) { finished = true; replay.hidden = !onAI; }
    }, at += gaps[i]));
  };
  parts.forEach(m => m.classList.add('pending'));
  phone.addEventListener('screen', e => {
    onAI = e.detail === 'ai';
    replay.hidden = !(onAI && finished);
    if (onAI && !played) { played = true; play(); }
  });
  replay.addEventListener('click', play);
})();
// ── The app tour: one phone, five working tabs. On wide screens the phone stays put while the
// three stories scroll past and its screen follows what you're reading; on narrow screens the
// stories become tabs above the phone. ──
(function tour() {
  const phone = document.querySelector('#app-phone');
  if (!phone) return;
  const screens = [...phone.querySelectorAll('.screen')];
  const tabButtons = [...phone.querySelectorAll('.phone-tabs button')];
  const steps = [...document.querySelectorAll('.tour-step')];
  const switches = [...document.querySelectorAll('.tour-switch [role="tab"]')];
  const hint = document.querySelector('#tour-hint');
  const hints = {growth: 'tap a pillar', learn: '7S progress', ai: 'a conversation', quests: 'tap a stage', you: 'your profile'};
  const sticky = matchMedia('(min-width: 901px)');
  let current = null, lockUntil = 0;
  const show = name => {
    if (name === current) return;
    current = name;
    screens.forEach(s => {
      const on = s.dataset.screen === name;
      s.classList.toggle('is-active', on);
      s.inert = !on;
      s.setAttribute('aria-hidden', String(!on));
    });
    tabButtons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.screen === name)));
    hint.textContent = hints[name];
    phone.dispatchEvent(new CustomEvent('screen', {detail: name}));
  };
  const activate = (step, focus) => {
    steps.forEach(s => s.classList.toggle('is-active', s === step));
    switches.forEach(t => {
      const on = t.dataset.step === step.id;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      if (on && focus) t.focus();
    });
    show(step.dataset.screen);
  };
  // Wide: bring the matching story to the middle; the scroll keeps them in step.
  const goTo = step => {
    activate(step);
    if (!sticky.matches) return;
    lockUntil = performance.now() + 1200;
    step.scrollIntoView({block: 'center', behavior: reduce.matches ? 'auto' : 'smooth'});
  };
  tabButtons.forEach(b => b.addEventListener('click', () => {
    const step = steps.find(s => s.dataset.screen === b.dataset.screen);
    if (step) goTo(step); else show(b.dataset.screen);
  }));
  switches.forEach((t, i) => {
    t.addEventListener('click', () => activate(document.getElementById(t.dataset.step)));
    t.addEventListener('keydown', e => {
      const d = {ArrowRight: 1, ArrowLeft: -1}[e.key];
      if (!d) return;
      e.preventDefault();
      activate(document.getElementById(switches[(i + d + switches.length) % switches.length].dataset.step), true);
    });
  });
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      if (!sticky.matches || performance.now() < lockUntil) return;
      const hit = entries.find(e => e.isIntersecting);
      if (hit) activate(hit.target);
    }, {rootMargin: '-45% 0px -50% 0px'});
    steps.forEach(s => io.observe(s));
    addEventListener('scrollend', () => { lockUntil = 0; });
  }
  // Narrow: links to a story (journey cards, section menu) open its tab first.
  document.addEventListener('click', e => {
    const link = e.target.closest('a[href^="#"]');
    const step = link && steps.find(s => `#${s.id}` === link.getAttribute('href'));
    if (!step || sticky.matches) return;
    e.preventDefault();
    activate(step);
    document.querySelector('#tour').scrollIntoView({behavior: reduce.matches ? 'auto' : 'smooth'});
  });
  activate(steps.find(s => `#${s.id}` === location.hash) || steps[0]);
})();


(function sevenTabs() {
  const tabs = [...document.querySelectorAll('.seven [role="tab"]')];
  const panel = document.querySelector('#seven-panel');
  if (!panel) return;
  const inside = [
    ['Noticing your state', 'What state were you in before your last important conversation?', 'Three times today, pause and name your state in one word.'],
    ['The stories you repeat', 'What do you tell yourself when something goes wrong?', 'Write one story you repeat, then write a more useful version.'],
    ['From wish to plan', 'Which goal matters most this month, and why?', 'Turn one goal into three concrete next steps.'],
    ['Designing your day', 'Which part of your day works against you?', 'Change one thing in your space that makes the next step easier.'],
    ['Who you’re becoming', 'How would the person who has reached your goal act tomorrow?', 'Do one thing today the way that person would.'],
    ['Keeping promises to yourself', 'Where did you choose comfort over commitment this week?', 'Pick one small promise and keep it for seven days.'],
    ['Making it repeatable', 'What worked this week that you want to keep?', 'Turn one habit into a weekly routine with a set time.']
  ];
  const select = (i, focus) => {
    tabs.forEach((t, n) => { t.setAttribute('aria-selected', String(n === i)); t.tabIndex = n === i ? 0 : -1; });
    panel.setAttribute('aria-labelledby', tabs[i].id);
    panel.querySelector('.sp-name').textContent = `Inside ${tabs[i].querySelector('b').textContent}`;
    panel.querySelectorAll('.sp-text').forEach((el, k) => { el.textContent = inside[i][k]; });
    settle(panel.querySelector('.sp-grid'));
    if (focus) tabs[i].focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(i));
    t.addEventListener('keydown', e => {
      const step = {ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1}[e.key];
      if (e.key === 'Home' || e.key === 'End') { e.preventDefault(); select(e.key === 'Home' ? 0 : tabs.length - 1, true); }
      else if (step) { e.preventDefault(); select((i + step + tabs.length) % tabs.length, true); }
    });
  });
})();

(function questStages() {
  const stages = [...document.querySelectorAll('#quest-app .lifecycle button')];
  const note = document.querySelector('#stage-note');
  if (!note) return;
  const notes = [
    'Choose a pillar and a goal, then describe one specific action.',
    'Set when you’ll do it and how you’ll know it’s done.',
    'Do it this week. MJ AI can check in, if you’d like.',
    'Reflect: what happened, what you learned, what you’d improve.',
    'Complete it, adjust it, or keep going. Your pillar score only changes at your next self-assessment.'
  ];
  stages.forEach((b, i) => b.addEventListener('click', () => {
    stages.forEach((s, n) => {
      s.classList.toggle('done', n < i);
      s.classList.toggle('now', n === i);
      s.setAttribute('aria-pressed', String(n === i));
    });
    note.textContent = notes[i];
    settle(note);
  }));
})();

(function historySwitch() {
  const chips = document.querySelectorAll('#history-app .history-switch button');
  const bars = document.querySelectorAll('#history li');
  const name = document.querySelector('#history-name');
  chips.forEach(chip => chip.addEventListener('click', () => {
    const p = pillars[chip.dataset.h];
    chips.forEach(c => c.setAttribute('aria-pressed', String(c === chip)));
    name.textContent = p.name;
    bars.forEach((li, i) => { li.style.setProperty('--v', p.history[i] / 10); li.querySelector('b').textContent = p.history[i]; });
  }));
})();

// The phone keeps true iPhone proportions and scales as a whole (text included) to fit its column,
// and, where it stays on screen while you scroll, to fit the window's height.
(function fitPhones() {
  const phone = document.querySelector('.device');
  if (!phone || !('ResizeObserver' in window)) return;
  const sticky = matchMedia('(min-width: 901px)'), narrow = matchMedia('(max-width: 760px)');
  // The phone's natural size changes only at the 760px breakpoint, so it is measured then, not on every
  // resize: clearing the zoom to re-measure forced two full layouts of the phone each time, even when
  // nothing changed (opening a course dialog was enough to trigger it, mid-animation).
  let natural;
  const measure = () => {
    phone.style.zoom = '';
    natural = {w: phone.offsetWidth, h: phone.offsetHeight};
  };
  const fit = () => {
    if (!natural) measure();
    const room = phone.parentElement.clientWidth - 24;
    const tall = innerHeight - (parseFloat(getComputedStyle(phone.parentElement).top) || 0) - 56;
    const scale = Math.min(1, room / natural.w, sticky.matches ? tall / natural.h : 1);
    const zoom = scale < 1 ? scale.toFixed(3) : '';
    if (phone.style.zoom !== zoom) phone.style.zoom = zoom;
  };
  narrow.addEventListener('change', () => { natural = null; fit(); });
  new ResizeObserver(fit).observe(phone.parentElement);
  addEventListener('resize', fit, {passive: true});
})();

(function checkIn() {
  const form = document.querySelector('#checkin-form');
  const result = document.querySelector('#checkin-result');
  if (!form) return;
  let sevenTouched = false;
  const groups = {
    pillars: {pane: form.querySelector('#ci-pane-pillars'), chart: statChart(form.querySelector('#stat-live svg'), pillarShort, pillarNames)},
    seven: {pane: form.querySelector('#ci-pane-7s'), chart: statChart(form.querySelector('#stat-live-7s svg'), sevenNumbers, sevenS)}
  };
  Object.entries(groups).forEach(([name, g]) => {
    g.inputs = [...g.pane.querySelectorAll('input[type="range"]')];
    g.values = () => Object.fromEntries(g.inputs.map(i => [i.name, Number(i.value)]));
    g.rounded = () => Object.fromEntries(g.inputs.map(i => [i.name, Math.round(i.value)]));
    let focus = null, frame = 0;
    const redraw = () => { frame = 0; g.chart.draw(g.values(), focus); };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(redraw); };
    g.redraw = redraw;
    g.inputs.forEach(input => {
      const out = form.querySelector(`output[for="${input.id}"]`);
      let shown = Math.round(input.value);
      // The thumb glides with the finger; the number and grade move in whole steps.
      const sync = () => {
        const v = Number(input.value), whole = Math.round(v);
        input.style.setProperty('--fill', `${(v - 1) / 9 * 100}%`);
        input.setAttribute('aria-valuetext', `${whole} out of 10`);
        if (whole !== shown) {
          shown = whole;
          if (!reduce.matches) out.animate([{transform: 'scale(1.18)'}, {transform: 'scale(1)'}], {duration: 180, easing: easeOut});
        }
        out.value = whole;
        schedule();
      };
      // On release, settle onto the nearest whole number.
      const settleValue = () => {
        const from = Number(input.value), to = Math.round(from);
        if (from === to) return;
        if (reduce.matches) { input.value = to; sync(); return; }
        const t0 = performance.now();
        const step = now => {
          const p = Math.min(1, (now - t0) / 160), k = 1 - Math.pow(1 - p, 3);
          input.value = from + (to - from) * k;
          sync();
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      };
      input.addEventListener('input', () => { if (name === 'seven') sevenTouched = true; sync(); });
      input.addEventListener('change', settleValue);
      const setFocus = f => () => { focus = f; schedule(); };
      input.addEventListener('focus', setFocus(input.name));
      input.addEventListener('pointerdown', setFocus(input.name));
      input.addEventListener('blur', setFocus(null));
      // Arrow keys move one whole point, not a hundredth.
      input.addEventListener('keydown', e => {
        const d = {ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1}[e.key];
        if (!d) return;
        e.preventDefault();
        input.value = Math.min(10, Math.max(1, Math.round(input.value) + d));
        if (name === 'seven') sevenTouched = true;
        sync();
      });
      sync();
    });
    redraw();
  });

  // First view of each chart: it opens out from a small shape to the current ratings.
  const grown = new Set();
  const grow = name => {
    if (grown.has(name)) return;
    grown.add(name);
    growChart(groups[name].chart, groups[name].values(), null, groups[name].redraw);
  };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); grow('pillars'); } }, {threshold: .5});
    io.observe(form.querySelector('#stat-live'));
  }

  // 4 Pillars / 7S
  const modes = [...form.querySelectorAll('.ci-mode [role="tab"]')];
  const selectMode = (tab, focus) => {
    modes.forEach(t => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) tab.focus();
    if (tab.id === 'ci-tab-7s') grow('seven');
  };
  modes.forEach((t, i) => {
    t.addEventListener('click', () => selectMode(t));
    t.addEventListener('keydown', e => {
      const d = {ArrowRight: 1, ArrowLeft: -1}[e.key];
      if (d) { e.preventDefault(); selectMode(modes[(i + d + modes.length) % modes.length], true); }
    });
  });

  const resultChart = statChart(result.querySelector('#stat-result svg'), pillarShort, pillarNames);
  const resultSeven = statChart(result.querySelector('#stat-result-7s svg'), sevenNumbers, sevenS);
  let card = null;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const values = groups.pillars.rounded();
    const chosen = new FormData(form).get('priority');
    const priority = chosen || Object.keys(values).reduce((low, k) => (values[k] < values[low] ? k : low));
    result.querySelector('#result-priority').textContent = pillars[priority].name + (chosen ? '' : ' (your lowest today)');
    result.querySelector('#result-quest').textContent = firstQuest[priority];
    resultChart.draw(values, priority);
    result.querySelector('#result-bars').replaceChildren(...Object.entries(values).map(([k, v]) => {
      const li = document.createElement('li');
      li.classList.toggle('is-priority', k === priority);
      li.append(textEl('span', pillars[k].name), textEl('em', gradeOf(v)), textEl('b', `${v}/10`));
      return li;
    }));
    const seven = sevenTouched ? groups.seven.rounded() : null;
    result.querySelector('#result-seven').hidden = !seven;
    let sevenLine = '';
    if (seven) {
      const ks = Object.keys(seven), scores = ks.map(k => seven[k]);
      const top = ks.filter(k => seven[k] === Math.max(...scores));
      const bottom = ks.filter(k => seven[k] === Math.min(...scores));
      // Ties are named honestly: "State and Story", or "State and 4 others", never just the first in the list.
      const names = list => list.length === 1 ? sevenS[list[0]]
        : list.length === 2 ? `${sevenS[list[0]]} and ${sevenS[list[1]]}`
        : `${sevenS[list[0]]} and ${list.length - 1} others`;
      sevenLine = top.length === ks.length
        ? 'All seven feel about the same today. Pick the one that matters most to build next.'
        : `Strongest: ${names(top)}. To build next: ${names(bottom)}.`;
      resultSeven.draw(seven, bottom.length === 1 ? bottom[0] : null);
      result.querySelector('#result-seven-text').textContent = sevenLine;
    }
    card = {values, priority, sevenLine};
    form.hidden = true;
    result.hidden = false;
    result.focus({preventScroll: true});
    result.scrollIntoView({block: 'nearest', behavior: reduce.matches ? 'auto' : 'smooth'});
  });
  document.querySelector('#checkin-again').addEventListener('click', () => {
    result.hidden = true;
    form.hidden = false;
    form.querySelector('[role="tab"][aria-selected="true"]').focus();
  });
  document.querySelector('#stat-save').addEventListener('click', e => { if (card) saveStatCard(card, e.currentTarget); });
})();

// Stat card: a 1080 x 1920 story image of the result, drawn in the browser. Nothing is uploaded.
// Phones share it straight to an app where they can; everywhere else it downloads.
const STYLE_PROPS = ['filter', 'fill', 'stroke', 'stroke-width', 'stroke-dasharray', 'stroke-linejoin', 'opacity', 'font-size', 'font-weight', 'text-anchor', 'stop-color', 'stop-opacity'];
function inlineChart(svg) {
  const copy = svg.cloneNode(true);
  const from = [svg, ...svg.querySelectorAll('*')], to = [copy, ...copy.querySelectorAll('*')];
  from.forEach((node, i) => {
    const cs = getComputedStyle(node);
    to[i].setAttribute('style', STYLE_PROPS.map(p => `${p}:${cs.getPropertyValue(p)}`).join(';'));
  });
  copy.removeAttribute('role');
  return new XMLSerializer().serializeToString(copy);
}
async function saveStatCard({values, priority, sevenLine}, button) {
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const font = getComputedStyle(document.body).fontFamily.replace(/"/g, "'");
  const chart = inlineChart(document.querySelector('#stat-result svg'))
    .replace('<svg', '<svg x="110" y="420" width="860" height="850"');
  const rows = Object.entries(values).map(([k, v], i) => {
    const y = 1360 + i * 92, hot = k === priority;
    return `<text x="150" y="${y}" font-size="40" fill="${hot ? '#fff' : '#a1a1a6'}" font-weight="${hot ? 700 : 500}">${esc(pillars[k].name)}</text>
      <circle cx="740" cy="${y - 14}" r="32" fill="${hot ? '#0066d6' : '#2c2c2e'}"/>
      <text x="740" y="${y}" font-size="38" font-weight="800" fill="#fff" text-anchor="middle">${gradeOf(v)}</text>
      <text x="930" y="${y}" font-size="38" font-weight="700" fill="#fff" text-anchor="end">${v}/10</text>`;
  }).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920" font-family="${font}">
    <defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#0b1b33"/></linearGradient></defs>
    <rect width="1080" height="1920" fill="url(#bg)"/>
    <text x="150" y="190" font-size="30" font-weight="700" letter-spacing="6" fill="#6e9fe0">ULTIMATE MASTERY · CHECK IN</text>
    <text x="150" y="300" font-size="92" font-weight="800" fill="#fff">My starting point.</text>
    <text x="150" y="372" font-size="42" fill="#a1a1a6">Priority: ${esc(pillars[priority].name)}</text>
    ${chart}${rows}
    ${sevenLine ? `<text x="150" y="1712" font-size="34" fill="#a1a1a6">${sevenLine.split(/(?<=\.) /).map((s, i) => `<tspan x="150" dy="${i ? 48 : 0}">${i ? '' : '7S · '}${esc(s)}</tspan>`).join('')}</text>` : ''}
    <text x="150" y="1830" font-size="28" fill="#6e6e73">Self-rated, not a diagnosis · ${new Date().toLocaleDateString(undefined, {month: 'long', day: 'numeric', year: 'numeric'})}</text>
  </svg>`;
  button.disabled = true;
  try {
    const img = new Image();
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    await img.decode();
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1920;
    canvas.getContext('2d').drawImage(img, 0, 0);
    const blob = await new Promise(r => canvas.toBlob(r, 'image/png'));
    const file = new File([blob], 'my-stat-card.png', {type: 'image/png'});
    if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({files: [file]})) {
      await navigator.share({files: [file], title: 'My starting point'}).catch(() => {});
    } else {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = file.name;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    }
  } finally {
    button.disabled = false;
  }
}

// Section menu: appears while you're inside "How it works" and marks the part you're reading.
(function chapters() {
  const bar = document.querySelector('#chapters');
  const header = document.querySelector('.header');
  if (!bar || !('IntersectionObserver' in window)) return;
  const track = bar.querySelector('.chapters-track');
  const links = [...bar.querySelectorAll('a')];
  const sections = links.map(a => document.querySelector(a.getAttribute('href')));
  const setHeader = () => document.documentElement.style.setProperty('--hh', `${header.offsetHeight}px`);
  requestAnimationFrame(setHeader);
  addEventListener('resize', setHeader);
  const inView = new Set();
  // Shown from the first chapter to the last, hidden everywhere else on the page.
  const span = new IntersectionObserver(entries => {
    entries.forEach(e => e.isIntersecting ? inView.add(e.target) : inView.delete(e.target));
    bar.classList.toggle('show', inView.size > 0);
    bar.inert = inView.size === 0;
  }, {rootMargin: '-120px 0px 0px 0px'});
  sections.forEach(s => span.observe(s));
  const mark = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    const link = links[sections.indexOf(e.target)];
    links.forEach(l => (l === link ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current')));
    track.scrollTo({left: link.offsetLeft - (track.clientWidth - link.offsetWidth) / 2, behavior: reduce.matches ? 'auto' : 'smooth'});
  }), {rootMargin: '-45% 0px -50% 0px'});
  sections.forEach(s => mark.observe(s));
})();
