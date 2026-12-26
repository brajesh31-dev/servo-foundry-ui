'use strict';
const assert=require('node:assert/strict'),{chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright'),{pathToFileURL}=require('node:url'),path=require('node:path');
(async()=>{const browser=await chromium.launch({headless:true});try{
for(const width of [1280,390,320]){
 const page=await browser.newPage({viewport:{width,height:900},reducedMotion:width===320?'reduce':'no-preference'}),errors=[];page.on('pageerror',e=>errors.push(e.stack||e.message));
 try{
 await page.goto(pathToFileURL(path.join(__dirname,'../balance-rail/index.html')).href);const rail=page.locator('rf-balance-rail'),state=()=>rail.evaluate(e=>({value:e.value,moments:e.moments,balanced:e.balanced}));
 assert.deepEqual(await state(),{value:{left:45,right:60,leftMass:4,rightMass:3},moments:{left:180,right:180},balanced:true});
 assert.equal(await rail.locator('.stage').evaluate(e=>e.style.getPropertyValue('--tilt')),'0.000deg');
 await rail.evaluate(e=>{window.balanceEvents=[];for(const type of ['input','change'])e.addEventListener(type,x=>balanceEvents.push({type,detail:x.detail}))});
 const weight=rail.getByRole('button',{name:/Move left virtual mass/}),box=await weight.boundingBox();await page.mouse.move(box.x+box.width/2,box.y+box.height/2);await page.mouse.down();await page.mouse.move(box.x+box.width/2-20,box.y+box.height/2,{steps:5});await page.mouse.up();
 const next=await state();assert.ok(next.value.left>45);assert.equal(next.moments.left,next.value.left*4);assert.equal(next.balanced,false);assert.ok(parseFloat(await rail.locator('.stage').evaluate(e=>e.style.getPropertyValue('--tilt')))<0);assert.equal((await page.evaluate(()=>balanceEvents.filter(e=>e.type==='change'))).length,1);
 await rail.getByRole('slider',{name:'Left distance'}).press('Home');assert.equal((await state()).value.left,10);
 await rail.getByRole('combobox',{name:'Right virtual mass',exact:true}).selectOption('8');assert.equal((await state()).moments.right,480);
 await rail.getByRole('button',{name:/Move right virtual mass/}).press('End');assert.equal((await state()).value.right,100);assert.equal((await state()).moments.right,800);
 await rail.evaluate(e=>{e.value={left:60,right:20,leftMass:1,rightMass:3};const x=e.value;x.left=99});assert.deepEqual(await state(),{value:{left:60,right:20,leftMass:1,rightMass:3},moments:{left:60,right:60},balanced:true});
 assert.deepEqual(await page.locator('form').evaluate(f=>JSON.parse(new FormData(f).get('balance'))),{left:60,right:20,leftMass:1,rightMass:3});
 await page.getByRole('button',{name:'Reset form'}).click();assert.deepEqual(await state(),{value:{left:45,right:60,leftMass:4,rightMass:3},moments:{left:180,right:180},balanced:true});
 await rail.evaluate(e=>{const x=document.createElement('rf-balance-rail');x.value={left:20};document.querySelector('main').append(x)});assert.equal(await page.locator('rf-balance-rail').nth(1).evaluate(e=>e.value.left),20);assert.equal(await page.locator('rf-balance-rail').first().evaluate(e=>e.value.left),45);
 await page.locator('rf-balance-rail').first().evaluate(e=>e.disabled=true);assert.deepEqual(await page.locator('form').evaluate(f=>[...new FormData(f)]),[]);assert.equal(await page.locator('rf-balance-rail').first().getByRole('slider',{name:'Left distance'}).isEnabled(),false);
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);assert.deepEqual(errors,[]);console.log('PASS balance rail true moment values, physical tilt, transport, keyboard, native form and independent instances at',width);
 }finally{await page.close()}
}
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
