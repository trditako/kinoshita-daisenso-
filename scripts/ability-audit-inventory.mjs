#!/usr/bin/env node
'use strict';
// Inventory only: a suite association is not proof of full character verification.
const fs = require('node:fs');
const path = require('node:path');
const roster = JSON.parse(fs.readFileSync(path.join(process.cwd(),'character-roster.json'),'utf8'));
const chars = roster.characters || [];
const testFiles = fs.readdirSync(path.join(process.cwd(),'tests')).filter(f=>f.endsWith('.test.js'));
const suites = [
 ['evil-kinoshita.test.js','悪の木下'],['genesis-kinoshita.test.js','創世木下'],
 ['hastur-stage.test.js','ハスター'],['hitman-kinoshita.test.js','ヒットマン木下'],
 ['ice-wyvern.test.js','氷竜/アイスワイバーン'],['prism-adaptation.test.js','PRISM適応（シリーズ候補）'],
 ['psychokinesis.test.js','サイコキネシス木下'],['wamuu-trial.test.js','ワムウ'],['zeus-stage.test.js','ゼウス']
];
const seen=new Set(),errors=[];
for(const c of chars){if(!Number.isInteger(c.id))errors.push('Invalid ID: '+c.name);if(seen.has(c.id))errors.push('Duplicate ID: '+c.id);seen.add(c.id);if(!c.name)errors.push('Missing name for ID '+c.id);}
if(roster.count!==chars.length)errors.push('Count mismatch: declared '+roster.count+' actual '+chars.length);
if(errors.length){console.error(errors.join('\n'));process.exit(1);}
const available=suites.filter(([f])=>testFiles.includes(f));
console.log('# Ability Audit Inventory\n');
console.log('Roster entries: '+chars.length+' / unique IDs: '+seen.size+'.');
console.log('This is an inventory, not a verification report. Every character remains 未監査 until trigger, effect, target, chance, cooldown/reset and relevant immunity paths are tested against runtime behavior.');
console.log('Shared helper regression file: '+(testFiles.includes('ability-regression.test.js')?'present':'MISSING')+'.\n');
console.log('| ID | Character | Rarity | Candidate suite | Status |\n|---:|---|---|---|---|');
for(const c of chars){
 const suite=available.filter(([f])=>(f.startsWith('psychokinesis')&&c.name.includes('サイコキネシス'))||(f.startsWith('evil-')&&c.name.includes('悪の木下'))||(f.startsWith('genesis-')&&c.name.includes('創世木下'))||(f.startsWith('hastur-')&&c.name.includes('ハスター'))||(f.startsWith('hitman-')&&c.name.includes('ヒットマン'))||(f.startsWith('ice-')&&/氷竜|アイスワイバーン/.test(c.name))||(f.startsWith('wamuu-')&&c.name.includes('ワムウ'))||(f.startsWith('zeus-')&&c.name.includes('ゼウス'))).map(x=>x[1]).join(', ')||'共通回帰のみ/個別紐付けなし';
 console.log('| '+c.id+' | '+String(c.name).replaceAll('|','\\|')+' | '+(c.rarity||'未設定')+' | '+suite+' | 未監査 |');
}
console.log('\nCandidate suites found: '+available.map(x=>x[0]).join(', ')+'.');
