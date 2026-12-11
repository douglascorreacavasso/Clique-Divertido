"""Regressão suplementar no DOM real do Chromium. Sem navegação HTTP; armazenamento e tempo de cliques controlados."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json, os
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
shim='''<script>window.__store={};Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>window.__store[k]??null,setItem:(k,v)=>window.__store[k]=v}});window.__time=0;Object.defineProperty(performance,'now',{value:()=>window.__time});</script>'''
report={}; errors=[]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox'])
 q=b.new_page(viewport={'width':1280,'height':800});q.on('pageerror',lambda e:errors.append(str(e)))
 q.set_content(html.replace('<head>','<head>'+shim,1))
 q.locator('#settings').click();q.locator('[data-profile=still]').click();q.locator('#order').select_option('sequence');q.locator('#touchEffect').select_option('instant')
 for btn in q.locator('#groups button').all():
  if btn.get_attribute('aria-pressed')=='false': btn.click()
 q.locator('#done').click()
 result=q.evaluate('''()=>{const ids=CliqueCatalog.items.map(x=>x.id),seen=new Set(),f=document.querySelector('#figure'),play=document.querySelector('#play');let valid=0;for(let i=0;i<ids.length;i++){__time+=1100;play.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}));seen.add(f.dataset.item);if(f.querySelectorAll('svg,.emoji').length===1)valid++;}return {catalog:ids.length,unique:new Set(ids).size,seen:seen.size,valid,groups:Object.keys(CliqueCatalog.groups).length}}''')
 assert result=={'catalog':145,'unique':145,'seen':145,'valid':145,'groups':12},result;report['catalogo']=result
 report['rajada']=q.evaluate('''()=>{const el=document.querySelector('#play'),f=document.querySelector('#figure');__time+=1100;let ob=new MutationObserver(()=>{});ob.observe(f,{childList:true});for(let i=0;i<10000;i++)el.dispatchEvent(new MouseEvent('click',{bubbles:true,clientX:20,clientY:20,detail:1}));const n=ob.takeRecords().length;ob.disconnect();return {eventos:10000,trocas:n}}''');assert report['rajada']['trocas']==1,report
 q.close();report['telas']=[]
 for w,h in [(360,640),(390,844),(844,390),(768,1024),(1024,768),(1280,800)]:
  q=b.new_page(viewport={'width':w,'height':h},has_touch=True);q.on('pageerror',lambda e:errors.append(str(e)));q.set_content(html.replace('<head>','<head>'+shim,1));q.locator('#settings').click();q.locator('[data-profile=classic]').click();q.locator('#touchEffect').select_option('instant');q.locator('#sound3').uncheck();q.locator('#avoid3').uncheck();q.locator('#done').click()
  q.evaluate('document.querySelector("#figure").style.transition="none"')
  for x,y in [(0,0),(1,1),(0,1),(1,0)]:
   q.evaluate('''([x,y])=>{__time+=1100;const el=document.querySelector('#play'),r=el.getBoundingClientRect();el.dispatchEvent(new MouseEvent('click',{bubbles:true,detail:1,clientX:r.left+x*r.width,clientY:r.top+y*r.height}));}''',[x,y]);a=q.locator('#play').bounding_box();f=q.locator('#figure').bounding_box();assert f['x']>=a['x']-2 and f['y']>=a['y']-2 and f['x']+f['width']<=a['x']+a['width']+2 and f['y']+f['height']<=a['y']+a['height']+2,(w,h,a,f)
  assert q.evaluate('document.documentElement.scrollWidth<=innerWidth');report['telas'].append([w,h]);q.close()
 b.close()
assert not errors,errors
report['erros_js']=errors;report['resultado']='PASS';print(json.dumps(report,ensure_ascii=False,indent=2));(root/'documentos/testes-bateria-local.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
