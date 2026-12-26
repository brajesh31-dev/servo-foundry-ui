'use strict';
const assert=require('node:assert/strict'),{chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright'),{pathToFileURL}=require('node:url'),path=require('node:path');
const clipInsets=async locator=>locator.evaluate(e=>{const raw=getComputedStyle(e).clipPath;const m=/^inset\(([^)]+)\)$/.exec(raw);if(!m)throw Error(raw);const v=m[1].split(/\s+/).map(x=>{if(!x.endsWith('%'))throw Error(raw);return Number(x.slice(0,-1))});if(v.length===1)return [v[0],v[0],v[0],v[0]];if(v.length===2)return [v[0],v[1],v[0],v[1]];if(v.length===3)return [v[0],v[1],v[2],v[1]];return v});
(async()=>{const browser=await chromium.launch({headless:true});try{for(const width of [1280,390,320]){
 const page=await browser.newPage({viewport:{width,height:900},reducedMotion:width===320?'reduce':'no-preference'}),errors=[];page.on('pageerror',e=>errors.push(e.stack||e.message));
 try{
 await page.goto(pathToFileURL(path.join(__dirname,'../stencil-aperture/index.html')).href);const crop=page.locator('rf-stencil-aperture'),rect=()=>crop.evaluate(e=>e.value);
 assert.deepEqual(await rect(),{left:15,top:15,right:85,bottom:85});
 assert.deepEqual(await clipInsets(crop.locator('.specimen')),[15,15,15,15]);
 await crop.evaluate(e=>{window.cropEvents=[];for(const type of ['input','change'])e.addEventListener(type,x=>cropEvents.push({type,value:x.detail.value}))});
 const left=crop.getByRole('button',{name:/Move left blade/});const box=await left.boundingBox();await page.mouse.move(box.x+box.width/2,box.y+box.height/2);await page.mouse.down();await page.mouse.move(box.x+box.width/2+35,box.y+box.height/2,{steps:6});await page.mouse.up();let v=await rect();assert.ok(v.left>15&&v.left<75);assert.equal((await page.evaluate(()=>cropEvents.filter(e=>e.type==='change'))).length,1);
 await crop.getByRole('slider',{name:'Right blade'}).press('Home');v=await rect();assert.equal(v.right,v.left+10);
 await crop.getByRole('button',{name:/Move bottom blade/}).press('End');assert.equal((await rect()).bottom,100);
 await crop.evaluate(e=>e.value={left:20,top:25,right:80,bottom:75});await page.waitForTimeout(190);assert.deepEqual(await rect(),{left:20,top:25,right:80,bottom:75});
 assert.deepEqual(await clipInsets(crop.locator('.specimen')),[25,20,25,20]);assert.equal(await crop.locator('.state').textContent(),'30.0% area visible');
 assert.deepEqual(await page.locator('form').evaluate(f=>JSON.parse(new FormData(f).get('crop'))),{left:20,top:25,right:80,bottom:75});
 await page.getByRole('button',{name:'Reset form'}).click();assert.deepEqual(await rect(),{left:15,top:15,right:85,bottom:85});
 await crop.evaluate(e=>{const local=document.createElement('div');local.slot='specimen';local.id='provided';local.textContent='Local art';e.append(local);const other=document.createElement('rf-stencil-aperture');other.value={left:0,top:0,right:100,bottom:100};document.querySelector('main').append(other)});
 assert.equal(await page.locator('#provided').count(),1);assert.deepEqual(await page.locator('rf-stencil-aperture').nth(1).evaluate(e=>e.value),{left:0,top:0,right:100,bottom:100});
 assert.deepEqual(await page.locator('rf-stencil-aperture').first().evaluate(e=>e.value),{left:15,top:15,right:85,bottom:85});
 await page.locator('rf-stencil-aperture').first().evaluate(e=>e.disabled=true);assert.deepEqual(await page.locator('form').evaluate(f=>[...new FormData(f)]),[]);
 assert.equal(await page.locator('rf-stencil-aperture').first().getByRole('slider',{name:'Left blade'}).isEnabled(),false);
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);assert.deepEqual(errors,[]);console.log('PASS aperture actual clipping, pointer, bounds, keyboard, native form, independent slots and instances at',width);
 }finally{await page.close()}
 }}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
