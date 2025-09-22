const IORedis = require('ioredis');
const axios = require('axios');
const redis = new IORedis(process.env.REDIS_URL || 'redis://localhost:6379');
const KEY = 'click_events';
async function run(){
  console.log('Worker started');
  while(true){
    const res = await redis.brpop(KEY, 5).catch(()=>null);
    if(!res){ await new Promise(r=>setTimeout(r,100)); continue; }
    const events = [JSON.parse(res[1])];
    for(let i=0;i<49;i++){ const r = await redis.rpop(KEY); if(!r) break; events.push(JSON.parse(r)); }
    const agg = {};
    for(const e of events){ agg[e.linkId] = (agg[e.linkId]||0) + 1; }
    try{
      if(process.env.BACKEND_API){
        await axios.post(process.env.BACKEND_API, { agg }, { headers: { 'x-worker-token': process.env.WORKER_TOKEN || '' } });
        console.log('Posted agg', agg);
      } else {
        console.log('No BACKEND_API configured. agg=', agg);
      }
    }catch(err){ console.error('Error posting to backend', err.message); }
  }
}
run().catch(err=>{ console.error('Worker error', err); process.exit(1); });
