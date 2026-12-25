'use strict';
const assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url'),{chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const url=n=>pathToFileURL(path.resolve(__dirname,'..',n,'examples/consumer.html')).href;
(async()=>{const browser=await chromium.launch({headless:true});try{for(const width of [1280,320]){
 const page=await browser.newPage({viewport:{width,height:900},reducedMotion:width===320?'reduce':'no-preference'}),errors=[];page.on('pageerror',e=>errors.push(e.message));
 try{
  await page.goto(url('fault-flag'));const a=page.locator('#a'),b=page.locator('#b');await a.getByRole('button',{name:'Dismiss notice'}).click();assert.equal(await a.evaluate(e=>e.open),false);assert.equal(await b.evaluate(e=>e.open),true);assert.ok((await page.locator('#result').textContent()).includes('condition still sample pending'));
  await page.getByRole('button',{name:'Raise first notice again'}).click();assert.equal(await a.evaluate(e=>e.open),true);await page.getByRole('button',{name:'Toggle second disabled'}).click();assert.equal(await b.getByRole('button',{name:'Dismiss notice'}).isDisabled(),true);assert.equal(await a.getByRole('button',{name:'Dismiss notice'}).isEnabled(),true);
  await page.goto(url('optical-tray'));const tray=page.locator('rf-optical-tray');await page.getByRole('button',{name:'Assign sample File'}).click();assert.equal(await tray.evaluate(e=>e.file.name),'fixture.txt');assert.equal(await page.locator('#result').textContent(),'fixture.txt / 3 bytes');
  await page.getByRole('button',{name:'Assign incompatible sample'}).click();assert.equal(await tray.evaluate(e=>e.file.name),'fixture.txt');await page.getByRole('button',{name:'Clear selection'}).click();assert.equal(await tray.evaluate(e=>e.file),null);assert.equal(await page.locator('#result').textContent(),'No file');
  await page.goto(url('precision-cradle'));const first=page.locator('#first'),second=page.locator('#second');assert.deepEqual(await first.evaluate(e=>e.value),['ring']);assert.deepEqual(await second.evaluate(e=>e.value),[]);await page.getByRole('button',{name:'Assign second pin'}).click();assert.deepEqual(await first.evaluate(e=>e.value),['ring']);assert.deepEqual(await second.evaluate(e=>e.value),['pin']);
  await first.locator('.cradle[data-id=ring]').click();assert.deepEqual(await second.evaluate(e=>e.value),['pin']);assert.deepEqual(await first.evaluate(e=>e.value),[]);await page.getByRole('button',{name:'Reset both drawers'}).click();assert.deepEqual(await first.evaluate(e=>e.value),['ring']);assert.deepEqual(await second.evaluate(e=>e.value),[]);
  assert.deepEqual(errors,[]);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  console.log('PASS fifth standalone consumer examples',width);
 }finally{await page.close()}
}}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
