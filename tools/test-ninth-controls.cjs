'use strict';
const assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url'),{chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');const entry=pathToFileURL(path.resolve(__dirname,'../index.html')).href;
(async()=>{const browser=await chromium.launch({headless:true});try{for(const width of [1280,390,320]){
 const page=await browser.newPage({viewport:{width,height:900},reducedMotion:width===320?'reduce':'no-preference'}),errors=[];page.on('pageerror',e=>errors.push(e.message));
 try{
  await page.goto(entry);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  await page.evaluate(()=>{window.events9=[];for(const tag of ['rf-shift-drum','rf-maintenance-clock'])for(const type of ['input','change'])document.querySelector(tag).addEventListener(type,e=>window.events9.push({tag,type,detail:e.detail}));for(const type of ['change','complete'])document.querySelector('rf-inspection-timer').addEventListener(type,e=>window.events9.push({tag:'timer',type,detail:e.detail}))});
  const date=page.locator('rf-shift-drum'),di=date.locator('input[type=date]');
  assert.equal(await date.evaluate(e=>e.value),'2028-02-29');assert.equal(await date.locator('.month text').textContent(),'FEB');
  await di.fill('2028-03-01');assert.equal(await date.evaluate(e=>e.value),'2028-03-01');assert.equal(await date.locator('.month text').textContent(),'MAR');assert.equal(await date.locator('.day text').textContent(),'01');assert.equal(await date.locator('.year text').textContent(),'2028');assert.equal(await date.evaluate(e=>e.checkValidity()),true);
  assert.deepEqual(await page.evaluate(()=>window.events9.filter(e=>e.tag==='rf-shift-drum').map(e=>[e.type,e.detail.value,e.detail.valid])),[['input','2028-03-01',true],['change','2028-03-01',true]]);
  await date.evaluate(e=>e.value='2027-02-29');assert.equal(await date.evaluate(e=>e.value),'');assert.equal(await date.evaluate(e=>e.validity.valueMissing),true);
  await date.evaluate(e=>e.value='2029-01-01');assert.equal(await date.evaluate(e=>e.validity.rangeOverflow),true);assert.equal(await date.evaluate(e=>e.value),'2029-01-01');await date.evaluate(e=>{e.min='';e.max='';e.value='0001-01-01'});assert.equal(await date.evaluate(e=>e.value),'0001-01-01');assert.equal(await date.locator('.year text').textContent(),'0001');
  await date.evaluate(e=>{e.min='2028-01-01';e.max='2028-12-31';e.disabled=true});assert.equal(await di.isDisabled(),true);await date.evaluate(e=>{e.disabled=false;e.reset()});assert.equal(await date.evaluate(e=>e.value),'2028-02-29');

  const clock=page.locator('rf-maintenance-clock'),ti=clock.locator('input[type=time]');
  assert.equal(await clock.evaluate(e=>e.value),'09:30');await ti.fill('09:45');assert.equal(await clock.evaluate(e=>e.value),'09:45');assert.equal(await clock.locator('.hour-digit').textContent(),'09');assert.equal(await clock.locator('.minute-digit').textContent(),'45');assert.equal(await clock.locator('.hour-hand').getAttribute('transform'),'rotate(146.25 83 79)');assert.equal(await clock.locator('.minute-hand').getAttribute('transform'),'rotate(270 256 79)');
  assert.deepEqual(await page.evaluate(()=>window.events9.filter(e=>e.tag==='rf-maintenance-clock').map(e=>[e.type,e.detail.value,e.detail.valid])),[['input','09:45',true],['change','09:45',true]]);
  await clock.evaluate(e=>e.value='09:37');assert.equal(await clock.evaluate(e=>e.validity.stepMismatch),true);assert.equal(await clock.evaluate(e=>e.value),'09:37');
  await clock.evaluate(e=>e.value='24:00');assert.equal(await clock.evaluate(e=>e.value),'');assert.equal(await clock.evaluate(e=>e.validity.valueMissing),true);
  await clock.evaluate(e=>{e.min='';e.max='';e.step='any';e.value='23:59:59.500'});assert.equal(await clock.evaluate(e=>e.value),'23:59:59.5');assert.equal(await clock.locator('.seconds').textContent(),'59 SEC');
  await clock.evaluate(e=>{e.min='22:00';e.max='02:00';e.value='23:00'});assert.equal(await clock.evaluate(e=>e.checkValidity()),await clock.evaluate(e=>e.shadowRoot.querySelector('input').validity.valid));
  await clock.evaluate(e=>{e.min='08:00';e.max='18:00';e.step=900;e.reset();e.disabled=true});assert.equal(await ti.isDisabled(),true);await clock.evaluate(e=>e.disabled=false);assert.equal(await clock.evaluate(e=>e.value),'09:30');

  const timer=page.locator('rf-inspection-timer'),toggle=timer.locator('.toggle'),reset=timer.locator('.reset');await timer.evaluate(e=>e.duration=2);
  assert.equal(await timer.evaluate(e=>e.status),'idle');await toggle.click();assert.equal(await timer.evaluate(e=>e.status),'running');await page.waitForTimeout(180);await toggle.click();
  assert.equal(await timer.evaluate(e=>e.status),'paused');const frozen=await timer.evaluate(e=>e.remainingMs);assert.ok(frozen>0&&frozen<2000);
  await page.waitForTimeout(2100);assert.equal(await timer.evaluate(e=>e.remainingMs),frozen);assert.equal(await page.evaluate(()=>window.events9.filter(e=>e.tag==='timer'&&e.type==='complete').length),0);
  await toggle.press('Space');assert.equal(await timer.evaluate(e=>e.status),'running');await page.waitForFunction(()=>document.querySelector('rf-inspection-timer').status==='finished',null,{timeout:5000});assert.equal(await timer.evaluate(e=>e.value),0);assert.equal(await timer.evaluate(e=>e.remainingMs),0);
  const completion=await page.evaluate(()=>window.events9.filter(e=>e.tag==='timer'&&e.type==='complete'));assert.equal(completion.length,1);assert.deepEqual(completion[0].detail,{status:'finished',value:0,remainingMs:0,duration:2,action:'complete'});
  await toggle.click();await reset.click();assert.equal(await timer.evaluate(e=>e.status),'idle');await timer.evaluate(e=>e.duration=1);await toggle.click();await timer.evaluate(e=>e.duration=2);assert.equal(await timer.evaluate(e=>e.status),'idle');assert.equal(await page.evaluate(()=>window.events9.filter(e=>e.tag==='timer'&&e.type==='complete').length),1);
  await timer.evaluate(e=>e.disabled=true);assert.equal(await toggle.isDisabled(),true);assert.equal(await timer.evaluate(e=>e.start()),false);await timer.evaluate(e=>e.disabled=false);
  const reconnect=await page.evaluate(async()=>{const e=document.createElement('rf-inspection-timer');e.duration=1;document.body.append(e);let completed=0;e.addEventListener('complete',()=>completed++);e.start();e.remove();await new Promise(r=>setTimeout(r,1200));const before=e.remainingMs;document.body.append(e);const status=e.status,val=e.value;e.remove();return{before,status,val,completed}});
  assert.deepEqual(reconnect,{before:0,status:'finished',val:0,completed:1});

  const forms=await page.evaluate(()=>{const form=document.createElement('form'),fs=document.createElement('fieldset');form.append(fs);const mk=(tag,atts)=>{const e=document.createElement(tag);for(const [k,v] of Object.entries(atts))e.setAttribute(k,v);fs.append(e);return e};const d=mk('rf-shift-drum',{name:'date',value:'2028-02-29'}),t=mk('rf-maintenance-clock',{name:'time',value:'09:30'});document.body.append(form);const first=Object.fromEntries(new FormData(form));d.value='2028-12-31';t.value='15:45';const changed=Object.fromEntries(new FormData(form));form.reset();const restored=Object.fromEntries(new FormData(form));fs.disabled=true;const disabled=Object.fromEntries(new FormData(form));form.remove();return{first,changed,restored,disabled}});
  assert.deepEqual(forms,{first:{date:'2028-02-29',time:'09:30'},changed:{date:'2028-12-31',time:'15:45'},restored:{date:'2028-02-29',time:'09:30'},disabled:{}});
  await page.getByRole('button',{name:'Reset all controls'}).click();assert.equal(await date.evaluate(e=>e.value),'2028-02-29');assert.equal(await clock.evaluate(e=>e.value),'09:30');assert.equal(await timer.evaluate(e=>e.status),'idle');assert.deepEqual(errors,[]);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  console.log('PASS date, time, countdown: native constraints, form values, actual elapsed, pause and reconnect',width);
 }finally{await page.close()}
}}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
