'use strict';
const assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url'),{chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');const entry=pathToFileURL(path.resolve(__dirname,'../index.html')).href;
(async()=>{const browser=await chromium.launch({headless:true});try{for(const width of [1280,390,320]){
 const page=await browser.newPage({viewport:{width,height:900},reducedMotion:width===320?'reduce':'no-preference'}),errors=[];page.on('pageerror',e=>errors.push(e.message));
 try{
  await page.goto(entry);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  await page.evaluate(()=>{window.events8=[];for(const tag of ['rf-paint-cartridge','rf-serial-stamp','rf-tool-tagger'])for(const type of ['input','change'])document.querySelector(tag).addEventListener(type,e=>window.events8.push({tag,type,value:e.detail?.value}))});
  const paint=page.locator('rf-paint-cartridge'),picker=paint.locator('input[type=color]');
  assert.equal(await paint.evaluate(e=>e.value),'#168b77');await picker.fill('#d7854b');
  assert.equal(await paint.evaluate(e=>e.value),'#d7854b');assert.equal(await paint.locator('[data-drum]').getAttribute('fill'),'#d7854b');assert.equal(await paint.locator('[data-sample]').getAttribute('fill'),'#d7854b');assert.equal(await paint.locator('[data-color]').textContent(),'#D7854B');
  assert.deepEqual(await page.evaluate(()=>window.events8.filter(e=>e.tag==='rf-paint-cartridge').map(e=>[e.type,e.value])),[['input','#d7854b'],['change','#d7854b']]);
  await paint.evaluate(e=>e.value='#AABBCC');assert.equal(await paint.evaluate(e=>e.value),'#aabbcc');await paint.evaluate(e=>e.value='#bad');assert.equal(await paint.evaluate(e=>e.value),'#168b77');await paint.evaluate(e=>e.disabled=true);assert.equal(await picker.isDisabled(),true);await paint.evaluate(e=>{e.disabled=false;e.reset()});

  const stamp=page.locator('rf-serial-stamp'),editor=stamp.getByRole('textbox',{name:'ENGRAVING TEXT'});
  assert.equal(await stamp.evaluate(e=>e.value),'SF-0127');await editor.fill('<img src=x>');await editor.press('Tab');
  assert.equal(await stamp.evaluate(e=>e.value),'<img src=x>');assert.equal(await stamp.locator('[data-engraving]').textContent(),'<img src=x>');assert.equal(await stamp.locator('[data-engraving] img').count(),0);
  assert.deepEqual(await page.evaluate(()=>window.events8.filter(e=>e.tag==='rf-serial-stamp').map(e=>[e.type,e.value])),[['input','<img src=x>'],['change','<img src=x>']]);
  await stamp.evaluate(e=>e.value='');assert.equal(await stamp.evaluate(e=>e.validity.valueMissing),true);assert.equal(await stamp.evaluate(e=>e.checkValidity()),false);
  await stamp.evaluate(e=>e.value='ab');assert.equal(await stamp.evaluate(e=>e.validity.tooShort),true);assert.equal(await editor.getAttribute('aria-invalid'),'true');
  await stamp.evaluate(e=>{e.maxLength=3;e.value='ab😀'});assert.equal(await stamp.evaluate(e=>e.value),'ab');
  await stamp.evaluate(e=>{e.maxLength=24;e.value='ABC';e.disabled=true});assert.equal(await editor.isDisabled(),true);await stamp.evaluate(e=>{e.disabled=false;e.reset()});assert.equal(await stamp.evaluate(e=>e.value),'SF-0127');assert.equal(await stamp.evaluate(e=>e.checkValidity()),true);

  const tagger=page.locator('rf-tool-tagger'),field=tagger.getByRole('textbox',{name:'New tool label'}),add=tagger.getByRole('button',{name:'Add tool label'});
  assert.deepEqual(await tagger.evaluate(e=>e.value),['Caliper','Brush']);await field.fill('  Test   label ');await field.press('Enter');assert.deepEqual(await tagger.evaluate(e=>e.value),['Caliper','Brush','Test label']);
  await field.fill('caliper');await field.press('Enter');assert.deepEqual(await tagger.evaluate(e=>e.value),['Caliper','Brush','Test label']);assert.ok((await tagger.locator('#hint').textContent()).includes('already'));
  await field.fill('<img src=x>');await add.click();assert.deepEqual(await tagger.evaluate(e=>e.value),['Caliper','Brush','Test label','<img src=x>']);assert.equal(await tagger.locator('.tags img').count(),0);
  await tagger.getByRole('button',{name:'Remove Brush'}).click();assert.equal(await tagger.evaluate(e=>e.shadowRoot.activeElement?.tagName),'INPUT');assert.deepEqual(await tagger.evaluate(e=>e.value),['Caliper','Test label','<img src=x>']);
  await field.press('Backspace');assert.deepEqual(await tagger.evaluate(e=>e.value),['Caliper','Test label']);
  await tagger.evaluate(e=>e.limit=2);assert.equal(await add.isDisabled(),true);await field.fill('Extra');await field.press('Enter');assert.deepEqual(await tagger.evaluate(e=>e.value),['Caliper','Test label']);assert.ok((await tagger.locator('#hint').textContent()).includes('full'));
  assert.deepEqual(await page.evaluate(()=>window.events8.filter(e=>e.tag==='rf-tool-tagger').map(e=>[e.type,e.value.length])),[['input',3],['change',3],['input',4],['change',4],['input',3],['change',3],['input',2],['change',2]]);
  await tagger.evaluate(e=>{e.limit=8;e.maxLength=24;e.required=true;e.value=[]});assert.equal(await tagger.evaluate(e=>e.validity.valueMissing),true);
  await tagger.evaluate(e=>{e.value=[' Étalon ','étalon','Another'];e.disabled=true});assert.deepEqual(await tagger.evaluate(e=>e.value),['Étalon','Another']);assert.equal(await field.isDisabled(),true);await tagger.evaluate(e=>{e.disabled=false;e.required=false;e.reset()});assert.deepEqual(await tagger.evaluate(e=>e.value),['Caliper','Brush']);

  const form=await page.evaluate(()=>{const form=document.createElement('form'),fs=document.createElement('fieldset');form.append(fs);const mk=(tag,atts)=>{const e=document.createElement(tag);for(const [k,v] of Object.entries(atts))e.setAttribute(k,v);fs.append(e);return e};const p=mk('rf-paint-cartridge',{name:'paint',value:'#123456'}),s=mk('rf-serial-stamp',{name:'serial',value:'ABC',required:'',minlength:'3'}),t=mk('rf-tool-tagger',{name:'labels',value:'["One","Two"]',required:''});document.body.append(form);const read=()=>[new FormData(form).get('paint'),new FormData(form).get('serial'),new FormData(form).getAll('labels')];const initial=read();p.value='#ffffff';s.value='x';t.value=[];const invalid=form.checkValidity();const changed=read();form.reset();const restored=read();const valid=form.checkValidity();fs.disabled=true;const disabled=read();form.remove();return{initial,invalid,changed,restored,valid,disabled}});
  assert.deepEqual(form,{initial:['#123456','ABC',['One','Two']],invalid:false,changed:['#ffffff','x',[]],restored:['#123456','ABC',['One','Two']],valid:true,disabled:[null,null,[]]});
  await page.getByRole('button',{name:'Reset all controls'}).click();assert.equal(await paint.evaluate(e=>e.value),'#168b77');assert.equal(await stamp.evaluate(e=>e.value),'SF-0127');assert.deepEqual(await tagger.evaluate(e=>e.value),['Caliper','Brush']);assert.deepEqual(errors,[]);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  console.log('PASS paint, serial, tags: native values, literal text, validation and repeated local FormData',width);
 }finally{await page.close()}
}}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
