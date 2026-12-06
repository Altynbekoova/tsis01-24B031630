import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
const root = path.resolve(import.meta.dirname, '..');
const src = path.join(root, 'src');
const html = fs.readFileSync(path.join(src,'index.html'),'utf8');
const window = {};
vm.runInNewContext(fs.readFileSync(path.join(src,'js/i18n.js'),'utf8'), {window});
const dictionaries = window.I18N;
const keys = [...html.matchAll(/data-i18n(?:-aria|-alt|-content)?="([^"]+)"/g)].map(m=>m[1]);
for(const lang of ['kk','ru','en']){
 assert.deepEqual(Object.keys(dictionaries[lang]).sort(),Object.keys(dictionaries.en).sort());
 for(const key of keys) assert.equal(typeof dictionaries[lang][key], 'string', `${lang}: ${key}`);
}
console.log(`PASS: KK/RU/EN key parity and ${keys.length} translated bindings.`);
const sections=[...html.matchAll(/<section[^>]*data-section="([^"]+)"/g)].map(m=>m[1]);
assert.deepEqual(sections,['intro','education','subjects','activities','projects','plans','contact','privacy']);
const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);
assert.equal(ids.length,new Set(ids).size);
for(const m of html.matchAll(/href="#([^"]+)"/g))assert(ids.includes(m[1]),`Missing anchor: ${m[1]}`);
assert.equal((html.match(/class="project-card /g)||[]).length,6);
const electives=html.match(/<ul class="subject-list electives">(.*?)<\/ul>/s)[1];
assert.equal((electives.match(/<li /g)||[]).length,2);
assert(html.includes('mailto:a_altynbekova@kbtu.kz'));
assert(html.includes('https://github.com/Altynbekoova"'));
console.log('PASS: 8 required sections, unique IDs, valid fragment links, 6 projects, 2 electives and approved contacts.');
for(const m of html.matchAll(/(?:src|href)="([^"]+)"/g)){
 const url=m[1];
 if(/^(?:https:|mailto:|#)/.test(url))continue;
 assert(!/^[a-z]+:/i.test(url),`Unexpected URL protocol: ${url}`);
 assert(fs.existsSync(path.join(src,url)),`Missing asset: ${url}`);
}
for(const m of html.matchAll(/<img\b[^>]*>/g))assert(/\balt="[^"]*"/.test(m[0]));
assert(!/<(?:script|img)[^>]+src="https?:/.test(html));
console.log('PASS: all local asset references exist, all images have alt attributes, no remote scripts/images.');
const manifest=JSON.parse(fs.readFileSync(path.join(root,'docs/asset-manifest.json'),'utf8'));
assert.equal(manifest.length,11);
assert.equal(manifest.filter(a=>a.output).length,11);
for(const item of manifest.filter(a=>a.output))assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(root,item.output))).digest('hex'), item.sha256);
assert.equal(fs.readdirSync(path.join(src,'assets/projects')).length,10);
console.log('PASS: 11 inputs inventoried, 11 included images; all output hashes match the manifest (portrait metadata stripped).');
function luminance(hex){const rgb=hex.match(/\w\w/g).map(v=>parseInt(v,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722;}
for(const fg of ['171717','4A4A45','536E28'])for(const bg of ['F5F1E8','EDE7D9']){
 const ratio=(Math.max(luminance(fg),luminance(bg))+.05)/(Math.min(luminance(fg),luminance(bg))+.05);
 assert(ratio>=4.5,`${fg}/${bg}: ${ratio}`);
 console.log(`PASS: palette contrast #${fg} on #${bg}: ${ratio.toFixed(2)}:1.`);
}
console.log('All source checks passed. This does not certify live links, deployment or full WCAG compliance.');
