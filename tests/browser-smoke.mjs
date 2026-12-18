import assert from 'node:assert/strict';

// Pass a Playwright `page` already open on the served dist/ folder. No browser is launched here.
export async function membershipSmoke(page) {
  assert.equal(await page.getByRole('heading', {name: 'Master yourself. Expand everything.', level: 1, exact: true}).count(), 1);

  // The playbook's five website sections are on the page (on phones, two sit behind the app tour's tabs).
  for (const name of ['Grow in what matters most.', 'Master the foundations. Expand your possibilities.',
    'Your journey is personal. Your coaching should be, too.', 'Turn what you learn into how you live.',
    'See your progress. Shape what’s next.']) {
    assert.equal(await page.getByRole('heading', {name, exact: true, includeHidden: true}).count(), 1, name);
  }
  // Playbook guardrails: every app preview is labelled as sample data, and no tier is promised
  // MJ AI, Growth Quests or a Success Partner until the entitlements per tier are confirmed.
  const previews = await page.locator('.app-figure').evaluateAll(figs => figs.map(f => f.querySelector(':scope > figcaption')?.textContent ?? ''));
  assert.ok(previews.length >= 5 && previews.every(c => /sample/i.test(c)), `unlabelled preview: ${previews}`);
  // Demo samples are allowed only where they are visibly marked as samples.
  const promises = await page.locator('#compare-table tbody tr:not([data-sample]), #inclusions, .steps, #enroll-dialog').allTextContents();
  assert.ok(!/MJ AI|Growth Quest|Success Partner/i.test(promises.join(' ')), 'an entitlement is promised before it is confirmed');
  // Every comparison row is drawn as a full row, with its cells centred on the same line
  // (a shared class name once squashed the live-event row to a 3px line).
  const rows = await page.locator('#compare-table tbody tr').evaluateAll(trs => trs.map(tr => {
    const mids = [...tr.children].map(c => { const b = c.getBoundingClientRect(); return b.top + b.height / 2; });
    return {h: tr.getBoundingClientRect().height, display: getComputedStyle(tr).display, off: Math.max(...mids) - Math.min(...mids)};
  }));
  const bad = rows.filter(r => r.display !== 'none' && (r.h < 40 || r.off > 1));
  assert.equal(bad.length, 0, JSON.stringify(bad));
  const unmarked = await page.locator('[data-sample]').evaluateAll(els => els.filter(el => !el.querySelector('.sample-tag')).length);
  assert.equal(unmarked, 0, 'a sample block has no visible Sample tag');

  // One price to buy: $199. Success Blueprint's $99 appears only in the comparison table, and
  // Ultimate Mastery Plus ($399) only in the table and its teaser, neither with a checkout button. No Platinum.
  const prices = text => [...new Set(text.match(/\$[\d,]+/g) ?? [])].sort();
  const outside = await page.evaluate(() => {
    const asides = [...document.querySelectorAll('.compare-table, .plus-teaser')];
    asides.forEach(el => { el.dataset.prev = el.style.display; el.style.display = 'none'; });
    const text = document.body.innerText;
    asides.forEach(el => { el.style.display = el.dataset.prev; });
    return text;
  });
  assert.deepEqual(prices(outside), ['$199']);
  assert.doesNotMatch(outside, /\$399|\$99\b/);
  assert.deepEqual(prices(await page.locator('.compare-table thead').innerText()), ['$199', '$399', '$99']);
  assert.equal(await page.locator('.compare-table [data-join]').count(), 0);
  assert.deepEqual(prices(await page.locator('.plus-teaser').innerText()), ['$399']);
  assert.equal(await page.locator('.plus-teaser [data-join]').count(), 0);
  assert.doesNotMatch(await page.locator('body').innerText(), /Platinum|\$1,499/);

  await page.locator('#pricing').getByRole('button', {name: 'Join Ultimate Mastery', exact: true}).click();
  assert.equal(await page.locator('.order-summary strong').innerText(), '$199');
  await page.getByRole('textbox', {name: 'Full name', exact: true}).fill('Preview Guest');
  await page.getByRole('textbox', {name: 'Email address', exact: true}).fill('invalid-email');
  await page.getByRole('button', {name: 'Review membership', exact: true}).click();
  assert.equal(await page.getByRole('button', {name: 'Finish preview', exact: true}).isVisible(), false);
  await page.getByRole('textbox', {name: 'Email address', exact: true}).fill('preview@example.com');
  await page.getByRole('button', {name: 'Review membership', exact: true}).click();
  assert.match(await page.locator('#review').innerText(), /All 7 online courses/);
  await page.getByRole('button', {name: 'Edit your details', exact: true}).click();
  assert.equal(await page.getByRole('textbox', {name: 'Full name', exact: true}).isVisible(), true);
  await page.getByRole('button', {name: 'Review membership', exact: true}).click();
  await page.getByRole('button', {name: 'Finish preview', exact: true}).click();
  assert.match(await page.locator('#complete').innerText(), /No payment was collected and no account was created/);
  await page.getByRole('button', {name: 'Back to the page', exact: true}).click();
  await page.locator('#enroll-dialog').waitFor({state: 'hidden'});

  // Course detail: opens from a tile, steps through all seven (wrapping), closes back to the tile it shows.
  const dialog = page.locator('#course-dialog');
  await page.locator('#collection .unlock').nth(2).click();
  await dialog.waitFor({state: 'visible'});
  assert.equal(await dialog.getByRole('heading', {level: 2}).innerText(), 'Self Mastery');
  assert.equal(await dialog.locator('.cd-count').innerText(), '3 of 7');
  // The copy changes after a short exit animation, so wait for it rather than reading at once.
  const showing = text => page.waitForFunction(t => document.querySelector('#course-dialog .cd-count')?.textContent === t, text);
  await dialog.getByRole('button', {name: 'Next course', exact: true}).click();
  await showing('4 of 7');
  assert.equal(await dialog.getByRole('heading', {level: 2}).innerText(), 'Sales Mastery');
  for (let i = 0; i < 4; i++) await dialog.getByRole('button', {name: 'Previous course', exact: true}).click();
  await showing('7 of 7');
  await page.keyboard.press('Escape');
  await dialog.waitFor({state: 'hidden'});
  assert.equal(await page.evaluate(() => document.activeElement?.dataset.course), '6');

  // Escape hands focus back to the tile; clicking that tile again (and Enter on it) must still open and fully close.
  for (const open of [() => page.locator('#collection .unlock').nth(6).click(), () => page.keyboard.press('Enter')]) {
    await open();
    await dialog.waitFor({state: 'visible'});
    await page.waitForTimeout(1200); // let the copy finish arriving, so no child animation is still running
    await page.keyboard.press('Escape');
    await dialog.waitFor({state: 'hidden', timeout: 3000});
  }
  await howItWorks(page);
  return {passed: true, checks: ['how it works: pillars, 7S tabs, quest stages, history, check-in, section menu, chat', 'one price to buy ($199); $99 only in the table, $399 only in the table and Plus teaser', 'invalid email blocked', 'review and edit', 'explicit demo completion', 'dialog closes', 'course detail steps and returns focus', 'keyboard then pointer opens both close']};
}

