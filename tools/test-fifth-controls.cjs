'use strict';
const assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url'),{chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const entry=pathToFileURL(path.resolve(__dirname,'../index.html')).href;
(async()=>{const browser=await chromium.launch({headless:true});try{
 for(const width of [1280,390,320]){
  const page=await browser.newPage({viewport:{width,height:900},reducedMotion:width===320?'reduce':'no-preference'}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  try{
   await page.goto(entry);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
   await page.evaluate(()=>{window.events5=[];const flag=document.querySelector('rf-fault-flag'),tray=document.querySelector('rf-optical-tray'),cradle=document.querySelector('rf-precision-cradle');flag.addEventListener('dismiss',e=>window.events5.push({tag:'flag',type:e.type,detail:e.detail}));for(const type of ['input','change']){tray.addEventListener(type,e=>window.events5.push({tag:'tray',type,detail:{name:e.detail.name,size:e.detail.size,source:e.detail.source,same:e.detail.file===tray.file}}));cradle.addEventListener(type,e=>window.events5.push({tag:'cradle',type,detail:e.detail}))}});
   const flag=page.locator('rf-fault-flag'),dismiss=flag.getByRole('button',{name:'Dismiss notice'});
   assert.equal(await flag.evaluate(e=>e.open),true);assert.equal(await flag.evaluate(e=>e.severity),'warning');
   await dismiss.press('Space');assert.equal(await flag.evaluate(e=>e.open),false);assert.equal(await dismiss.isVisible(),false);
   assert.equal(await flag.evaluate(e=>e.shadowRoot.activeElement?.className),'state');
   assert.deepEqual(await page.evaluate(()=>window.events5.filter(e=>e.tag==='flag').map(e=>e.detail)),[{open:false,severity:'warning',message:'Sample inspection needs review.'}]);
   await page.getByRole('button',{name:'Raise error'}).click();assert.equal(await flag.evaluate(e=>e.severity),'error');assert.equal(await flag.locator('.assertive').textContent(),'ERROR: Local sample: error');
   await flag.evaluate(e=>e.message='<img src=x>');assert.equal(await flag.locator('.message').textContent(),'<img src=x>');assert.equal(await flag.locator('.message img').count(),0);
   await flag.evaluate(e=>e.disabled=true);assert.equal(await dismiss.isDisabled(),true);assert.equal(await flag.evaluate(e=>e.open),true);
   await flag.evaluate(e=>{e.disabled=false;e.open=false});assert.equal(await page.evaluate(()=>window.events5.filter(e=>e.tag==='flag').length),1);
   await flag.evaluate(e=>e.reset());assert.equal(await flag.evaluate(e=>e.severity),'warning');assert.equal(await flag.evaluate(e=>e.open),true);

   const tray=page.locator('rf-optical-tray'),picker=tray.locator('input[type=file]');
   assert.equal(await tray.evaluate(e=>e.file),null);await tray.evaluate(e=>{e.accept='.txt,text/plain';e.maxBytes=20});
   await picker.setInputFiles({name:'local-sample.txt',mimeType:'text/plain',buffer:Buffer.from('abc')});
   assert.deepEqual(await tray.evaluate(e=>({name:e.file.name,size:e.file.size,type:e.file.type})),{name:'local-sample.txt',size:3,type:'text/plain'});
   assert.equal(await tray.locator('.drop').evaluate(e=>e.classList.contains('selected')),true);
   const drop=(files)=>tray.evaluate((e,specs)=>{const dt=new DataTransfer();for(const spec of specs)dt.items.add(new File([spec.content],spec.name,{type:spec.type}));e.shadowRoot.querySelector('.drop').dispatchEvent(new DragEvent('drop',{dataTransfer:dt,bubbles:true,cancelable:true}))},files);
   await drop([{name:'<img src=x>.txt',content:'abcd',type:'text/plain'}]);assert.equal(await tray.evaluate(e=>e.file.name),'<img src=x>.txt');
   assert.equal(await tray.locator('.meta img').count(),0);assert.ok((await tray.locator('.meta').textContent()).includes('<img src=x>.txt'));
   await drop([{name:'a.txt',content:'a',type:'text/plain'},{name:'b.txt',content:'b',type:'text/plain'}]);assert.equal(await tray.evaluate(e=>e.file.name),'<img src=x>.txt');assert.ok((await tray.locator('.status strong').textContent()).includes('exactly one'));
   await drop([{name:'large.txt',content:'a'.repeat(21),type:'text/plain'}]);assert.equal(await tray.evaluate(e=>e.file.name),'<img src=x>.txt');assert.ok((await tray.locator('.status strong').textContent()).includes('byte limit'));
   await drop([{name:'bad.bin',content:'x',type:'application/octet-stream'}]);assert.equal(await tray.evaluate(e=>e.file.name),'<img src=x>.txt');
   await tray.evaluate(e=>e.disabled=true);assert.equal(await picker.isDisabled(),true);assert.equal(await tray.getByRole('button',{name:'Remove file'}).isDisabled(),true);
   await drop([{name:'disabled.txt',content:'x',type:'text/plain'}]);assert.equal(await tray.evaluate(e=>e.file.name),'<img src=x>.txt');
   await tray.evaluate(e=>e.disabled=false);await tray.getByRole('button',{name:'Remove file'}).click();assert.equal(await tray.evaluate(e=>e.file),null);
   const trayEvents=await page.evaluate(()=>window.events5.filter(e=>e.tag==='tray'));
   assert.deepEqual(trayEvents.map(e=>[e.type,e.detail.source,e.detail.name,e.detail.same]),[['input','picker','local-sample.txt',true],['change','picker','local-sample.txt',true],['input','drop','<img src=x>.txt',true],['change','drop','<img src=x>.txt',true],['input','remove','',true],['change','remove','',true]]);
   assert.equal(await tray.evaluate(e=>e.shadowRoot.activeElement?.type),'file');await tray.evaluate(e=>{e.file=new File(['x'],'program.txt',{type:'text/plain'});e.maxBytes=0});assert.equal(await tray.evaluate(e=>e.file),null);await tray.evaluate(e=>{e.maxBytes=20;e.reset()});

   const cradle=page.locator('rf-precision-cradle'),ring=cradle.locator('.part[data-id=ring]'),ringDest=cradle.locator('.cradle[data-id=ring]'),hex=cradle.locator('.part[data-id=hex]'),hexDest=cradle.locator('.cradle[data-id=hex]'),pin=cradle.locator('.part[data-id=pin]'),pinDest=cradle.locator('.cradle[data-id=pin]');
   assert.deepEqual(await cradle.evaluate(e=>e.value),[]);await ring.press('Space');assert.equal(await cradle.evaluate(e=>e.selected),'ring');
   await hexDest.press('Enter');assert.deepEqual(await cradle.evaluate(e=>e.value),[]);assert.equal(await cradle.evaluate(e=>e.selected),'ring');assert.ok((await cradle.locator('output').textContent()).includes('Profile mismatch'));
   await ringDest.press('Enter');assert.deepEqual(await cradle.evaluate(e=>e.value),['ring']);assert.equal(await ring.isDisabled(),true);
   await ringDest.press('Space');assert.deepEqual(await cradle.evaluate(e=>e.value),[]);assert.equal(await ring.isEnabled(),true);
   await hex.click();assert.equal(await cradle.evaluate(e=>e.selected),'hex');await hexDest.click();assert.deepEqual(await cradle.evaluate(e=>e.value),['hex']);
   await pin.scrollIntoViewIfNeeded();const a=await pin.boundingBox(),b=await pinDest.boundingBox();assert.ok(a&&b);
   await page.mouse.move(a.x+a.width/2,a.y+a.height/2);await page.mouse.down();await page.mouse.move(b.x+b.width/2,b.y+b.height/2,{steps:8});await page.mouse.up();
   assert.deepEqual(await cradle.evaluate(e=>e.value),['hex','pin']);
   await ring.press('Space');await ring.press('Escape');assert.equal(await cradle.evaluate(e=>e.selected),null);
   await ring.press('Space');await cradle.evaluate(e=>e.disabled=true);assert.equal(await cradle.evaluate(e=>e.selected),null);assert.equal(await ring.isDisabled(),true);await cradle.evaluate(e=>e.disabled=false);
   assert.deepEqual(await page.evaluate(()=>window.events5.filter(e=>e.tag==='cradle').map(e=>[e.type,e.detail.id,e.detail.action])),[['input','ring','seat'],['change','ring','seat'],['input','ring','return'],['change','ring','return'],['input','hex','seat'],['change','hex','seat'],['input','pin','seat'],['change','pin','seat']]);
   await cradle.evaluate(e=>e.value=['pin','pin','bad','ring']);assert.deepEqual(await cradle.evaluate(e=>e.value),['ring','pin']);
   await page.getByRole('button',{name:'Reset all controls'}).click();assert.deepEqual(await cradle.evaluate(e=>e.value),[]);assert.equal(await tray.evaluate(e=>e.file),null);assert.equal(await flag.evaluate(e=>e.open),true);assert.deepEqual(errors,[]);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
   console.log('PASS fault, local file, cradle: real notice, File identity, rejection, keyboard and pointer',width);
  }finally{await page.close()}
 }
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
