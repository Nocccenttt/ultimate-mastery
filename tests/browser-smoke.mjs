import assert from 'node:assert/strict';

// Pass a Playwright `page` already open on the served dist/ folder. No browser is launched here.
export async function membershipSmoke(page) {
  assert.equal(await page.getByRole('heading', {name: 'Master yourself. Expand everything.', level: 1, exact: true}).count(), 1);

  // The playbook's five website sections are on the page.
  for (const name of ['Grow in what matters most.', 'Master the foundations. Expand your possibilities.',
    'Your journey is personal. Your coaching should be, too.', 'Turn what you learn into how you live.',
    'See your progress. Shape what’s next.']) {
    assert.equal(await page.getByRole('heading', {name, exact: true}).count(), 1, name);
  }
  // Playbook guardrails: every app preview is labelled as sample data, and no tier is promised
  // MJ AI, Growth Quests or a Success Partner until the entitlements per tier are confirmed.
  const previews = await page.locator('.app-figure').evaluateAll(figs => figs.map(f => f.querySelector('figcaption')?.textContent ?? ''));
  assert.ok(previews.length >= 6 && previews.every(c => /sample/i.test(c)), `unlabelled preview: ${previews}`);
  const promises = await page.locator('#compare-table, #inclusions, .steps, #enroll-dialog').allTextContents();
  assert.ok(!/MJ AI|Growth Quest|Success Partner/i.test(promises.join(' ')), 'an entitlement is promised before it is confirmed');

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
  return {passed: true, checks: ['one price to buy ($199); $99 only in the table, $399 only in the table and Plus teaser', 'invalid email blocked', 'review and edit', 'explicit demo completion', 'dialog closes', 'course detail steps and returns focus', 'keyboard then pointer opens both close']};
}
