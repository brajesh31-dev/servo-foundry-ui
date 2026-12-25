'use strict';
const assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url'),{chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const url=n=>pathToFileURL(path.resolve(__dirname,'..',n,'examples/consumer.html')).href;
(async()=>{const browser=await chromium.launch({headless:true});try{
 for(const width of [1280,320]){
  const page=await browser.newPage({viewport:{width,height:900},reducedMotion:width===320?'reduce':'no-preference'}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  try{
   await page.goto(url('battery-stack'));await page.getByRole('button',{name:'Change A to 80'}).click();assert.equal(await page.locator('#first').evaluate(e=>e.value),80);assert.equal(await page.locator('#second').evaluate(e=>e.value),12);
   await page.getByRole('button',{name:'Change B maximum to 80'}).click();assert.equal(await page.locator('#second').evaluate(e=>e.max),80);await page.getByRole('button',{name:'Mute A'}).click();assert.equal(await page.locator('#first').evaluate(e=>e.disabled),true);assert.equal(await page.locator('#second').evaluate(e=>e.disabled),false);
   await page.goto(url('twin-tolerances'));await page.getByRole('button',{name:'Read FormData'}).click();assert.equal(await page.locator('#result').textContent(),'{"lower":-4,"upper":6}');
   await page.getByRole('slider',{name:'Lower tolerance'}).press('ArrowRight');await page.getByRole('button',{name:'Read FormData'}).click();assert.equal(await page.locator('#result').textContent(),'{"lower":-2,"upper":6}');
   await page.getByRole('button',{name:'Reset form'}).click();await page.getByRole('button',{name:'Read FormData'}).click();assert.equal(await page.locator('#result').textContent(),'{"lower":-4,"upper":6}');
   await page.getByRole('button',{name:'Toggle fieldset'}).click();await page.getByRole('button',{name:'Read FormData'}).click();assert.equal(await page.locator('#result').textContent(),'Interval omitted (disabled)');
   await page.goto(url('diagnostic-rack'));const field=page.getByRole('combobox');await field.fill('etalon');await field.press('Enter');await page.getByRole('button',{name:'Read committed ID'}).click();assert.equal(await page.locator('#result').textContent(),'calibration');
   await page.getByRole('button',{name:'Replace options'}).click();assert.equal(await page.locator('rf-diagnostic-rack').evaluate(e=>e.value),'');await page.getByRole('button',{name:'Read committed ID'}).click();assert.equal(await page.locator('#result').textContent(),'No selection');
   assert.deepEqual(errors,[]);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);console.log('PASS fourth standalone consumer examples',width);
  }finally{await page.close()}
 }
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
