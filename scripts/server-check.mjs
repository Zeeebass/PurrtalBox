import { spawn } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';

const base = 'http://localhost:3109';
const next = 'node_modules/next/dist/bin/next';
const targets = ['yuumi', 'morgana', 'lux', 'zilean'];
const tokens = Object.fromEntries(targets.map(c => [c, randomBytes(32).toString('hex')]));
let child;
async function start(preview) {
  child = spawn(process.execPath, [next, 'start', '--port', '3109'], {
    windowsHide: true, stdio: 'pipe',
    env: { ...process.env, NODE_ENV: 'production', SUPABASE_URL: '', SUPABASE_SERVICE_ROLE_KEY: '', VERCEL: '',
      PURRTAL_LOCAL_PREVIEW: preview ? '1' : '', ZILEAN_YUUMI_COUNT: '34', ...Object.fromEntries(targets.map(c => [`NFC_TOKEN_${c.toUpperCase()}`, tokens[c]])) }
  });
  let ready = false;
  child.stdout.on('data', d => { if(d.toString().includes('Ready')) ready = true; });
  child.stderr.on('data', d => process.stderr.write(d));
  for(let i=0;i<100;i++) { if(ready) return; if(child.exitCode !== null) throw Error('Server exited'); await new Promise(r=>setTimeout(r,100)); }
  throw Error('Server failed to start');
}
async function stop() { if(child && child.exitCode === null) { child.kill(); await new Promise(r=>child.once('exit',r)); } }
async function post(route,data,origin=base) {
  return fetch(base+route,{method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},body:JSON.stringify(data)});
}
try {
  await start(false);
  assert.equal((await fetch(base+'/api/state')).status,503,'Unconfigured production must refuse preview');
  assert.equal((await post('/api/debug',{action:'reset'})).status,403,'Production debug must be disabled');
  await stop();
  await start(true);
  assert.equal((await post('/api/debug',{action:'reset'})).status,200);
  assert.equal((await post('/api/finish',{})).status,409);
  assert.equal((await post('/api/answer',{answer:'34'})).status,409,'Zilean answer must wait for the secret portal');
  assert.equal((await post('/api/tap/zilean',{token:tokens.zilean})).status,409);
  assert.equal((await post('/api/tap/yuumi',{token:tokens.morgana})).status,403,'Tokens must match champion');
  assert.equal((await post('/api/tap/yuumi',{token:tokens.yuumi},'https://wrong.example')).status,403);
  const html=await (await fetch(base+'/tap/yuumi?token='+tokens.yuumi)).text();
  assert.equal((await (await fetch(base+'/api/state')).json()).completed.yuumi,false,'GET must not write');
  // Next includes the requested URL in Flight data; the token in that URL is
  // already known to this visitor. Other tags' server-only secrets must not leak.
  for (const c of ['morgana', 'lux', 'zilean']) assert.ok(!html.includes(tokens[c]), 'Other NFC token mappings must not be rendered');
  assert.equal((await post('/api/tap/morgana',{token:tokens.morgana})).status,409,'Morgana must wait for Yuumi');
  assert.equal((await post('/api/tap/lux',{token:tokens.lux})).status,409,'Lux must wait for Morgana');
  for (const c of targets.slice(0,3)) assert.equal((await post('/api/tap/'+c,{token:tokens[c]})).status,200,`Ordered ${c} scan should succeed`);
  let state=await (await fetch(base+'/api/state')).json();
  assert.ok(Object.values(state.completed).every(Boolean),'No completion lost to concurrency');
  assert.equal(state.secretUnlocked,false);
  assert.equal((await post('/api/tap/yuumi',{token:tokens.yuumi})).status,200,'Duplicate tap idempotent');
  assert.equal((await post('/api/tap/zilean',{token:tokens.zilean})).status,200);
  assert.equal((await post('/api/finish',{})).status,409,'Finale must wait for Zilean answer');
  assert.equal((await post('/api/answer',{answer:'33'})).status,422,'Wrong Yuumi count must be rejected');
  assert.equal((await post('/api/answer',{answer:'34'})).status,200,'Configured Yuumi count should unlock the dialogue');
  assert.equal((await post('/api/finish',{})).status,200);
  state=await (await fetch(base+'/api/state')).json();
  assert.equal(state.zileanAnswered,true);
  assert.equal(state.finished,true);
  await post('/api/debug',{action:'reset'});
  await fs.mkdir('.impeccable/review',{recursive:true});
  await fs.writeFile('.impeccable/review/server-results.json',JSON.stringify({passed:true,checks:['production refuses missing configuration','production debug disabled','finale prerequisites','early Morgana and Lux rejected','early Zilean rejected','early Zilean answer rejected','token champion binding','cross-origin rejected','GET read-only','other token mappings absent from rendered HTML','ordered scans persist','duplicate scan idempotent','valid Zilean unlocks','wrong Zilean answer rejected','configured Zilean answer persists','final dialogue persists'],note:'Positive NFC tests use ephemeral random tokens and local preview storage. Live Supabase remains unconfigured.'},null,2));
  console.log('Production guards and valid NFC API flow passed (ephemeral local tokens).');
} finally { await stop(); }
