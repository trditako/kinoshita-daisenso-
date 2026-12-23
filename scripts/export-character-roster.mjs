import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { chromium } from 'playwright';

const root=process.cwd();
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.css':'text/css; charset=utf-8','.png':'image/png','.svg':'image/svg+xml'};
const server=http.createServer((req,res)=>{
  const pathname=decodeURIComponent(new URL(req.url||'/', 'http://127.0.0.1').pathname);
  const target=path.resolve(root,'.'+(pathname==='/'?'/index.html':pathname));
  if(target!==root&&!target.startsWith(root+path.sep)){res.writeHead(403);res.end();return;}
  if(!fs.existsSync(target)||!fs.statSync(target).isFile()){res.writeHead(404);res.end();return;}
  res.setHeader('Content-Type',mime[path.extname(target)]||'application/octet-stream');
  fs.createReadStream(target).pipe(res);
});
await new Promise(resolve=>server.listen(4173,'127.0.0.1',resolve));
let browser;
try{
  browser=await chromium.launch({headless:true});
  const context=await browser.newContext({serviceWorkers:'block'});
  const page=await context.newPage();
  const browserErrors=[];
  page.on('pageerror',error=>browserErrors.push(String(error.stack||error)));
  page.on('console',message=>{if(message.type()==='error')browserErrors.push(message.text());});
  page.setDefaultTimeout(45000);
  await page.goto('http://127.0.0.1:4173/index.html',{waitUntil:'domcontentloaded',timeout:45000});
  await page.waitForFunction(()=>typeof cards!=='undefined'&&Array.isArray(cards)&&cards.some(c=>c&&c.name==='最高神:ゼウス'),null,{timeout:45000});
  await page.addScriptTag({path:path.join(root,'hastur.js')});
  await page.addScriptTag({path:path.join(root,'prism.js')});
  await page.addScriptTag({path:path.join(root,'psychokinesis.js')});
  await page.addScriptTag({path:path.join(root,'evil-kinoshita.js')});
  await page.addScriptTag({path:path.join(root,'santa-kinoshita.js')});
  try {
  await page.waitForFunction(()=>Array.isArray(window.KINOSHITA_CHARACTER_ROSTER)&&window.KINOSHITA_CHARACTER_ID_AUDIT?.phase==='final-runtime-roster'&&window.KINOSHITA_CHARACTER_ID_AUDIT.total===cards.length&&cards.some(c=>c&&c.name==='悪の木下')&&cards[cards.length-1]?.name==='サンタ木下',null,{timeout:15000});
  } catch(error) {
    const state=await page.evaluate(()=>({cards:typeof cards==='undefined'?null:cards.length,last:typeof cards==='undefined'?null:cards[cards.length-1]?.name,hasAudit:!!window.KINOSHITA_CHARACTER_ID_AUDIT,audit:window.KINOSHITA_CHARACTER_ID_AUDIT?{phase:window.KINOSHITA_CHARACTER_ID_AUDIT.phase,total:window.KINOSHITA_CHARACTER_ID_AUDIT.total}:null,hasEvil:typeof cards!=='undefined'&&cards.some(c=>c?.name==='悪の木下')}));
    throw new Error('Runtime roster wait failed: '+JSON.stringify({state,browserErrors})+'; '+error);
  }
  const baseballStageAudit=await page.evaluate(()=>{
    const stage=eventStages.find(item=>item?.name==='狂乱の木下(野球)降臨');
    const boss=enemyTypes['狂乱の木下(野球)'];
    const card=cards.find(item=>item?.name==='狂乱の木下(野球)');
    const multipliers=[...(stage?.schedule||[]),...(stage?.repeatSpawns||[])].map(item=>Number(item.mult));
    return {
      stage:!!stage,
      boss:!!boss&&boss.hp===23000000&&boss.atk===36600&&boss.range===160,
      ally:!!card&&card.hp===85000&&card.atk===16600&&card.id===130,
      newest:cards[cards.length-1]?.name==='サンタ木下',
      startsAtZero:stage?.schedule?.some(item=>item.t===0&&item.enemy==='狂乱の木下(野球)'&&item.mult===1&&item.fixedMultiplier===true),
      multipliersWithin1000:multipliers.length===21&&multipliers.every(value=>Number.isFinite(value)&&value<=10)
    };
  });
  if(!baseballStageAudit.stage||!baseballStageAudit.boss||!baseballStageAudit.ally||!baseballStageAudit.newest||!baseballStageAudit.startsAtZero||!baseballStageAudit.multipliersWithin1000)throw new Error('Crazy Baseball Kinoshita browser stage audit failed: '+JSON.stringify(baseballStageAudit));
  console.log('Crazy Baseball Kinoshita browser stage audit passed: '+JSON.stringify(baseballStageAudit));
  const audit=await page.evaluate(()=>window.KINOSHITA_CHARACTER_ID_AUDIT);
  const runtimeCards=await page.evaluate(()=>cards.map((card,id)=>card?{...card,id}:null));
  if(!audit||!Array.isArray(audit.roster)||audit.total!==audit.roster.length||!audit.idsAligned)throw new Error('Runtime character roster audit is inconsistent');
  if(audit.roster.some((c,i)=>!c||c.id!==i||!c.name))throw new Error('Character roster contains an unregistered or misaligned ID');
  if(!Array.isArray(runtimeCards)||runtimeCards.length!==audit.total||runtimeCards.some((card,id)=>!card||card.id!==id||!card.name))throw new Error('Runtime battle character data contains an unregistered or misaligned ID');
  const eventRewards=audit.roster.filter(c=>c.rewardStage).map(c=>({id:c.id,name:c.name,stageName:c.rewardStage}));
  const manifest={schemaVersion:1,sourceCommit:process.env.GITHUB_SHA||null,generatedAt:new Date().toISOString(),count:audit.total,characters:audit.roster,eventRewards};
  fs.writeFileSync(path.join(root,'character-roster.json'),JSON.stringify(manifest,null,2)+'\n');
  fs.writeFileSync(path.join(root,'supabase/functions/kwl-spectator-battle/character-data.json'),JSON.stringify(runtimeCards,null,2)+'\n');
  console.log('Character roster exported: '+manifest.count+' cards; final IDs: '+JSON.stringify(manifest.characters.slice(-6)));
}finally{
  if(browser)await browser.close();
  await new Promise(resolve=>server.close(resolve));
}
