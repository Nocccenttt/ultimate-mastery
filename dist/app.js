'use strict';

const courses = [
  {name: 'The Success Blueprint', tag: 'YOUR FOUNDATION', line: 'Start with your patterns.', image: 'workbook.webp', description: 'Explore the Success Blueprint course alongside its downloadable workbook. Build a practice of noticing your patterns and applying what you learn.'},
  {name: '10 Powerful Skills', tag: 'EXPAND YOUR TOOLKIT', line: 'Make room for new capabilities.', image: 'teaching.webp', description: 'Explore 10 Powerful Skills as part of your course library, with its own downloadable workbook.'},
  {name: 'Self Mastery', tag: 'START WITH YOU', line: 'A deeper look inward.', image: 'c-self.webp', description: 'Continue your personal learning with Self Mastery. Work through the online course and its accompanying downloadable workbook.'},
  {name: 'Sales Mastery', tag: 'GROW YOUR PRACTICE', line: 'Build your sales toolkit.', image: 'c-sales.webp', description: 'Access the Sales Mastery online course and its downloadable workbook, and put each lesson into practice.'},
  {name: 'Art of Persuasion', tag: 'CONNECT WITH PURPOSE', line: 'Explore the way you communicate.', image: 'c-persuasion.webp', description: 'Discover Art of Persuasion in your course library and use its downloadable workbook to put your learning into practice.'},
  {name: 'Straightline System', tag: 'BUILD YOUR APPROACH', line: 'Bring structure to your learning.', image: 'room.webp', description: 'Study the Straightline System online course with its own downloadable workbook.'},
  {name: 'Time of Your Life', tag: 'MAKE SPACE FOR MORE', line: 'Your next chapter starts here.', image: 'c-time.webp', description: 'Explore Time of Your Life as part of your membership, with an accompanying downloadable workbook.'}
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
    tile.style.setProperty('--d', unlocking ? `${order++ * 70}ms` : '0ms');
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
    more.innerHTML = open ? 'Show fewer rows <span aria-hidden="true">↑</span>' : 'Show all 9 rows <span aria-hidden="true">↓</span>';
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
  update();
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

function showDialog(dialog, trigger) {
  opener = trigger;
  dialog.classList.remove('closing');
  // Keyboard users get the dialog without motion.
  dialog.style.animation = trigger?.matches(':focus-visible') ? 'none' : '';
  dialog.showModal();
}
function closeDialog(dialog) {
  if (!dialog.open || dialog.classList.contains('closing')) return;
  const animated = !reduce.matches && dialog.style.animation !== 'none';
  if (!animated) {
    dialog.close();
    return;
  }
  dialog.classList.add('closing');
  dialog.addEventListener('animationend', () => {
    dialog.classList.remove('closing');
    dialog.close();
  }, {once: true});
}

// Course detail: the tile's photo grows into the dialog (desktop, pointer, motion allowed),
// the copy follows in a short stagger, and closing sends the photo back to its tile.
const courseDetail = document.querySelector('#course-detail');
const wide = matchMedia('(min-width: 761px)');
let current = 0;

function renderCourse(index, dir = 0) {
  current = index;
  const course = courses[index];
  const locked = tiles[index].classList.contains('locked');
  const where = index === 0 ? 'In Success Blueprint and Ultimate Mastery' : 'Unlocks with Ultimate Mastery';
  courseDetail.style.setProperty('--dx', `${dir * 16}px`);
  courseDetail.style.setProperty('--base', dir ? '0ms' : '140ms');
  courseDetail.classList.toggle('stepped', dir !== 0);
  courseDetail.innerHTML = `<div class="cd-media"><img class="cd-photo" src="assets/${course.image}" alt="" width="960" height="1200"><span class="cd-piece${locked ? ' is-locked' : ''}"><svg class="piece" viewBox="0 0 24 24" aria-hidden="true">${icons[index]}</svg><span class="lock">${lockIcon}</span></span></div>
<div class="cd-copy">
  <p class="overline cd-in" style="--i:0">${course.tag}</p>
  <h2 id="course-title" class="cd-in" style="--i:1">${course.name}</h2>
  <p class="cd-line cd-in" style="--i:2">${course.line}</p>
  <p class="cd-desc cd-in" style="--i:3">${course.description}</p>
  <ul class="cd-meta cd-in" style="--i:4"><li>Online course</li><li>Downloadable workbook</li><li>${where}</li></ul>
  <div class="cd-actions cd-in" style="--i:5">
    <button class="button" type="button" id="course-to-pricing">${locked ? 'Unlock with Ultimate Mastery' : 'See membership details'} <span aria-hidden="true">→</span></button>
    <div class="cd-nav"><button class="round cd-step" type="button" data-step="-1" aria-label="Previous course"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg></button><span class="cd-count" aria-live="polite">${index + 1} of ${courses.length}</span><button class="round cd-step" type="button" data-step="1" aria-label="Next course"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg></button></div>
  </div>
</div>`;
}

// Where the tile's photo sits relative to the dialog's photo, as a transform.
function tileTransform(index) {
  const from = tiles[index].getBoundingClientRect();
  const media = courseDialog.querySelector('.cd-media');
  const to = media.getBoundingClientRect();
  const visible = from.bottom > 0 && from.top < innerHeight;
  if (!visible) return null;
  return `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})`;
}

function canMorph(trigger) {
  return wide.matches && !reduce.matches && !(trigger?.matches(':focus-visible'));
}

function openCourse(index, trigger) {
  courseDetail.classList.toggle('instant', Boolean(trigger?.matches(':focus-visible')));
  renderCourse(index);
  const morph = canMorph(trigger);
  courseDialog.classList.toggle('morph', morph);
  showDialog(courseDialog, trigger);
  if (!morph) return;
  courseDialog.style.animation = 'none';
  const media = courseDialog.querySelector('.cd-media');
  const start = tileTransform(index);
  const sheet = courseDialog.querySelector('.cd-sheet');
  const appear = {duration: 320, easing: 'cubic-bezier(.23,1,.32,1)', fill: 'backwards', delay: 40};
  sheet.animate([{opacity: 0, transform: 'scale(.96)'}, {opacity: 1, transform: 'none'}], appear);
  courseDialog.querySelector('.close').animate([{opacity: 0}, {opacity: 1}], {...appear, delay: 160});
  start
    ? media.animate([{transform: start, borderRadius: '28px'}, {transform: 'none', borderRadius: '20px'}], {duration: 520, easing: 'cubic-bezier(.32,.72,0,1)'})
    : media.animate([{opacity: 0, transform: 'scale(.96)'}, {opacity: 1, transform: 'none'}], {duration: 320, easing: 'cubic-bezier(.23,1,.32,1)'});
}

function closeCourse() {
  if (!courseDialog.classList.contains('morph') || reduce.matches) return closeDialog(courseDialog);
  if (courseDialog.classList.contains('closing')) return;
  courseDialog.classList.add('closing');
  const media = courseDialog.querySelector('.cd-media');
  const end = tileTransform(current);
  const fast = {duration: 260, easing: 'cubic-bezier(.32,.72,0,1)', fill: 'forwards'};
  courseDialog.querySelectorAll('.cd-copy, .close').forEach(el => el.animate([{opacity: 1}, {opacity: 0}], {duration: 120, fill: 'forwards'}));
  courseDialog.querySelector('.cd-sheet').animate([{opacity: 1}, {opacity: 0, transform: 'scale(.97)'}], {...fast, duration: 200});
  const back = end
    ? media.animate([{transform: 'none', borderRadius: '20px'}, {transform: end, borderRadius: '28px'}], fast)
    : media.animate([{opacity: 1}, {opacity: 0, transform: 'scale(.97)'}], {...fast, duration: 180});
  opener = tiles[current];
  back.finished.then(() => {
    courseDialog.classList.remove('closing');
    courseDialog.close();
    courseDialog.getAnimations({subtree: true}).forEach(animation => animation.cancel());
  });
}

function stepCourse(dir, animated) {
  const next = (current + dir + courses.length) % courses.length;
  courseDetail.classList.toggle('instant', !animated || reduce.matches);
  renderCourse(next, dir);
  opener = tiles[next];
}

courseDialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') stepCourse(event.key === 'ArrowRight' ? 1 : -1, false);
});

function openEnroll(trigger) {
  showStep('enroll-form');
  showDialog(enrollDialog, trigger);
}

document.addEventListener('click', event => {
  const courseButton = event.target.closest('[data-course]');
  if (courseButton) openCourse(Number(courseButton.dataset.course), courseButton);
  const stepButton = event.target.closest('.cd-step');
  if (stepButton) stepCourse(Number(stepButton.dataset.step), event.detail !== 0);
  const joinButton = event.target.closest('[data-join]');
  if (joinButton) openEnroll(joinButton);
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
