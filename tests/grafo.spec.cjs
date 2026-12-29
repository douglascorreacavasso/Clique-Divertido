const {test,expect}=require('@playwright/test');
test('grafo de aprendizado: registra, reabre, sugere e exporta para o MNEMOS',async({page})=>{
 await page.goto('http://localhost:8080');
 const fig=page.locator('#figure'),play=page.locator('#play');
 await expect(fig).toHaveAttribute('data-item',/.+/);
 await page.locator('#settings').click();await page.locator('[data-profile=still]').click();await page.locator('#done').click();await page.waitForTimeout(1050);
 const f=await fig.boundingBox(),p=await play.boundingBox();
 await page.mouse.click(f.x+f.width/2,f.y+f.height/2);await page.waitForTimeout(1500);
 await page.mouse.click(p.x+8,p.y+8);
 await page.reload();
 const r=await page.evaluate(()=>({s:CliqueGrafo.sugerir(),e:CliqueGrafo.exportarMnemos()}));
 expect(r.s).toEqual(['geo']);
 expect(r.e.map(x=>x.y)).toEqual([true,false]);
 for(const k of ['project','task','schema_id','x','y','event_id','source'])expect(r.e[0]).toHaveProperty(k);
 await page.locator('#settings').click();await expect(page.locator('#preferidos')).toContainText('Formas geométricas');
});
