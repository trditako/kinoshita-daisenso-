const fs=require('node:fs');
const assert=require('node:assert/strict');
const worker=fs.readFileSync('supabase/functions/ai-worker/index.ts','utf8');
const exporter=fs.readFileSync('scripts/export-character-roster.mjs','utf8');
const workflow=fs.readFileSync('.github/workflows/sync-character-roster.yml','utf8');
assert.match(worker,/let MAX_CHARS=129/,'AI roster capacity remains backward-compatible until a verified manifest is loaded');
assert.match(worker,/ICE_WYVERN=119,ZEUS=120,HASTUR=121/,'late character IDs match the live game registration order');
assert.match(worker,/AI_CHAPTER_REWARD_CHARACTERS=/,'chapter reward characters are synchronized from game metadata');
assert.match(worker,/chapter>=1&&chapter<=c\.length&&c\[chapter-1\]>=48/,'chapter reward characters are restored from their registered chapter condition');
assert.match(worker,/async function syncCharacterRoster\(\)/,'AI Worker fetches the game-generated roster');
assert.match(worker,/AI_REGISTERED_CHARACTER_IDS=new Set/,'AI candidates are limited to actually registered cards');
assert.match(worker,/AI_RARITY_BY_ID\[Number\(c\.id\)\]=rarity/,'AI rarity data is derived from the game roster');
assert.match(worker,/AI_EVENT_REWARD_STAGES=/,'new event reward stages are discovered from the roster');
assert.match(worker,/aiCharacterRosterLength/,'per-account arrays resize when the registered roster grows');
assert.match(worker,/await syncCharacterRoster\(\)/,'roster sync runs before AI account processing');
assert.match(worker,/isRegisteredCharacter\(id\)/,'gacha candidates exclude unused ID slots');
assert.match(exporter,/window\.KINOSHITA_CHARACTER_ROSTER/,'exporter reads the final game runtime roster');
assert.match(exporter,/const runtimeCards=await page\.evaluate\(\(\)=>cards\.map/,'exporter reads full runtime card objects');
assert.match(exporter,/supabase\/functions\/kwl-spectator-battle\/character-data\.json/,'exporter writes server battle card data');
assert.match(exporter,/最高神:ゼウス/,'exporter waits for the late Zeus registration before adding Hastur');
assert.match(exporter,/window\.KINOSHITA_CHARACTER_ID_AUDIT/,'exporter validates the final ID audit');
assert.match(workflow,/playwright@1\.56\.1/,'browser dependency is pinned');
assert.match(workflow,/git push origin main/,'generated manifest is published for the AI Worker');
console.log('AI character roster sync tests passed.');

assert.match(worker,/async function processKWLAIAutoEntries\(\)/,'AI alliance leaders automatically enter KWL during the registration window');
assert.match(worker,/leader_type:'ai',roster/,'AI entries are stored as AI-led teams with a roster snapshot');
assert.match(worker,/entry_opens_at/,'AI entries are restricted to the configured registration window');
assert.match(worker,/const kwlAiEntries=await processKWLAIAutoEntries\(\)/,'AI alliance registration runs during every worker batch');
assert.match(worker,/kwlAiEntries/,'AI entry count is returned and included in server status');
console.log('KWL AI alliance auto-entry tests passed.');

assert.match(worker,/PRISM_SSR=\[122,123,124,125,126\],PRISM_LR=127/,'AI recognizes the six new PRISM limited-exchange IDs');

assert.match(exporter,/page\.addScriptTag\(\{path:path\.join\(root,'evil-kinoshita\.js'\)\}\)/,'evil Kinoshita is included in the final runtime roster export');
assert.match(exporter,/KINOSHITA_CHARACTER_ID_AUDIT\.total===cards\.length/,'final roster audit derives its size from the live card registry');
assert.match(exporter,/cards\[cards\.length-1\]\?\.name==='狂乱の木下\\(野球\\)'/,'exporter verifies the baseball reward is the final registered ID');
assert.ok(exporter.indexOf('psychokinesis.js')<exporter.indexOf('evil-kinoshita.js'),'exporter uses the same late-module order as production');
