'use strict';
const assert=require('node:assert/strict'),{chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright'),{pathToFileURL}=require('node:url'),path=require('node:path');
(async()=>{
  const browser=await chromium.launch({headless:true});
  try{
    for(const width of [1280,390,320]){
      const page=await browser.newPage({viewport:{width,height:900},reducedMotion:width===320?'reduce':'no-preference'});
      const errors=[];page.on('pageerror',e=>errors.push(e.stack||e.message));
      await page.goto(pathToFileURL(path.join(__dirname,'../index.html')).href);
      await page.waitForFunction(()=>document.querySelector('.hero-art img').complete&&document.querySelector('.hero-art img').naturalWidth>0);
      const image=page.locator('.hero-art img');
      assert.equal(await image.evaluate(e=>e.naturalWidth),1279);
      assert.equal(await page.locator('#collection > .grid > article.specimen').count(),54);
      assert.equal(await page.locator('#collection > .grid > article.specimen:visible').count(),54);
      assert.equal(await page.locator('.specimen-links a').count(),54);
      assert.equal(await page.locator('#collection-total').textContent(),'54');
      assert.equal(await page.locator('#match-count').textContent(),'54 of 54 instruments');
      const toggle=page.getByRole('switch',{name:'Coupler engagement'});
      await toggle.click();assert.equal(await toggle.getAttribute('aria-checked'),'true');
      const search=page.getByRole('searchbox',{name:'Find an instrument'});
      await search.fill('optic gantry');
      assert.equal(await page.locator('#collection > .grid > article.specimen:visible').count(),1);
      assert.equal(await page.locator('#collection > .grid > article.specimen:visible > header h2').textContent(),'Optic Gantry');
      assert.equal(await page.locator('#match-count').textContent(),'1 of 54 instruments');
      await search.fill('not-a-real-instrument');
      assert.equal(await page.locator('#collection > .grid > article.specimen:visible').count(),0);
      assert.equal(await page.locator('#no-results').isVisible(),true);
      await page.getByRole('button',{name:'Clear search'}).click();
      assert.equal(await page.locator('#collection > .grid > article.specimen:visible').count(),54);
      assert.equal(await toggle.getAttribute('aria-checked'),'true','filter must preserve existing element state');
      assert.equal(await search.evaluate(e=>e===document.activeElement),true);
      assert.equal(await page.locator('.specimen-links a').first().getAttribute('href'),'iris-coupler/');
      assert.equal(await page.getByRole('link',{name:'Standalone demo: Punch Tape'}).getAttribute('href'),'punch-tape/');
      await search.fill('punch tape');assert.equal(await page.locator('#collection > .grid > article.specimen:visible').count(),1);await page.getByRole('button',{name:'Clear search'}).click();
      assert.equal(await page.getByRole('link',{name:'Standalone demo: Stencil Aperture'}).getAttribute('href'),'stencil-aperture/');await search.fill('stencil aperture');assert.equal(await page.locator('#collection > .grid > article.specimen:visible').count(),1);await page.getByRole('button',{name:'Clear search'}).click();
      assert.equal(await page.getByRole('link',{name:'Standalone demo: Balance Rail'}).getAttribute('href'),'balance-rail/');await search.fill('balance rail');assert.equal(await page.locator('#collection > .grid > article.specimen:visible').count(),1);await page.getByRole('button',{name:'Clear search'}).click();
      assert.equal(await page.getByRole('link',{name:'Standalone demo: Logic Bridge'}).getAttribute('href'),'logic-bridge/');await search.fill('logic bridge');assert.equal(await page.locator('#collection > .grid > article.specimen:visible').count(),1);await page.getByRole('button',{name:'Clear search'}).click();
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
      assert.deepEqual(errors,[]);
      console.log('PASS Service Bench visual identity, decoded hero, filter, preserved interaction and 54 standalone links at',width);
      await page.close();
    }
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
