import assert from 'node:assert/strict';

// Run with the authorized CUA tab's Playwright surface. No browser is launched here.
export async function membershipSmoke(page) {
  assert.equal(await page.getByRole('heading', {name:'Master yourself. Expand everything.',exact:true}).count(),1);
  await page.getByRole('button',{name:'Choose Platinum',exact:true}).click();
  assert.equal(await page.locator('#selected-plan').innerText(),'Platinum Member');
  assert.equal(await page.locator('#selected-price').innerText(),'$1,499');
  await page.getByRole('textbox',{name:'Full name',exact:true}).fill('Preview Guest');
  await page.getByRole('textbox',{name:'Email address',exact:true}).fill('invalid-email');
  await page.getByRole('button',{name:'Review membership',exact:true}).click();
  assert.equal(await page.getByRole('textbox',{name:'Email address',exact:true}).isVisible(),true);
  assert.equal(await page.getByRole('button',{name:'Finish preview',exact:true}).isVisible(),false);
  await page.getByRole('textbox',{name:'Email address',exact:true}).fill('preview@example.com');
  await page.getByRole('button',{name:'Review membership',exact:true}).click();
  assert.match(await page.locator('#review').innerText(),/VIP access to all events/);
  await page.getByRole('button',{name:'Edit your details',exact:true}).click();
  assert.equal(await page.getByRole('textbox',{name:'Full name',exact:true}).isVisible(),true);
  await page.getByRole('button',{name:'Review membership',exact:true}).click();
  await page.getByRole('button',{name:'Finish preview',exact:true}).click();
  assert.match(await page.locator('#complete').innerText(),/No payment was collected and no account was created/);
  await page.getByRole('button',{name:'Back to memberships',exact:true}).click();
  assert.equal(await page.getByRole('dialog').isVisible(),false);
  await page.getByRole('button',{name:'Choose Ultimate Mastery',exact:true}).click();
  assert.equal(await page.locator('#selected-price').innerText(),'$199');
  await page.getByRole('button',{name:'Close membership preview',exact:true}).click();
  return {passed:true,checks:['Platinum price and access','invalid email blocked','review and edit','explicit demo completion','reopen with correct plan']};
}
