'use strict';
const assert=require('node:assert/strict'),{chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright'),{pathToFileURL}=require('node:url'),path=require('node:path');
(async()=>{const browser=await chromium.launch({headless:true});try{
for(const width of [1280,390,320]){
 const page=await browser.newPage({viewport:{width,height:900},reducedMotion:width===320?'reduce':'no-preference'}),errors=[];page.on('pageerror',e=>errors.push(e.stack||e.message));
 try{
 await page.goto(pathToFileURL(path.join(__dirname,'../logic-bridge/index.html')).href);const bridge=page.locator('rf-logic-bridge'),state=()=>bridge.evaluate(e=>({value:e.value,output:e.output})),a=bridge.getByRole('switch',{name:'Input A'}),b=bridge.getByRole('switch',{name:'Input B'});
 assert.deepEqual(await state(),{value:{a:false,b:false,mode:'and'},output:false});
 await bridge.evaluate(e=>{window.logicEvents=[];for(const type of ['input','change'])e.addEventListener(type,x=>logicEvents.push({type,value:x.detail.value,output:x.detail.output}))});
 await a.press('Space');assert.deepEqual(await page.evaluate(()=>logicEvents),[{type:'input',value:{a:true,b:false,mode:'and'},output:false},{type:'change',value:{a:true,b:false,mode:'and'},output:false}]);
 for(const mode of ['and','or','xor']){
  await bridge.getByRole('radio',{name:mode.toUpperCase(),exact:true}).check();
  for(const x of [false,true])for(const y of [false,true]){
   if((await a.getAttribute('aria-checked'))!==String(x))await a.click();
   if((await b.getAttribute('aria-checked'))!==String(y))await b.click();
   const expected=mode==='and'?x&&y:mode==='or'?x||y:x!==y;
   assert.deepEqual(await state(),{value:{a:x,b:y,mode},output:expected});
   assert.equal(await bridge.locator('.lamp').evaluate(e=>e.classList.contains('on')),expected);
   assert.equal(await bridge.locator('.wire-out').evaluate(e=>e.classList.contains('live')),expected);
   assert.equal(await bridge.locator('.expression').textContent(),Number(x)+' '+mode.toUpperCase()+' '+Number(y)+' = '+Number(expected));
  }
 }
 await bridge.evaluate(e=>{e.value={a:true,b:false,mode:'xor'};const copy=e.value;copy.b=true});assert.deepEqual(await state(),{value:{a:true,b:false,mode:'xor'},output:true});assert.deepEqual(await page.locator('form').evaluate(f=>JSON.parse(new FormData(f).get('expression'))),{a:true,b:false,mode:'xor'});
 await page.getByRole('button',{name:'Reset form'}).click();assert.deepEqual(await state(),{value:{a:false,b:false,mode:'and'},output:false});
 await bridge.evaluate(e=>{const other=document.createElement('rf-logic-bridge');other.value={a:true,mode:'or'};document.querySelector('main').append(other)});assert.equal(await page.locator('rf-logic-bridge').nth(1).evaluate(e=>e.output),true);assert.equal(await page.locator('rf-logic-bridge').first().evaluate(e=>e.output),false);
 await page.locator('rf-logic-bridge').first().evaluate(e=>e.disabled=true);assert.deepEqual(await page.locator('form').evaluate(f=>[...new FormData(f)]),[]);assert.equal(await page.locator('rf-logic-bridge').first().getByRole('switch',{name:'Input A'}).isEnabled(),false);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);assert.deepEqual(errors,[]);
 console.log('PASS all twelve Boolean combinations, real switches, rule, output trace, lamp, events, form and independent instances at',width);
 }finally{await page.close()}
}
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
