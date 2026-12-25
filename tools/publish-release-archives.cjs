'use strict';
// Executed only by the exact verified release job; no public registry fallback.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),crypto=require('node:crypto'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process');
const root=path.resolve(__dirname,'..'),releaseDir=path.resolve(process.argv[2]||''),version=process.argv[3],registry='https://npm.pkg.github.com';
assert.match(version||'',/^\d+\.\d+\.\d+(?:-[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?$/);
assert.ok(process.env.NODE_AUTH_TOKEN,'The authorized workflow token is required');
assert.equal(process.env.GITHUB_ACTIONS,'true','Publication is restricted to the guarded workflow');
const pre=spawnSync(process.execPath,[path.join(__dirname,'release-preflight.cjs'),version],{cwd:root,encoding:'utf8'});assert.equal(pre.status,0,'Release preflight did not pass');
const receipt=JSON.parse(fs.readFileSync(path.join(releaseDir,'receipt.json'),'utf8')),source=JSON.parse(fs.readFileSync(path.join(root,'registry.json'),'utf8'));
const expected=new Set([...source.components.map(c=>'@brajesh31-dev/servo-foundry-'+c.slug),'@brajesh31-dev/servo-foundry-ui']);
assert.equal(receipt.version,version);assert.equal(receipt.registry,registry);assert.equal(receipt.packageCount,51);assert.equal(receipt.packages.length,51);
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'servo-registry-')),cfg=path.join(tmp,'.npmrc');
fs.writeFileSync(cfg,'@brajesh31-dev:registry='+registry+'\n//npm.pkg.github.com/:_authToken=$'+'{NODE_AUTH_TOKEN}\n',{mode:0o600});
const env={...process.env,npm_config_userconfig:cfg,npm_config_cache:path.join(tmp,'cache')};
const npm=(args,cwd)=>spawnSync('npm',[...args,'--registry='+registry],{cwd,env,encoding:'utf8'});
const hash=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const receiptPath=path.join(releaseDir,'publication-receipt.json'),result={version,registry,packageCount:51,completed:[],publicationComplete:false};
const save=()=>fs.writeFileSync(receiptPath,JSON.stringify(result,null,2)+'\n');save();
function integrity(name){const r=npm(['view',name+'@'+version,'dist.integrity','--json'],tmp);if(r.status===0){try{return JSON.parse(r.stdout)}catch{throw Error('Unexpected registry metadata format for '+name)}}if(/\bE404\b/.test(r.stderr+' '+r.stdout))return null;throw Error('Registry lookup failed for '+name+'; no publication attempted on uncertain lookup')}
try{
 for(const p of receipt.packages){
  assert.ok(expected.delete(p.name),'Unexpected or repeated package name');assert.equal(p.version,version);assert.match(p.file,/^[A-Za-z0-9._-]+\.tgz$/);const archive=path.join(releaseDir,'archives',p.file);assert.equal(hash(archive),p.sha256,'Archive hash mismatch');assert.match(p.integrity,/^sha512-[A-Za-z0-9+/=]+$/,'Missing verified archive integrity');
  const existing=integrity(p.name);let previous=false;
  if(existing!==null){assert.equal(existing,p.integrity,'Existing registry version differs; stop without rewriting');previous=true}
  else{const publish=npm(['publish',archive,'--ignore-scripts','--no-audit','--no-fund'],tmp);if(publish.status!==0)throw Error('Publication returned an error for '+p.name+'; review exact outcome before continuing')}
  assert.equal(integrity(p.name),p.integrity,'Published integrity not confirmed');
  const consumer=fs.mkdtempSync(path.join(tmp,'consumer-')),ins=npm(['install',p.name+'@'+version,'--ignore-scripts','--no-audit','--no-fund','--no-package-lock'],consumer);assert.equal(ins.status,0,'Registry installation failed for '+p.name);
  const installed=JSON.parse(fs.readFileSync(path.join(consumer,'node_modules',...p.name.split('/'),'package.json'),'utf8'));assert.equal(installed.version,version);assert.equal(installed.name,p.name);
  result.completed.push({name:p.name,version,integrity:p.integrity,sha256:p.sha256,alreadyIdentical:previous,registryInstallVerified:true,publicVisibilityVerified:false});save();
  console.log('Verified GitHub Packages archive and install',p.name,version);
 }
 assert.equal(expected.size,0);result.publicationComplete=true;save();
 console.log('All exact package versions installed with workflow credential. Public visibility requires separate verification.');
}finally{fs.rmSync(tmp,{recursive:true,force:true})}
