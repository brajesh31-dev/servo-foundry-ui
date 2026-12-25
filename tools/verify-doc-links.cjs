'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),registry=JSON.parse(fs.readFileSync(path.join(root,'registry.json'),'utf8'));
function filesAt(dir){if(!fs.existsSync(dir))return[];return fs.readdirSync(dir,{withFileTypes:true}).flatMap(entry=>entry.isDirectory()?filesAt(path.join(dir,entry.name)):entry.isFile()&&entry.name.endsWith('.md')?[path.join(dir,entry.name)]:[])}
const files=[...fs.readdirSync(root,{withFileTypes:true}).filter(e=>e.isFile()&&e.name.endsWith('.md')).map(e=>path.join(root,e.name)),...filesAt(path.join(root,'docs')),...filesAt(path.join(root,'making-of')),...filesAt(path.join(root,'.github')),...registry.components.flatMap(c=>filesAt(path.join(root,c.slug)))];
const stripCode=s=>s.replace(/^```[^\n]*\n[\s\S]*?^```[^\n]*$/gm,'').replace(/^~~~[^\n]*\n[\s\S]*?^~~~[^\n]*$/gm,'');
function slug(s){return s.trim().toLowerCase().replace(/<[^>]+>/g,'').replace(/[^\p{L}\p{N} _-]/gu,'').replace(/ /g,'-')}
function markdownAnchors(file){const counts=new Map(),anchors=new Set();for(const line of stripCode(fs.readFileSync(file,'utf8')).split('\n')){const heading=/^#{1,6}\s+(.+?)\s*#*\s*$/.exec(line);if(!heading)continue;const base=slug(heading[1]),repeat=counts.get(base)||0;counts.set(base,repeat+1);anchors.add(repeat?base+'-'+repeat:base)}return anchors}
let local=0,external=0;
for(const file of files){
 const content=stripCode(fs.readFileSync(file,'utf8'));
 const links=content.matchAll(/!?\[[^\]\n]+\]\((<?[^\s)>]+>?)\)/g);
 for(const match of links){
  let href=match[1].replace(/^<|>$/g,'');
  if(/^(?:https?:|mailto:|tel:|\/\/)/i.test(href)){external++;continue}
  const [raw,fragment]=href.split('#',2);if(raw.startsWith('/')){assert.fail(path.relative(root,file)+': absolute local link '+href+' is not project portable')}
  const target=raw?path.resolve(path.dirname(file),decodeURIComponent(raw)):file;
  assert.ok(target===root||target.startsWith(root+path.sep),path.relative(root,file)+': link escapes source root '+href);
  assert.ok(fs.existsSync(target),path.relative(root,file)+': missing local target '+href);
  if(fragment&&fs.statSync(target).isFile()&&target.endsWith('.md'))assert.ok(markdownAnchors(target).has(decodeURIComponent(fragment)),path.relative(root,file)+': missing heading '+href);
  local++;
 }
}
console.log('PASS documentation link integrity: '+files.length+' Markdown files, '+local+' local targets, '+external+' external links not fetched.');
