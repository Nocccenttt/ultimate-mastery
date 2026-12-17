import assert from 'node:assert/strict';

// Pass a Playwright `page` already open on the served dist/ folder. No browser is launched here.
export async function membershipSmoke(page) {
  assert.equal(await page.getByRole('heading', {name: 'Go beyond the blueprint. Master every part of you.', exact: true}).count(), 1);

  // One price only: $199, and no other tier anywhere on the page.
  const text = await page.locator('body').innerText();
  assert.deepEqual([...new Set(text.match(/\$[\d,]+/g))], ['$199']);
  assert.doesNotMatch(text, /Platinum|Plus|\$399|\$1,499|\$99\b/);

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
  return {passed: true, checks: ['single $199 price, no other tiers', 'invalid email blocked', 'review and edit', 'explicit demo completion', 'dialog closes']};
}
