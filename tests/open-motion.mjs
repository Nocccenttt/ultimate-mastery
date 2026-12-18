import assert from 'node:assert/strict';

// What a visitor sees when they click a course for the first time on desktop: the photo travels from
// its tile into the dialog in steps, never in one leap. Each run uses a fresh browser, because the
// first open (nothing drawn yet) is where dropped frames made the photo jump 300-480px in one frame.
// At 60fps this curve's largest natural step for this distance is about 95px; 200px is two frames.
const MAX_STEP_PX = 200;

// Pass Playwright's `chromium` and the file:// URL of dist/index.html.
export async function openMotion(chromium, url, {runs = 3, channel = 'chrome'} = {}) {
  const worst = [];
  for (let run = 0; run < runs; run++) {
    const browser = await chromium.launch({channel});
    const page = await browser.newPage({viewport: {width: 1440, height: 900}});
    await page.goto(url);
    await page.evaluate(() => {
      document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
      document.querySelector('#courses').scrollIntoView({behavior: 'instant'});
      scrollBy(0, 250);
    });
    await page.waitForTimeout(2000);
    const box = await page.locator('#collection .unlock').nth(2).boundingBox();
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.waitForTimeout(400);
    await page.evaluate(() => {
      window.steps = [];
      let last = null;
      (function sample() {
        const media = document.querySelector('#course-dialog[open] .cd-media');
        if (media) {
          const r = media.getBoundingClientRect();
          if (last) steps.push(Math.max(Math.abs(r.x - last.x), Math.abs(r.y - last.y), Math.abs(r.width - last.width)));
          last = r;
        }
        if (steps.length < 60) requestAnimationFrame(sample);
      })();
    });
    await page.mouse.down();
    await page.waitForTimeout(80);
    await page.mouse.up();
    await page.waitForTimeout(800);
    const steps = await page.evaluate(() => steps);
    assert.ok(steps.some(step => step > 20), 'the photo should visibly travel from the tile');
    worst.push(Math.round(Math.max(...steps)));
    await browser.close();
  }
  const median = [...worst].sort((a, b) => a - b)[Math.floor(worst.length / 2)];
  assert.ok(median <= MAX_STEP_PX, `photo jumped ${median}px in one frame (runs: ${worst.join(', ')}px; limit ${MAX_STEP_PX}px)`);
  return {worstStepPerRun: worst};
}
