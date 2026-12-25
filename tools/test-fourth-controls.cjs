'use strict';
const assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url'),{chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const entry=pathToFileURL(path.resolve(__dirname,'../index.html')).href;
(async()=>{
 const browser=await chromium.launch({headless:true});
 try{for(const width of [1280,390,320]){
  const page=await browser.newPage({viewport:{width,height:900},reducedMotion:width===320?'reduce':'no-preference'});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  try{
   await page.goto(entry);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
   await page.evaluate(()=>{window.events4=[];for(const tag of ['rf-battery-stack','rf-twin-tolerances','rf-diagnostic-rack'])for(const type of ['input','change'])document.querySelector(tag).addEventListener(type,e=>window.events4.push({tag,type,value:e.detail?.value}))});
   const battery=page.locator('rf-battery-stack');
   assert.equal(await battery.evaluate(e=>e.value),65);
   assert.deepEqual(await battery.evaluate(e=>[...e.shadowRoot.querySelectorAll('[data-cell]')].map(x=>Number(x.getAttribute('height')))),[100,100,100,100,100,100,50,0,0,0]);
   await page.locator('[data-battery="0"]').click();
   assert.deepEqual(await battery.evaluate(e=>[...e.shadowRoot.querySelectorAll('[data-cell]')].map(x=>Number(x.getAttribute('height')))),Array(10).fill(0));
   await page.locator('[data-battery="100"]').click();
   assert.equal(await battery.getByRole('meter').getAttribute('aria-valuenow'),'100');
   await battery.evaluate(e=>{e.max=200;e.disabled=true});
   assert.equal(await battery.getByRole('meter').getAttribute('aria-valuetext'),'100 of 200, 50%');
   await battery.evaluate(e=>{e.value=500});assert.equal(await battery.evaluate(e=>e.value),200);
   await battery.evaluate(e=>{e.disabled=false;e.max=100;e.reset()});assert.equal(await battery.evaluate(e=>e.value),65);
   assert.equal(await page.evaluate(()=>window.events4.filter(e=>e.tag==='rf-battery-stack').length),0);

   const twin=page.locator('rf-twin-tolerances'),lower=twin.getByRole('slider',{name:'Lower tolerance'}),upper=twin.getByRole('slider',{name:'Upper tolerance'});
   assert.deepEqual(await twin.evaluate(e=>e.value),{lower:25,upper:75});
   await lower.press('ArrowRight');assert.deepEqual(await twin.evaluate(e=>e.value),{lower:30,upper:75});
   await lower.press('End');assert.deepEqual(await twin.evaluate(e=>e.value),{lower:75,upper:75});
   await twin.evaluate(e=>e.value={lower:25,upper:75});
   await upper.press('Home');assert.deepEqual(await twin.evaluate(e=>e.value),{lower:25,upper:25});
   await twin.evaluate(e=>e.value={lower:25,upper:75});await lower.scrollIntoViewIfNeeded();
   const rect=await lower.boundingBox();assert.ok(rect);await page.mouse.click(rect.x+rect.width/2,rect.y+rect.height/2);
   const interval=await twin.evaluate(e=>e.value);assert.ok(interval.lower>=40&&interval.lower<=60,JSON.stringify(interval));assert.equal(interval.upper,75);
   await twin.evaluate(e=>{e.min=-10;e.max=10;e.step=3;e.value={lower:-7,upper:8}});
   assert.deepEqual(await twin.evaluate(e=>e.value),{lower:-7,upper:8});assert.equal(await twin.evaluate(e=>e.max),8);
   await twin.evaluate(e=>{e.min=0;e.step=5;e.max=100;e.reset()});assert.deepEqual(await twin.evaluate(e=>e.value),{lower:25,upper:75});
   const twinEvents=await page.evaluate(()=>window.events4.filter(e=>e.tag==='rf-twin-tolerances'));
   assert.ok(twinEvents.some(e=>e.type==='input'));assert.ok(twinEvents.some(e=>e.type==='change'));assert.ok(twinEvents.every(e=>e.value.lower<=e.value.upper));
   await twin.evaluate(e=>e.disabled=true);assert.equal(await lower.isDisabled(),true);assert.equal(await upper.isDisabled(),true);await twin.evaluate(e=>e.disabled=false);

   const rack=page.locator('rf-diagnostic-rack'),field=rack.getByRole('combobox');
   assert.equal(await rack.evaluate(e=>e.value),'optic');
   await field.fill('S-06');assert.equal(await rack.evaluate(e=>e.value),'optic');assert.equal(await rack.getByRole('option').count(),1);
   await field.press('Enter');assert.equal(await rack.evaluate(e=>e.value),'trim');assert.equal(await field.getAttribute('aria-expanded'),'false');
   await field.fill('no-such-plate');assert.equal(await rack.getByRole('option').count(),0);assert.equal(await rack.locator('.empty[role=status]').isVisible(),true);assert.equal(await rack.locator('.empty[role=status]').textContent(),'NO MATCHING PLATES');await field.press('Escape');assert.equal(await rack.evaluate(e=>e.value),'trim');
   await field.fill('couple');await rack.getByRole('option',{name:/Coupler engagement/}).click();assert.equal(await rack.evaluate(e=>e.value),'coupler');
   assert.deepEqual(await page.evaluate(()=>window.events4.filter(e=>e.tag==='rf-diagnostic-rack').map(({type,value})=>[type,value])),[['input','trim'],['change','trim'],['input','coupler'],['change','coupler']]);
   await rack.evaluate(e=>{e.options=[{id:'accent',label:'Étalon',detail:'calibration'},{id:'literal',label:'<img src=x>',detail:'safe text'},{id:'literal',label:'Duplicate'}]});assert.equal(await rack.evaluate(e=>e.value),'');
   await field.fill('etalon');assert.equal(await rack.getByRole('option').count(),1);await field.press('Enter');assert.equal(await rack.evaluate(e=>e.value),'accent');
   await field.fill('literal');assert.equal(await rack.getByRole('option').count(),1);assert.equal(await rack.getByRole('option').locator('img').count(),0);await field.press('Enter');assert.equal(await rack.evaluate(e=>e.value),'literal');assert.equal(await rack.locator('[data-label]').textContent(),'<img src=x>');
   await rack.evaluate(e=>e.disabled=true);assert.equal(await field.isDisabled(),true);assert.equal(await field.getAttribute('aria-expanded'),'false');await rack.evaluate(e=>e.disabled=false);

   assert.deepEqual(await page.evaluate(()=>{const form=document.createElement('form'),fs=document.createElement('fieldset');form.append(fs);const mk=(tag,atts)=>{const e=document.createElement(tag);for(const [k,v] of Object.entries(atts))e.setAttribute(k,v);fs.append(e);return e};const twin=mk('rf-twin-tolerances',{name:'interval',min:'0',max:'10',lower:'2',upper:'8'}),rack=mk('rf-diagnostic-rack',{name:'plate',value:'optic'}),meter=mk('rf-battery-stack',{name:'reading',value:'30'});document.body.append(form);const first=Object.fromEntries(new FormData(form));twin.value={lower:4,upper:5};rack.value='trim';const changed=Object.fromEntries(new FormData(form));form.reset();const reset=Object.fromEntries(new FormData(form));fs.disabled=true;const disabled=Object.fromEntries(new FormData(form));const states=[twin.disabled,rack.disabled,meter.value];form.remove();return{first,changed,reset,disabled,states}}),{first:{interval:'{"lower":2,"upper":8}',plate:'optic'},changed:{interval:'{"lower":4,"upper":5}',plate:'trim'},reset:{interval:'{"lower":2,"upper":8}',plate:'optic'},disabled:{},states:[true,true,30]});
   await page.getByRole('button',{name:'Reset all controls'}).click();assert.equal(await battery.evaluate(e=>e.value),65);assert.deepEqual(await twin.evaluate(e=>e.value),{lower:25,upper:75});
   assert.deepEqual(errors,[]);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
   console.log('PASS capacity, interval, rack: actual values, pointer, keyboard, form, reset, literal options',width);
  }finally{await page.close()}
 }}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
