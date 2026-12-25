'use strict';
// Fail closed until the actual target and developer contracts are present.
// No credentials, external registry requests or publishing are performed.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process');
const root=path.resolve(__dirname,'..'),read=p=>JSON.parse(fs.readFileSync(path.join(root,p),'utf8')),registry=read('registry.json');
const owner='brajesh31-dev',prefix='@'+owner+'/servo-foundry-',count=50,registryUrl='https://npm.pkg.github.com';
const version=process.argv[2];
assert.match(version||'',/^\d+\.\d+\.\d+(?:-[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?$/,'Supply an explicit semantic version');
assert.equal(registry.targetComponents,count,'Unexpected scope change');
assert.equal(registry.components.length,count,'Release inventory is incomplete');
assert.equal(registry.verifiedPreviewCount,count,'Not every component is verified');
assert.ok(registry.components.every(c=>typeof c.verification==='string'&&c.verification.startsWith('verified-')),'Pending component found');
const names=new Set(),slugs=new Set();
for(const c of registry.components){
 assert.match(c.slug,/^[a-z0-9]+(?:-[a-z0-9]+)*$/);assert.ok(!slugs.has(c.slug),'Duplicate slug');slugs.add(c.slug);
 const m=read(c.slug+'/package.json');assert.equal(m.name,prefix+c.slug);assert.equal(m.license,'MIT');assert.equal(m.private,true,'Committed development manifest unexpectedly publishable');
 assert.equal(m.main,c.slug+'.js');assert.ok(!names.has(m.name),'Duplicate package');names.add(m.name);
 for(const field of ['dependencies','optionalDependencies','peerDependencies','scripts'])assert.equal(Object.keys(m[field]||{}).length,0,'Unexpected runtime dependency or lifecycle script');
 for(const f of [c.entry,c.demo,c.docs,c.slug+'/LICENSE',c.slug+'/demo.css',c.slug+'/MAKING-OF.md',c.slug+'/TESTING.md',c.slug+'/types.d.ts',c.slug+'/examples/consumer.html']){
  const p=path.resolve(root,f);assert.ok(p.startsWith(root+path.sep)&&fs.statSync(p).isFile(),'Missing required release file '+f);
 }
 assert.equal(m.types,'types.d.ts','Missing declaration contract');
}
const umbrella=read('package.json');assert.equal(umbrella.name,prefix+'ui');assert.equal(umbrella.private,true);assert.equal(umbrella.license,'MIT');
assert.ok(registry.components.every(c=>umbrella.files.includes(c.slug)),'Umbrella omits component');
const listing=spawnSync('git',['ls-files','-z'],{cwd:root,encoding:'utf8'});assert.equal(listing.status,0,'Release guard must run in an actual git checkout');
const tracked=listing.stdout.split('\0').filter(Boolean);assert.ok(tracked.length>=600,'Meaningful file-count target not met; review actual contents before claiming completeness');
assert.ok(!tracked.some(f=>/(?:^|\/)(?:\.npmrc|\.env(?:\..*)?|node_modules)(?:$|\/)/i.test(f)),'Sensitive config/cache path must not be packaged');
console.log(JSON.stringify({version,sourceControls:count,packages:names.size+1,trackedFiles:tracked.length,registry:registryUrl,publication:false},null,2));
