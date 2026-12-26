'use strict';
// Exercises the four newly documented independent consumer pages against the unchanged runtime.
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const url=slug=>pathToFileURL(path.resolve(__dirname,'..',slug,'examples/consumer.html')).href;
(async()=>{
 const browser=await chromium.launch({headless:true});
 try {
  for(const width of [1280,320]){
   const page=await browser.newPage({viewport:{width,height:900},reducedMotion:width===320?'reduce':'no-preference'});
   const errors=[];page.on('pageerror',error=>errors.push(error.message));
   const read=async expected=>{
    const serial=JSON.stringify(expected);
    await page.waitForFunction(serial=>document.querySelector('#result')?.textContent===serial,serial);
    assert.deepEqual(JSON.parse(await page.locator('#result').textContent()),expected);
   };
   const noOverflow=async()=>assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
   try {
    await page.goto(url('iris-coupler'));
    await read([['couplerA','on']]);
    const couplerA=page.locator('rf-coupler[name=couplerA]'),couplerB=page.locator('rf-coupler[name=couplerB]');
    await couplerB.getByRole('switch',{name:'Coupler engagement'}).press('Space');
    await read([['couplerA','on'],['couplerB','on']]);
    assert.equal(await couplerA.evaluate(e=>e.checked),true);
    await page.locator('#disable').click();
    assert.equal(await couplerB.getByRole('switch').isDisabled(),true);
    await read([['couplerA','on']]);
    await page.locator('#disable').click();
    await page.getByRole('button',{name:'Restore connected values'}).click();
    assert.equal(await couplerA.evaluate(e=>e.checked),true);
    assert.equal(await couplerB.evaluate(e=>e.checked),false);
    assert.deepEqual(await page.locator('#sample').evaluate(f=>[...new FormData(f).entries()]),[['couplerA','on']]);
    await read([['couplerA','on']]);
    await noOverflow();

    await page.goto(url('optic-gantry'));
    await read([['positionA','32'],['positionB','68']]);
    const opticA=page.locator('rf-optic[name=positionA]'),opticB=page.locator('rf-optic[name=positionB]');
    await opticA.getByRole('slider').press('End');await read([['positionA','100'],['positionB','68']]);
    await page.locator('#set').click();await read([['positionA','45'],['positionB','68']]);
    assert.equal(await opticA.evaluate(e=>e.value),45);
    await page.locator('#disable').click();assert.equal(await opticB.getByRole('slider').isDisabled(),true);
    await read([['positionA','45']]);await page.locator('#disable').click();
    await page.getByRole('button',{name:'Restore connected values'}).click();
    assert.equal(await opticA.evaluate(e=>e.value),32);assert.equal(await opticB.evaluate(e=>e.value),68);
    assert.deepEqual(await page.locator('#sample').evaluate(f=>[...new FormData(f).entries()]),[['positionA','32'],['positionB','68']]);
    await read([['positionA','32'],['positionB','68']]);
    await noOverflow();

    await page.goto(url('tool-dock'));
    await read({bankA:['SEN','CLP'],bankB:['BRU']});
    const dockA=page.locator('rf-dock[name=bankA]'),dockB=page.locator('rf-dock[name=bankB]');
    await dockA.getByRole('checkbox',{name:'Sensor'}).press('Space');await read({bankA:['CLP'],bankB:['BRU']});
    await page.locator('#set').click();await read({bankA:['SEN','PRO'],bankB:['BRU']});
    await page.locator('#disable').click();assert.equal(await dockB.getByRole('checkbox',{name:'Brush'}).isDisabled(),true);
    await read({bankA:['SEN','PRO'],bankB:[]});
    await page.locator('#disable').click();
    await page.getByRole('button',{name:'Restore connected selections'}).click();
    assert.deepEqual(await dockA.evaluate(e=>e.value),['SEN','CLP']);assert.deepEqual(await dockB.evaluate(e=>e.value),['BRU']);
    assert.deepEqual(await page.locator('#sample').evaluate(f=>{const data=new FormData(f);return {bankA:data.getAll('bankA'),bankB:data.getAll('bankB')};}),{bankA:['SEN','CLP'],bankB:['BRU']});
    await read({bankA:['SEN','CLP'],bankB:['BRU']});
    await noOverflow();

    await page.goto(url('bench-assembly'));
    await read({sampleA:25,sampleB:75});
    const first=page.locator('#first'),second=page.locator('#second');
    await page.locator('#next').click();await read({sampleA:50,sampleB:75});
    assert.equal(await first.getByRole('progressbar').getAttribute('aria-valuenow'),'50');
    assert.equal(await first.evaluate(e=>e.shadowRoot.querySelectorAll('.unit.ready').length),2);
    assert.equal(await second.evaluate(e=>e.shadowRoot.querySelectorAll('.unit.ready').length),3);
    await page.locator('#finish').click();await read({sampleA:50,sampleB:100});
    await page.locator('#reset').click();await read({sampleA:0,sampleB:100});
    assert.equal(await first.evaluate(e=>e.shadowRoot.querySelectorAll('.unit.ready').length),0);
    assert.equal(await second.evaluate(e=>e.shadowRoot.querySelectorAll('.unit.ready').length),4);
    await noOverflow();
    assert.deepEqual(errors,[]);
    console.log('PASS original four independent consumers',width);
   } finally {await page.close();}
  }
 } finally {await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
