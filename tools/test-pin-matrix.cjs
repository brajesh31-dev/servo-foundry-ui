'use strict';
const assert=require('node:assert/strict'),{chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright'),{pathToFileURL}=require('node:url'),path=require('node:path');
(async()=>{const browser=await chromium.launch({headless:true});try{
for(const width of [1280,390,320]){
 const page=await browser.newPage({viewport:{width,height:900},reducedMotion:width===320?'reduce':'no-preference'}),errors=[];page.on('pageerror',e=>errors.push(e.stack||e.message));
 try{
 await page.goto(pathToFileURL(path.join(__dirname,'../pin-matrix/index.html')).href);const mask=page.locator('rf-pin-matrix'),value=()=>mask.evaluate(e=>e.value),count=()=>mask.evaluate(e=>e.selectedCount),cell=(x,y)=>mask.getByRole('gridcell',{name:'Row '+y+', column '+x,exact:true});
 assert.equal(await mask.getByRole('gridcell').count(),30);assert.equal(await count(),0);
 await mask.evaluate(e=>{window.pinEvents=[];for(const type of ['input','change'])e.addEventListener(type,x=>pinEvents.push({type,detail:x.detail}))});
 const a=await cell(1,1).boundingBox(),b=await cell(3,1).boundingBox();
 await page.mouse.move(a.x+a.width/2,a.y+a.height/2);await page.mouse.down();await page.mouse.move(b.x+b.width/2,b.y+b.height/2,{steps:12});await page.mouse.move(a.x+a.width/2,a.y+a.height/2,{steps:12});await page.mouse.up();
 assert.deepEqual((await value())[0],[true,true,true,false,false,false]);assert.equal(await count(),3);assert.equal((await page.evaluate(()=>pinEvents.filter(e=>e.type==='change'))).length,1);
 assert.equal(await cell(1,1).getAttribute('aria-selected'),'true');
 await cell(1,1).press('ArrowDown');assert.equal(await cell(1,2).evaluate(e=>e===e.getRootNode().activeElement),true);await cell(1,2).press('Space');assert.equal(await count(),4);
 await mask.getByRole('button',{name:'Invert mask'}).click();assert.equal(await count(),26);await mask.getByRole('button',{name:'Clear all'}).click();assert.equal(await count(),0);
 await mask.evaluate(e=>{e.rows=2;e.cols=3;e.value=[[true,1,false],[false,true]];let x=e.value;x[0][0]=false});assert.deepEqual(await value(),[[true,false,false],[false,true,false]]);assert.equal(await mask.getByRole('gridcell').count(),6);
 assert.deepEqual(await page.locator('form').evaluate(f=>JSON.parse(new FormData(f).get('mask'))),[[true,false,false],[false,true,false]]);
 await page.getByRole('button',{name:'Reset form'}).click();assert.equal(await count(),0);await mask.evaluate(e=>{const other=document.createElement('rf-pin-matrix');other.rows=2;other.cols=2;other.value=[[true,true],[false,true]];document.querySelector('main').append(other)});
 assert.equal(await page.locator('rf-pin-matrix').nth(1).evaluate(e=>e.selectedCount),3);assert.equal(await page.locator('rf-pin-matrix').first().evaluate(e=>e.selectedCount),0);
 await page.locator('rf-pin-matrix').first().evaluate(e=>e.disabled=true);assert.deepEqual(await page.locator('form').evaluate(f=>[...new FormData(f)]),[]);assert.equal(await page.locator('rf-pin-matrix').first().getByRole('gridcell').first().isEnabled(),false);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);assert.deepEqual(errors,[]);
 console.log('PASS pin matrix drag painting, idempotent revisits, keyboard, Boolean count, bulk state, dimension bounds, form and independent instances at',width);
 }finally{await page.close()}
}
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
