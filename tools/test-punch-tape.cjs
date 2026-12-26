'use strict';
const assert=require('node:assert/strict'),{chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright'),{pathToFileURL}=require('node:url'),path=require('node:path');
(async()=>{
const browser=await chromium.launch({headless:true});
try{
for(const width of [1280,390,320]){
 const page=await browser.newPage({viewport:{width,height:900},reducedMotion:width===320?'reduce':'no-preference'}),errors=[];
 page.on('pageerror',e=>errors.push(e.stack||e.message));
 await page.goto(pathToFileURL(path.join(__dirname,'../punch-tape/index.html')).href);
 const loom=page.locator('rf-punch-tape'),get=()=>loom.evaluate(e=>e.value);
 assert.deepEqual(await get(),['inspect','clean']);assert.equal(await loom.evaluate(e=>e.cursor),2);
 const read=()=>page.locator('form').evaluate(f=>JSON.parse(new FormData(f).get('steps')));
 assert.deepEqual(await read(),['inspect','clean']);
 await loom.evaluate(e=>{window.punchEvents=[];for(const type of ['input','change','cursor-change'])e.addEventListener(type,x=>window.punchEvents.push({type,detail:x.detail}))});
 await loom.getByRole('button',{name:'Move cursor left'}).click();assert.equal(await loom.evaluate(e=>e.cursor),1);assert.deepEqual(await get(),['inspect','clean']);
 assert.deepEqual(await page.evaluate(()=>punchEvents),[{type:'cursor-change',detail:{cursor:1}}]);
 await loom.getByRole('button',{name:'Label',exact:true}).press('Space');assert.deepEqual(await get(),['inspect','label','clean']);assert.equal(await loom.evaluate(e=>e.cursor),2);assert.deepEqual(await read(),['inspect','label','clean']);
 assert.deepEqual(await loom.locator('.cell').evaluateAll(cells=>cells.map(c=>[...c.querySelectorAll('i')].map((i,n)=>i.classList.contains('hole')?n:null).filter(i=>i!==null))),[[0,2],[0,3,4],[1,2,3],[]]);
 assert.equal(await loom.locator('.tape').evaluate(e=>e.style.getPropertyValue('--cursor')),'2');
 assert.deepEqual(await page.evaluate(()=>punchEvents.slice(1)),[{type:'input',detail:{value:['inspect','label','clean'],cursor:2}},{type:'change',detail:{value:['inspect','label','clean'],cursor:2}}]);
 await loom.getByRole('button',{name:'Remove previous'}).click();assert.deepEqual(await get(),['inspect','clean']);assert.equal(await loom.evaluate(e=>e.cursor),1);
 await loom.evaluate(e=>{const v=e.value;v.push('label');e.maxLength=2});assert.deepEqual(await get(),['inspect','clean']);assert.equal(await loom.getByRole('button',{name:'Inspect',exact:true}).isEnabled(),false);
 await loom.evaluate(e=>{e.maxLength=12;e.value=['invalid','label','inspect','label']});assert.deepEqual(await get(),['label','inspect','label']);
 await page.getByRole('button',{name:'Reset form'}).click();assert.deepEqual(await get(),['inspect','clean']);
 await loom.evaluate(e=>{const other=document.createElement('rf-punch-tape');other.value=['label'];document.querySelector('main').append(other)});
 assert.deepEqual(await page.locator('rf-punch-tape').nth(1).evaluate(e=>e.value),['label']);assert.deepEqual(await page.locator('rf-punch-tape').first().evaluate(e=>e.value),['inspect','clean']);
 await page.locator('rf-punch-tape').first().evaluate(e=>e.disabled=true);assert.deepEqual(await page.locator('form').evaluate(f=>[...new FormData(f)]),[]);
 assert.equal(await page.locator('rf-punch-tape').first().getByRole('button',{name:'Inspect',exact:true}).isEnabled(),false);
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);assert.deepEqual(errors,[]);
 console.log('PASS punched sequence, holes, interior insertion, transport, capacity, events, keyboard, form and independent instance at',width);
 await page.close();
}
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
