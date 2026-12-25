'use strict';
// The release is not published until exact registry installs AND public visibility are proven.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const [publishedPath,publicPath,rebuildPath,destination,sha]=process.argv.slice(2);
assert.match(sha||'',/^[a-f0-9]{40}$/);
const published=JSON.parse(fs.readFileSync(publishedPath,'utf8')),pages=JSON.parse(fs.readFileSync(publicPath,'utf8')),rebuild=JSON.parse(fs.readFileSync(rebuildPath,'utf8'));
assert.equal(published.publicationComplete,true);assert.equal(published.packageCount,51);assert.equal(published.registry,'https://npm.pkg.github.com');assert.equal(published.completed.length,51);
assert.equal(rebuild.version,published.version);assert.equal(rebuild.packageCount,51);
assert.ok(Array.isArray(pages)&&pages.every(Array.isArray),'Expected paginated public package metadata');
const publicPackages=pages.flat(),rebuilt=new Map(rebuild.packages.map(p=>[p.name,p])),seen=new Set();
const verified=published.completed.map(p=>{
 assert.ok(!seen.has(p.name),'Duplicate package receipt');seen.add(p.name);assert.equal(p.version,published.version);assert.equal(p.registryInstallVerified,true);
 const x=rebuilt.get(p.name);assert.ok(x&&x.integrity===p.integrity&&x.sha256===p.sha256,'Rebuilt archive differs from published receipt');
 const bare=p.name.replace(/^@brajesh31-dev\//,'');
 const matches=publicPackages.filter(m=>m.package_type==='npm'&&m.visibility==='public'&&m.owner?.login==='brajesh31-dev'&&(m.name===p.name||m.name===bare));
 assert.equal(matches.length,1,'Public package visibility not verified: '+p.name);
 return {...p,publicVisibilityVerified:true,publicPackageUrl:matches[0].html_url};
});
assert.equal(seen.size,51);const result={source:sha,version:published.version,packageCount:51,registry:'https://npm.pkg.github.com',publicVisibilityVerified:true,packages:verified};
fs.writeFileSync(path.join(destination,'public-package-verification.json'),JSON.stringify(result,null,2)+'\n');
const note=['# Servo Foundry UI '+result.version,'','50 independently interactive original robot-workshop controls.','51 GitHub Packages versions including the umbrella archive, each installed and public visibility verified.','', 'Exact source: '+sha, 'Live gallery: https://brajesh31-dev.github.io/servo-foundry-ui/', 'Testing record: https://github.com/brajesh31-dev/servo-foundry-ui/blob/'+sha+'/docs/TESTING.md','', 'MIT original software. The fictional local UI mechanisms are not actual machinery, authentication, security services, or safety infrastructure. No audio or external media are included.','', 'The attached verification receipt records exact version integrity, source and public package visibility.'];
fs.writeFileSync(path.join(destination,'release-notes.md'),note.join('\n')+'\n');
console.log('Verified public package receipt for all 51 exact registry versions');
