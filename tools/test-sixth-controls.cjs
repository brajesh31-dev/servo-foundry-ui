'use strict';
const assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url'),{chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');const entry=pathToFileURL(path.resolve(__dirname,'../index.html')).href;
(async()=>{const browser=await chromium.launch({headless:true});try{for(const width of [1280,390,320]){
 const page=await browser.newPage({viewport:{width,height:900},reducedMotion:width===320?'reduce':'no-preference'}),errors=[];page.on('pageerror',e=>errors.push(e.message));
 try{
  await page.goto(entry);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  await page.evaluate(()=>{window.events6=[];for(const tag of ['rf-service-folio','rf-workcell-selector','rf-torque-limit'])for(const type of ['input','change'])document.querySelector(tag).addEventListener(type,e=>{if(e.target===document.querySelector(tag))window.events6.push({tag,type,value:e.detail?.value})})});
  const folio=page.locator('rf-service-folio'),inspection=folio.locator('.lid[data-key=inspection]'),parts=folio.locator('.lid[data-key=parts]'),notes=folio.locator('.lid[data-key=notes]'),review=folio.getByRole('checkbox',{name:'Mark sheet reviewed'}),note=folio.getByRole('textbox',{name:'Local folio note'});
  assert.equal(await folio.evaluate(e=>e.value),'inspection');assert.equal(await inspection.getAttribute('aria-expanded'),'true');await review.check();
  await inspection.press('ArrowDown');assert.equal(await folio.evaluate(e=>e.shadowRoot.activeElement?.dataset.key),'parts');assert.equal(await folio.evaluate(e=>e.value),'inspection');
  await parts.press('Space');assert.equal(await folio.evaluate(e=>e.value),'parts');assert.equal(await review.isVisible(),false);
  await notes.click();await note.fill('fictional local note');await note.focus();await folio.evaluate(e=>e.value='inspection');
  assert.equal(await folio.evaluate(e=>e.shadowRoot.activeElement?.dataset.key),'notes');assert.equal(await review.isChecked(),true);assert.equal(await note.isVisible(),false);
  await notes.click();assert.equal(await note.inputValue(),'fictional local note');await notes.click();assert.equal(await folio.evaluate(e=>e.value),'');assert.equal(await folio.locator('.panel:not([hidden])').count(),0);
  assert.deepEqual(await page.evaluate(()=>window.events6.filter(e=>e.tag==='rf-service-folio').map(e=>[e.type,e.value])),[['input','parts'],['change','parts'],['input','notes'],['change','notes'],['input','notes'],['change','notes'],['input',''],['change','']]);
  await folio.evaluate(e=>{e.disabled=true;e.reset()});assert.equal(await inspection.isDisabled(),true);assert.equal(await folio.evaluate(e=>e.value),'inspection');await folio.evaluate(e=>e.disabled=false);

  const work=page.locator('rf-workcell-selector'),assembly=work.getByRole('tab',{name:'Assembly'}),inspect=work.getByRole('tab',{name:'Inspection'}),dispatch=work.getByRole('tab',{name:'Dispatch'}),order=work.getByRole('checkbox',{name:'Review work order'}),wnote=work.getByRole('textbox',{name:'Local inspection note'});
  assert.equal(await assembly.getAttribute('aria-selected'),'true');await order.check();
  await assembly.press('ArrowRight');assert.equal(await work.evaluate(e=>e.shadowRoot.activeElement?.dataset.key),'inspection');assert.equal(await work.evaluate(e=>e.value),'assembly');assert.equal(await work.locator('[role=tabpanel]:not([hidden])').count(),1);
  await inspect.press('Enter');assert.equal(await work.evaluate(e=>e.value),'inspection');assert.equal(await work.locator('[data-carousel]').evaluate(e=>e.style.transform),'rotate(-120deg)');
  await wnote.fill('local station note');await wnote.focus();await work.evaluate(e=>e.value='dispatch');assert.equal(await work.evaluate(e=>e.shadowRoot.activeElement?.dataset.key),'dispatch');assert.equal(await wnote.isVisible(),false);
  await dispatch.press('ArrowLeft');assert.equal(await work.evaluate(e=>e.value),'dispatch');await inspect.press('Space');assert.equal(await wnote.inputValue(),'local station note');
  await assembly.click();assert.equal(await order.isChecked(),true);assert.equal(await work.locator('[role=tabpanel]:not([hidden])').count(),1);
  assert.deepEqual(await page.evaluate(()=>window.events6.filter(e=>e.tag==='rf-workcell-selector').map(e=>[e.type,e.value])),[['input','inspection'],['change','inspection'],['input','inspection'],['change','inspection'],['input','assembly'],['change','assembly']]);
  await work.evaluate(e=>e.disabled=true);assert.equal(await assembly.isDisabled(),true);assert.equal(await work.evaluate(e=>e.value),'assembly');await work.evaluate(e=>e.disabled=false);

  const torque=page.locator('rf-torque-limit'),range=torque.getByRole('slider',{name:'Local torque threshold'});
  assert.equal(await torque.evaluate(e=>e.value),60);assert.equal(await torque.evaluate(e=>e.reading),42);assert.equal(await torque.locator('[data-status]').textContent(),'READING WITHIN LIMIT');
  await page.locator('[data-torque-reading="80"]').click();assert.equal(await torque.evaluate(e=>e.reading),80);assert.equal(await torque.evaluate(e=>e.value),60);assert.equal(await torque.locator('[data-status]').textContent(),'READING ABOVE LIMIT');
  await range.press('End');assert.equal(await torque.evaluate(e=>e.value),100);assert.equal(await torque.locator('[data-status]').textContent(),'READING WITHIN LIMIT');
  await torque.evaluate(e=>{e.value=60;e.reading=60});assert.equal(await torque.locator('[data-status]').textContent(),'READING WITHIN LIMIT');await torque.evaluate(e=>e.reading=130);assert.equal(await torque.evaluate(e=>e.reading),130);assert.equal(await torque.locator('[data-reading]').getAttribute('transform'),'translate(427.5 0)');
  await range.scrollIntoViewIfNeeded();const rect=await range.boundingBox();assert.ok(rect);await page.mouse.click(rect.x+rect.width/2,rect.y+rect.height/2);assert.ok(Math.abs(await torque.evaluate(e=>e.value)-50)<=5);
  await torque.evaluate(e=>{e.min=-10;e.max=10;e.step=3;e.value=7});assert.equal(await torque.evaluate(e=>e.max),8);assert.equal(await torque.evaluate(e=>e.value),8);
  await torque.evaluate(e=>{e.min=0;e.max=100;e.step=5;e.reset();e.reading=42});assert.equal(await torque.evaluate(e=>e.value),60);assert.equal(await torque.locator('[data-status]').textContent(),'READING WITHIN LIMIT');
  assert.ok(await page.evaluate(()=>window.events6.some(e=>e.tag==='rf-torque-limit'&&e.type==='change')));
  assert.deepEqual(await page.evaluate(()=>{const form=document.createElement('form'),fs=document.createElement('fieldset'),el=document.createElement('rf-torque-limit');el.setAttribute('name','threshold');el.setAttribute('value','30');fs.append(el);form.append(fs);document.body.append(form);const a=new FormData(form).get('threshold');el.value=75;const b=new FormData(form).get('threshold');form.reset();const c=new FormData(form).get('threshold');fs.disabled=true;const d=new FormData(form).get('threshold');const disabled=el.disabled;form.remove();return[a,b,c,d,disabled]}),['30','75','30',null,true]);
  await page.getByRole('button',{name:'Reset all controls'}).click();assert.equal(await folio.evaluate(e=>e.value),'inspection');assert.equal(await work.evaluate(e=>e.value),'assembly');assert.equal(await torque.evaluate(e=>e.value),60);assert.deepEqual(errors,[]);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  console.log('PASS folio, stations, threshold: real slotted content, keyboard focus, native form and pointer',width);
 }finally{await page.close()}
}}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
