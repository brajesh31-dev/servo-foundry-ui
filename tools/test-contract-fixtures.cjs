'use strict';
// Model cases authored from each actual source, exercised in the real browser.
// No arbitrary script eval from fixture files; only property assignment and reset.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url'),{chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const root=path.resolve(__dirname,'..'),registry=JSON.parse(fs.readFileSync(path.join(root,'registry.json'),'utf8'));
const cases=registry.components.flatMap(c=>{const f=path.join(root,c.slug,'fixtures/contract.json');if(!fs.existsSync(f))return[];const v=JSON.parse(fs.readFileSync(f,'utf8'));assert.equal(v.tag,c.tag);assert.ok(v.purpose&&v.initial&&v.steps.length);return [{slug:c.slug,...v}]});
assert.ok(cases.length>=12,'Contract fixture coverage unexpectedly removed');
(async()=>{const browser=await chromium.launch({headless:true});try{for(const width of [1280,320]){const page=await browser.newPage({viewport:{width,height:900},reducedMotion:width===320?'reduce':'no-preference'}),errors=[];page.on('pageerror',e=>errors.push(e.message));try{await page.goto(pathToFileURL(path.join(root,'index.html')).href);for(const fixture of cases){
 const observed=await page.evaluate(fixture=>{const f=document.createElement('form'),e=document.createElement(fixture.tag);for(const [k,v] of Object.entries(fixture.attributes||{}))e.setAttribute(k,v);f.append(e);document.body.append(f);let events=0;for(const t of ['input','change'])e.addEventListener(t,()=>events++);const snapshot=expected=>Object.fromEntries(Object.keys(expected).map(k=>[k,e[k]]));const initial=snapshot(fixture.initial),steps=[];for(const step of fixture.steps){for(const [k,v] of Object.entries(step.set||{}))e[k]=v;if(step.reset)e.reset();steps.push({values:snapshot(step.expect),...('form' in step?{form:new FormData(f).get(fixture.attributes.name)}:{})})}f.remove();return{initial,steps,events}},fixture);
 assert.deepEqual(observed,{initial:fixture.initial,steps:fixture.steps.map(s=>({values:s.expect,...('form'in s?{form:s.form}:{})})),events:fixture.programmaticEvents},fixture.slug+' '+fixture.purpose);
 console.log('PASS independent contract fixture',fixture.slug,width);
 }assert.deepEqual(errors,[])}finally{await page.close()}}}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