// Opens a screen from the phone's own tab bar; the matching story becomes the active one.
async function openScreen(page, name, step) {
  await page.locator('#app-phone .phone-tabs button', {hasText: name}).click();
  await page.waitForFunction(([n, s]) => {
    const screen = document.querySelector('#app-phone .screen.is-active');
    return screen?.querySelector('.app-bar strong')?.textContent.includes(n) && (!s || document.querySelector(`#${s}`).classList.contains('is-active'));
  }, [name === 'Quests' ? 'Growth Quest' : name === 'Learn' ? 'The 7S' : name, step]);
}

async function howItWorks(page) {
  const wide = page.viewportSize().width > 900;
  await page.locator('#tour').scrollIntoViewIfNeeded();
  await openScreen(page, 'Growth', 'pillars');
  // Growth: tapping a pillar shows its goal and lights up its point on the chart, with last month behind it.
  await page.locator('#growth-app .pillar-card[data-pillar="health"]').click();
  assert.equal(await page.locator('#pillar-detail .pd-goal').innerText(), 'Walk three times a week');
  assert.equal(await page.locator('#growth-app [aria-pressed="true"]').getAttribute('data-pillar'), 'health');
  assert.equal(await page.locator('#growth-chart .sc-label.focus .sc-name').textContent(), 'Health');
  assert.ok((await page.locator('#growth-chart .sc-ghost').getAttribute('points')).length > 10, 'last month is drawn');

  // The tab bar works: every tab shows its screen, and the three stories follow it.
  await openScreen(page, 'Learn');
  assert.equal(await page.locator('#learn-chart .sc-grade').count(), 7);
  await openScreen(page, 'You');
  await openScreen(page, 'Quests', 'quests');
  await page.locator('#quest-app .lifecycle button', {hasText: 'Review'}).click();
  assert.match(await page.locator('#stage-note').innerText(), /^Reflect/);
  assert.equal(await page.locator('#quest-app .lifecycle .done').count(), 3);
  if (!wide) {
    // Phones: the tabs above the phone switch the story and the screen together.
    await page.getByRole('tab', {name: 'MJ AI'}).click();
    assert.ok(await page.locator('#coaching').isVisible() && await page.locator('#quests').isHidden());
    await page.getByRole('tab', {name: 'Growth Quests'}).click();
  }

  await page.getByRole('tab', {name: /Story/}).click();
  assert.equal(await page.locator('#seven-panel .sp-name').innerText(), 'Inside Story');
  await page.keyboard.press('ArrowRight');
  assert.equal(await page.locator('#seven-panel .sp-name').innerText(), 'Inside Strategy');
  assert.equal(await page.evaluate(() => document.activeElement.querySelector('b')?.textContent), 'Strategy');

  await page.locator('#history-app .history-switch button', {hasText: 'Health'}).click();
  assert.deepEqual(await page.locator('#history b').allInnerTexts(), ['5', '4', '4', '4']);
  assert.equal(await page.locator('#history-name').innerText(), 'Health');

  // The section menu shows only inside "How it works" and marks where you are.
  await page.locator('#quests').evaluate(el => el.scrollIntoView({block: 'center', behavior: 'instant'}));
  await page.waitForFunction(() => document.querySelector('#chapters a[aria-current]')?.getAttribute('href') === '#quests');
  assert.ok(await page.locator('#chapters').evaluate(el => el.classList.contains('show')));
  if (wide) {
    // Wide screens: scrolling the stories changes the phone's screen.
    await page.waitForTimeout(1300);
    await page.locator('#coaching').evaluate(el => el.scrollIntoView({block: 'center', behavior: 'instant'}));
    await page.waitForFunction(() => document.querySelector('#chat').classList.contains('is-active'));
  }
  await page.evaluate(() => scrollTo({top: 0, behavior: 'instant'}));
  await page.waitForFunction(() => !document.querySelector('#chapters').classList.contains('show'));

  // The sample conversation plays through when MJ AI is opened.
  await page.locator('#tour').scrollIntoViewIfNeeded();
  await openScreen(page, 'MJ AI', 'coaching');
  await page.waitForFunction(() => !document.querySelector('#chat .pending'), null, {timeout: 8000});

  // The phone is drawn at iPhone proportions (390 x 844) and no screen is cut off.
  const frame = await page.locator('.device').evaluateAll(ds => ds.map(d => {
    const r = d.getBoundingClientRect();
    return {ratio: r.height / r.width, clipped: [...d.querySelectorAll('.screen')].filter(s => s.scrollHeight > s.clientHeight + 1).map(s => s.id)};
  }));
  assert.ok(frame.length === 1 && Math.abs(frame[0].ratio - 844 / 390) < .02 && !frame[0].clipped.length, JSON.stringify(frame));
  // Narrowing the window from a scaled-down phone gives the same phone as loading at that width:
  // a 721px column has room for the full 360px phone (it once kept shrinking it instead).
  const size = page.viewportSize();
  await page.setViewportSize({width: 1024, height: 700});
  await page.setViewportSize({width: 800, height: 900});
  await page.waitForFunction(() => Math.round(document.querySelector('.device').getBoundingClientRect().width) === 360);
  await page.setViewportSize(size);

  // Check in: without a chosen priority, the lowest rating is suggested; nothing leaves the page.
  await page.locator('#checkin').scrollIntoViewIfNeeded();
  // Arrow keys move one whole point; the stat chart grades follow the ratings.
  // Every slider is announced by its name, not by the number beside it.
  assert.equal(await page.getByRole('slider', {name: 'Career & Business', includeHidden: true}).count(), 1);
  assert.equal(await page.getByRole('slider', {name: 'Self-Mastery', includeHidden: true}).count(), 1);
  await page.locator('#ci-wealth').fill('5');
  await page.locator('#ci-wealth').press('ArrowRight');
  await page.locator('#ci-wealth').press('ArrowRight');
  assert.equal(await page.locator('#ci-wealth').inputValue(), '7');
  await page.waitForFunction(() => document.querySelector('#stat-live .sc-grade')?.textContent === 'B');
  for (const [id, v] of [['wealth', '6'], ['career', '7'], ['health', '3'], ['fulfillment', '6']]) await page.locator(`#ci-${id}`).fill(v);
  assert.equal(await page.locator('output[for="ci-health"]').innerText(), '3');
  await page.getByRole('button', {name: 'See your starting point'}).click();
  assert.equal(await page.locator('#result-priority').innerText(), 'Health (your lowest today)');
  assert.match(await page.locator('#result-quest').innerText(), /Walk/);
  assert.ok(await page.locator('#checkin-form').isHidden());
  await page.getByRole('button', {name: 'Change my answers'}).click();
  await page.locator('#checkin .priority label', {hasText: 'Wealth'}).click();
  await page.getByRole('button', {name: 'See your starting point'}).click();
  assert.equal(await page.locator('#result-priority').innerText(), 'Wealth');
  assert.ok(await page.locator('#result-seven').isHidden(), 'no 7S result unless the 7S were rated');

  // The 7S mode: seven points, rated the same way, shown in the result as a sample.
  await page.getByRole('button', {name: 'Change my answers'}).click();
  await page.getByRole('tab', {name: /The 7S/}).click();
  assert.equal(await page.locator('#stat-live-7s .sc-grade').count(), 7);
  await page.locator('#ci7-systems').fill('5');
  await page.locator('#ci7-systems').press('ArrowLeft');
  await page.locator('#ci7-strategy').fill('9');
  await page.getByRole('button', {name: 'See your starting point'}).click();
  assert.equal(await page.locator('#result-seven-text').innerText(), 'Strongest: Strategy. To build next: Systems.');

  // Tied scores are named together, not settled by list order.
  await page.getByRole('button', {name: 'Change my answers'}).click();
  for (const id of ['state', 'story', 'strategy', 'structure', 'selfImage', 'selfMastery', 'systems']) await page.locator(`#ci7-${id}`).fill('6');
  await page.locator('#ci7-story').fill('9');
  await page.locator('#ci7-state').fill('9');
  await page.locator('#ci7-systems').fill('2');
  await page.getByRole('button', {name: 'See your starting point'}).click();
  assert.equal(await page.locator('#result-seven-text').innerText(), 'Strongest: State and Story. To build next: Systems.');

  // The stat card saves as a 1080 x 1920 image, made in the browser.
  const [download] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', {name: 'Save stat card'}).click()]);
  assert.equal(download.suggestedFilename(), 'my-stat-card.png');
}
