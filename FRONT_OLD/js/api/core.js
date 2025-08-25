
function genUUID(){ return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,function(c){const r=Math.random()*16|0,v=c==='x'?r:(r&0x3|0x8);return v.toString(16);}); }
const UsedTokens = { list: JSON.parse(localStorage.getItem('used_tokens')||'[]'),
  add(tok){ this.list.push({tok,ts:Date.now()}); this.list=this.list.slice(-500); localStorage.setItem('used_tokens',JSON.stringify(this.list)); },
  has(tok){ return this.list.some(x=>x.tok===tok); } };

const Http = {
  async request(base, path, {method='GET', body=null, idempotent=false, auth=true}={}){
    const url = base + path;
    const headers={'Accept':'application/json','Content-Type':'application/json'};
    let tok=null;
    if (auth){
      const a=JSON.parse(localStorage.getItem('auth')||'null');
      if(a?.access_token) headers['Authorization']='Bearer '+a.access_token;
    }
    if (idempotent){ tok = genUUID(); if(UsedTokens.has(tok)) throw new Error('duplicate'); headers[CONFIG.IDEMP_HEADER]=tok; }
    const t0 = performance.now();
    const res = await fetch(url, {method, headers, body: body? JSON.stringify(body): null});
    const t1 = performance.now();
    localStorage.setItem('api_latency', Math.round(t1-t0));
    localStorage.setItem('api_online', String(res.ok));
    updateSidebarStatus?.();
    renderHeader?.({title: $('#pageTitle').text()});
    const txt = await res.text();
    let data=null; try{ data = txt? JSON.parse(txt): null;}catch(e){ data = txt; }
    if(!res.ok){ if (idempotent && tok) UsedTokens.add(tok); throw new Error(data?.error||data?.message||res.status+' '+res.statusText); }
    if (idempotent && tok) UsedTokens.add(tok);
    return data;
  }
};
