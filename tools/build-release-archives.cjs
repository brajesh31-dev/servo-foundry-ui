'use strict';
// Only creates offline original-code archives; never authenticates or publishes.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process');
const root=path.resolve(__dirname,'..'),[version,outArg]=process.argv.slice(2);
assert.ok(outArg,'Supply a new output directory outside the checkout');
const output=path.resolve(outArg);
assert.ok(output!==root&&!output.startsWith(root+path.sep),'Output must be outside the checkout');
const pre=spawnSync(process.execPath,[path.join(__dirname,'release-preflight.cjs'),version||''],{cwd:root,encoding:'utf8'});assert.equal(pre.status,0,pre.stderr||'Release preflight failed');
assert.ok(!fs.existsSync(output),'Refusing to overwrite an archive directory');
fs.mkdirSync(output,{recursive:false});const stage=path.join(output,'stage'),archives=path.join(output,'archives');fs.mkdirSync(stage);fs.mkdirSync(archives);
const registry=JSON.parse(fs.readFileSync(path.join(root,'registry.json'),'utf8'));
const npm=(args,cwd)=>{const r=spawnSync('npm',args,{cwd,encoding:'utf8',env:{...process.env,npm_config_cache:path.join(output,'npm-cache')}});assert.equal(r.status,0,r.stderr);return r.stdout};
const sha256=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const receipt=[];
for(const item of [...registry.components,{slug:'.',entry:null}]){
 const source=path.resolve(root,item.slug),folder=path.join(stage,item.slug==='.'?'umbrella':item.slug);fs.mkdirSync(folder);
 const manifest=JSON.parse(fs.readFileSync(path.join(source,'package.json'),'utf8'));
 assert.ok(manifest.private,'Only private reviewed development manifests may be staged');
 for(const rel of new Set([...manifest.files,'README.md','LICENSE','package.json'])){
  assert.ok(typeof rel==='string'&&!path.isAbsolute(rel)&&!rel.split('/').includes('..'));
  const from=path.resolve(source,rel),to=path.resolve(folder,rel);assert.ok(from.startsWith(source+path.sep)&&to.startsWith(folder+path.sep));
  assert.ok(!fs.lstatSync(from).isSymbolicLink(),'Symlinks prohibited in staged package');
  fs.cpSync(from,to,{recursive:true,errorOnExist:true,force:false,filter:p=>!fs.lstatSync(p).isSymbolicLink()});
 }
 const staged={...manifest,version,private:false,repository:{type:'git',url:'https://github.com/brajesh31-dev/servo-foundry-ui.git',...(item.slug==='.'?{}:{directory:item.slug})},publishConfig:{registry:'https://npm.pkg.github.com'}};
 fs.writeFileSync(path.join(folder,'package.json'),JSON.stringify(staged,null,2)+'\n');
 const [packed]=JSON.parse(npm(['pack',folder,'--pack-destination',archives,'--offline','--ignore-scripts','--no-audit','--no-fund','--json'],folder));
 const files=packed.files.map(f=>f.path);
 assert.ok(files.includes('LICENSE')&&files.includes('README.md')&&files.includes('package.json'));
 assert.ok(!files.some(f=>/\.(?:wav|mp3|ogg|webp|png|jpe?g|gif|svg|zip|tgz)$/i.test(f)||/(?:^|\/)(?:\.npmrc|\.env(?:\..*)?|node_modules)(?:$|\/)/i.test(f)));
 if(item.slug==='.')for(const x of registry.components)assert.ok(files.includes(x.entry),'Umbrella missing '+x.entry);else assert.ok(files.includes(path.basename(item.entry))&&files.includes('types.d.ts'));
 const archive=path.join(archives,packed.filename);assert.equal(path.dirname(archive),archives);
 receipt.push({name:staged.name,version,file:packed.filename,sha256:sha256(archive),files:files.length,integrity:packed.integrity});
 const c=path.join(output,'consumer-'+(item.slug==='.'?'umbrella':item.slug));fs.mkdirSync(c);
 npm(['install','--offline','--ignore-scripts','--no-package-lock','--no-audit','--no-fund',archive],c);
 const installed=JSON.parse(fs.readFileSync(path.join(c,'node_modules',...staged.name.split('/'),'package.json'),'utf8'));assert.equal(installed.version,version);assert.equal(installed.publishConfig.registry,'https://npm.pkg.github.com');
 console.log('PASS offline release archive',staged.name,version,files.length,'files');
}
fs.writeFileSync(path.join(output,'receipt.json'),JSON.stringify({version,packageCount:receipt.length,registry:'https://npm.pkg.github.com',publication:false,packages:receipt},null,2)+'\n');
