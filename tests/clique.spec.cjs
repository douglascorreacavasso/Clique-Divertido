const {test,expect}=require('@playwright/test');
test('carinho, troca, opções, PIN e offline',async({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://localhost:8080');
 const play=page.locator('#play'), fig=page.locator('#figure');
 await expect(fig).toHaveAttribute('data-item',/.+/);
 const initial=await fig.getAttribute('data-item');
 async function hit(){const b=await fig.boundingBox();await page.mouse.click(b.x+b.width/2,b.y+b.height/2);}
 await hit();await expect(fig).toHaveClass(/care/);await expect(fig).toHaveAttribute('data-item',initial);await expect(fig).not.toHaveAttribute('data-item',initial,{timeout:3000});
 await page.locator('#settings').click();await page.locator('#touchEffect').selectOption('keep');await page.locator('#done').click();await page.waitForTimeout(1050);
 const held=await fig.getAttribute('data-item');await hit();await expect(fig).toHaveClass(/care/);await page.waitForTimeout(500);await expect(fig).toHaveAttribute('data-item',held);
 await page.locator('#settings').click();await page.locator('[data-profile=still]').click();await page.locator('#done').click();await page.waitForTimeout(1050);await hit();await expect(fig).toHaveClass(/care/);expect(await fig.evaluate(e=>e.firstElementChild.getAnimations().length)).toBe(0);
 await page.waitForTimeout(500);await page.locator('#full').click();await page.locator('#pinInput').fill('2486');await page.locator('#pinConfirm').fill('2486');await page.locator('#pinSubmit').click();await expect(page.locator('body')).toHaveClass(/immersive/);
 await page.keyboard.press('Control+Shift+L');await page.locator('#pinInput').fill('1234');await page.locator('#pinSubmit').click();await expect(page.locator('#pinStatus')).toHaveText('PIN incorreto.');await page.locator('#pinInput').fill('2486');await page.locator('#pinSubmit').click();await expect(page.locator('body')).not.toHaveClass(/immersive/);
 await page.evaluate(()=>navigator.serviceWorker.ready);await page.reload();await page.context().setOffline(true);await page.reload();await expect(fig).toHaveAttribute('data-item',/.+/);await page.context().setOffline(false);
 expect(errors).toEqual([]);
});
test('mobile viewport and reduced motion',async({browser})=>{
 const c=await browser.newContext({viewport:{width:360,height:640},hasTouch:true,isMobile:true,reducedMotion:'reduce'});const p=await c.newPage();await p.goto('http://localhost:8080');const f=p.locator('#figure');const b=await f.boundingBox();await p.touchscreen.tap(b.x+b.width/2,b.y+b.height/2);await expect(f).toHaveClass(/care/);expect(await f.evaluate(e=>e.firstElementChild.getAnimations().length)).toBe(0);await c.close();
});
