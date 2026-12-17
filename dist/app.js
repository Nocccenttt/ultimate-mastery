'use strict';

const courses = [
  {name: 'The Success Blueprint', tag: 'YOUR FOUNDATION', line: 'Start with your patterns.', image: 'workbook.webp', description: 'Explore the Success Blueprint course alongside its downloadable workbook. Build a practice of noticing your patterns and applying what you learn.'},
  {name: '10 Powerful Skills', tag: 'EXPAND YOUR TOOLKIT', line: 'Make room for new capabilities.', image: 'teaching.webp', description: 'Explore 10 Powerful Skills as part of your course library, with its own downloadable workbook.'},
  {name: 'Self Mastery', tag: 'START WITH YOU', line: 'A deeper look inward.', image: 'self.webp', description: 'Continue your personal learning with Self Mastery. Work through the online course and its accompanying downloadable workbook.'},
  {name: 'Sales Mastery', tag: 'GROW YOUR PRACTICE', line: 'Build your sales toolkit.', image: 'coaching.webp', description: 'Access the Sales Mastery online course and its downloadable workbook, and put each lesson into practice.'},
  {name: 'Art of Persuasion', tag: 'CONNECT WITH PURPOSE', line: 'Explore the way you communicate.', image: 'community.webp', description: 'Discover Art of Persuasion in your course library and use its downloadable workbook to put your learning into practice.'},
  {name: 'Straightline System', tag: 'BUILD YOUR APPROACH', line: 'Bring structure to your learning.', image: 'room.webp', description: 'Study the Straightline System online course with its own downloadable workbook.'},
  {name: 'Time of Your Life', tag: 'MAKE SPACE FOR MORE', line: 'Your next chapter starts here.', image: 'teaching.webp', description: 'Explore Time of Your Life as part of your membership, with an accompanying downloadable workbook.'}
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

const track = document.querySelector('#course-track');
courses.forEach((course, index) => {
  const card = document.createElement('article');
  card.className = 'course-card';
  const badge = index === 0 ? '<span class="badge">From Success Blueprint</span>' : '';
  card.innerHTML = `<img src="assets/${course.image}" alt="" loading="lazy" width="700" height="930"><span class="course-num">${String(index + 1).padStart(2, '0')} / ${String(courses.length).padStart(2, '0')}</span>${badge}<div class="course-copy"><p class="overline">${course.tag}</p><h3>${course.name}</h3><p>${course.line}</p><button class="button" data-course="${index}" aria-label="Explore ${course.name}">Explore course</button></div>`;
  track.append(card);
});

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

// Course carousel
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const viewport = document.querySelector('.course-viewport');
const prev = document.querySelector('#course-prev');
const next = document.querySelector('#course-next');

function updateCarousel() {
  prev.disabled = viewport.scrollLeft < 2;
  next.disabled = viewport.scrollLeft + viewport.clientWidth >= viewport.scrollWidth - 2;
}
function moveCourses(direction, keyboard) {
  const step = track.firstElementChild.getBoundingClientRect().width + 24;
  viewport.scrollBy({left: direction * step, behavior: reduce.matches || keyboard ? 'instant' : 'smooth'});
}
prev.addEventListener('click', event => moveCourses(-1, event.detail === 0));
next.addEventListener('click', event => moveCourses(1, event.detail === 0));
viewport.addEventListener('scroll', updateCarousel, {passive: true});
window.addEventListener('resize', updateCarousel);
updateCarousel();
viewport.addEventListener('keydown', event => {
  if (event.target !== viewport) return;
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    event.preventDefault();
    moveCourses(event.key === 'ArrowRight' ? 1 : -1, true);
  }
});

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

function openEnroll(trigger) {
  showStep('enroll-form');
  showDialog(enrollDialog, trigger);
}

document.addEventListener('click', event => {
  const courseButton = event.target.closest('[data-course]');
  if (courseButton) {
    const course = courses[Number(courseButton.dataset.course)];
    document.querySelector('#course-detail').innerHTML = `<img class="course-detail-image" src="assets/${course.image}" alt="" width="1000" height="500"><div class="course-detail-copy"><p class="overline">INCLUDED IN ULTIMATE MASTERY</p><h2 id="course-title">${course.name}</h2><p>${course.description}</p><p>Online course + downloadable workbook.</p><button class="button" id="course-to-pricing">See membership details</button></div>`;
    showDialog(courseDialog, courseButton);
  }
  const joinButton = event.target.closest('[data-join]');
  if (joinButton) openEnroll(joinButton);
  const closeButton = event.target.closest('[data-close]');
  if (closeButton) closeDialog(closeButton.closest('dialog'));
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
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) closeDialog(dialog);
  });
  // Escape plays the same exit as the close button.
  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    closeDialog(dialog);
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
