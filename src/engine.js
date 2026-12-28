(function(){
'use strict';
/* ---------- 小工具 ---------- */
const $=(s,e)=>(e||document).querySelector(s);
const $$=(s,e)=>Array.from((e||document).querySelectorAll(s));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const pick=(a,n)=>shuffle(a).slice(0,n);
const reEsc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const EXAM_DAY=new Date('2026-12-27T00:00:00+08:00');
const IMG=n=>'img/'+n+'.png';

/* ---------- 資料索引 ---------- */

/* ---------- 西文數字 ---------- */
const NU=['cero','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez','once','doce','trece','catorce','quince','dieciséis','diecisiete','dieciocho','diecinueve','veinte','veintiuno','veintidós','veintitrés','veinticuatro','veinticinco','veintiséis','veintisiete','veintiocho','veintinueve'];
const NT={3:'treinta',4:'cuarenta',5:'cincuenta',6:'sesenta',7:'setenta',8:'ochenta',9:'noventa'};
const NH={1:'ciento',2:'doscientos',3:'trescientos',4:'cuatrocientos',5:'quinientos',6:'seiscientos',7:'setecientos',8:'ochocientos',9:'novecientos'};
function numToEs(n){n=+n;if(n<30)return NU[n];if(n<100){const t=Math.floor(n/10),u=n%10;return NT[t]+(u?' y '+NU[u]:'');}
  if(n===100)return 'cien';if(n<1000){const h=Math.floor(n/100),r=n%100;return NH[h]+(r?' '+numToEs(r):'');}
  if(n<2000)return 'mil'+(n%1000?' '+numToEs(n%1000):'');return numToEs(Math.floor(n/1000))+' mil'+(n%1000?' '+numToEs(n%1000):'');}
function phoneToEs(str){return str.replace(/\d+(?:[ -]\d+)*/g,run=>run.split(/[ -]/).map(g=>/^0/.test(g)&&g.length>1?g.split('').map(d=>NU[+d]).join(' '):numToEs(+g)).join(', '));}
const segById={},catById={},itemByKey={};
CATS.forEach(c=>catById[c.id]=c);
SEGS.forEach(s=>{segById[s.id]=s;s.lesson=catById[s.cat].lesson;s.items.forEach((it,i)=>{it.seg=s.id;it.i=i;it.key=s.id+'#'+i;itemByKey[it.key]=it;});});
/* 不考：岳父母、女婿、媳婦（老師還沒教）。先編好 key 再拿掉，其他題目的 key 不會跑掉 */
const EXCL=new Set(['suegro','suegra','suegros','yerno','nuera','yernos','nueras']);
SEGS.forEach(s=>{s.items=s.items.filter(it=>{if(it.k==='w'&&EXCL.has(it.es)){delete itemByKey[it.key];return false;}return true;});});
/* 疑問詞總表：只給文法題區用，不放進學習區 */
/* 12/28：閱讀短文多出的是非題 */try{READ.forEach(R=>{const add=(GEN_RQ||{})[R.title];if(add)add.forEach(q=>R.qs.push(q));});}catch(_){}
[QASEG,GENSEG].forEach(S=>{segById[S.id]=S;S.items.forEach((it,i)=>{it.seg=S.id;it.i=i;it.key=S.id+'#'+i;itemByKey[it.key]=it;});});
segById[QWSEG.id]=QWSEG;QWSEG.items.forEach((it,i)=>{it.seg=QWSEG.id;it.i=i;it.key=QWSEG.id+'#'+i;itemByKey[it.key]=it;});
// 電話號碼句：數字改成西文字，讓她練拼數字（原本的數字放在備註）
SEGS.forEach(sg=>sg.items.forEach(it=>{if(it.k==='s'&&!it.keepNum&&/\d{3,}/.test(it.es||'')&&/(tel[eé]fono|m[oó]vil|n[uú]mero|fijo)/i.test(it.es)){it.phone=true;it.n=(it.n?it.n+'；':'')+'數字：'+it.es;it.es=phoneToEs(it.es);if(it.blank&&/\d/.test(it.blank))it.blank='';}}));
const ALLW=[],ALLS=[];
SEGS.forEach(s=>s.items.forEach(it=>{if(it.k==='w')ALLW.push(it);else if(it.k==='s')ALLS.push(it);}));
const ORDER=SEGS.filter(s=>s.lesson>=3).map(s=>s.id);

/* ---------- 文字處理 ---------- */
function expand(es){ // 把 médico/a、estar jubilado/a 展開成所有可接受寫法
  if(/\([^)]*\)/.test(es)){const a=es.replace(/\s*\([^)]*\)\s*/g,m=>/^\s/.test(m)&&/\s$/.test(m)?' ':'').replace(/\s+([?!.,])/g,'$1').trim(),b=es.replace(/[()]/g,'');return Array.from(new Set(expand(a).concat(expand(b))));}
  const words=es.split(' ');
  let outs=[''];
  words.forEach(w=>{
    let vars=[w];
    if(w.includes('/')&&!/^[\/]|[\/]$/.test(w)){
      const p=w.split('/'); const base=p[0]; vars=[base];
      p.slice(1).forEach(r=>{ if(r==='a'&&base.length>2&&/[^aeiouáéíóú]$/i.test(base)) vars.push(base+'a'); else if(r.length<=2) vars.push(base.slice(0,base.length-r.length)+r); else vars.push(r); });
      if(p.length>1&&p.slice(1).every(r=>r.length<=2)&&base) {}
    }
    const next=[];
    outs.forEach(o=>vars.forEach(v=>next.push((o?o+' ':'')+v)));
    outs=next.slice(0,16);
  });
  return Array.from(new Set(outs));
}
const plain=es=>expand(es)[0].replace(/[()]/g,'');
const SUBJ=/^(yo|tú|él|ella|usted|nosotros|nosotras|vosotros|vosotras|ellos|ellas|ustedes) /;
/* 意思一樣的寫法也算對：主詞（yo、tú…）寫不寫都可以 */
function sameAns(a,v){a=norm(a);v=norm(v);if(a===v)return true;const sa=a.replace(SUBJ,''),sv=v.replace(SUBJ,'');if(!((sa!==a||sv!==v)&&sa===sv&&sa.length>0))return false;
  const pr=(sa!==a?a:v).split(' ')[0],vb=(sa.split(' ').find(w=>!/^(me|te|se|nos|os|no|lo|la|le)$/.test(w))||'');
  const end={yo:/(o|oy)$/,'tú':/(s)$/,'él':/[ae]$/,ella:/[ae]$/,usted:/[ae]$/,nosotros:/mos$/,nosotras:/mos$/,vosotros:/is$/,vosotras:/is$/,ellos:/n$/,ellas:/n$/,ustedes:/n$/}[pr];
  return !!end&&end.test(vb);}
/* 12/27 21:52：一句話有兩種都對的說法時，打字題和句子重組都要收
   1) nuevo／nueva 放名詞前或後都可以（La nueva secretaria.＝La secretaria nueva.）；固定說法不換：año nuevo（新年）、Nueva York
   2) 意思一樣的問句：問年齡、工作、名字、姓（¿Cuántos años tienes?＝¿Qué edad tienes?＝¿Cuál es tu edad?） */
const NUEV=new Set(['nuevo','nueva','nuevos','nuevas']);const isPunc=t=>/^[¿?¡!.,;:…]+$/.test(t);
function capLike(src,w){return /^[A-ZÁÉÍÓÚÑ]/.test(src)?w.charAt(0).toUpperCase()+w.slice(1):w.charAt(0).toLowerCase()+w.slice(1);}
function adjSwaps(T){/* T：字的陣列（標點可以黏在字上或單獨一格），回傳換過位置的版本 */
  const out=[];const core=t=>t.replace(/^[¿¡]+|[?!.,;:…]+$/g,'');
  for(let i=0;i<T.length;i++){const w=core(T[i]).toLowerCase();if(!NUEV.has(w))continue;if(i>0&&/^año$/i.test(core(T[i-1])))continue;
    for(const j of [i+1,i-1]){if(j<0||j>=T.length||isPunc(T[j]))continue;const o=core(T[j]);if(!o||/^(año|york)$/i.test(o)||/^[A-ZÁÉÍÓÚÑ]/.test(o)&&j!==0&&i!==0)continue;
      const lw=deacc(o.toLowerCase());if(/\d/.test(lw)||/^形容詞/.test(DICT[o]||DICT[o.toLowerCase()]||'')||/^(un|una|unos|unas|el|la|los|las|mi|tu|su|muy|es|son|esta|este|y|de|que)$/.test(lw)||(FORMS()[lw]&&FORMS()[lw].inf))continue;
      const a=Math.min(i,j),b=Math.max(i,j);const A=T.slice();const ca=core(T[a]),cb=core(T[b]);
      A[a]=T[a].replace(ca,capLike(ca,cb));A[b]=T[b].replace(cb,a===0?cb.toLowerCase():capLike(cb,ca));if(a===0)A[b]=T[b].replace(cb,ca.toLowerCase());out.push(A);}}
  return out;}
const QFAM=[[/^¿(cuántos años tiene|qué edad tiene) (.+)\?$/i,['¿Cuántos años tiene $X?','¿Qué edad tiene $X?','¿Cuál es la edad de $X?']],[/^¿cuál es la edad de (.+)\?$/i,['¿Cuántos años tiene $X?','¿Qué edad tiene $X?','¿Cuál es la edad de $X?']],
  [/^¿(cuántos años tienes|qué edad tienes|cuál es tu edad)\?$/i,['¿Cuántos años tienes?','¿Qué edad tienes?','¿Cuál es tu edad?']],
  [/^¿(en qué trabajas|a qué te dedicas)\?$/i,['¿Qué haces?','¿En qué trabajas?','¿A qué te dedicas?']],
  [/^¿(qué hace|en qué trabaja|a qué se dedica) (.+)\?$/i,['¿Qué hace $X?','¿En qué trabaja $X?','¿A qué se dedica $X?']],
  [/^¿(cómo te llamas|cuál es tu nombre)\?$/i,['¿Cómo te llamas?','¿Cuál es tu nombre?']],
  [/^¿(cómo te apellidas|cuál es tu apellido|qué apellido tienes)\?$/i,['¿Cómo te apellidas?','¿Cuál es tu apellido?','¿Qué apellido tienes?']]];
function eqForms(es){const r=[];const t=String(es).trim();
  adjSwaps(t.split(/\s+/)).forEach(A=>r.push(A.join(' ')));
  for(const [re,L] of QFAM){const m=t.match(re);if(m){const X=m.length>2?m[2]:(m[1]&&!/^(cuántos|qué|cuál|cómo|en|a)/i.test(m[1])?m[1]:'');L.forEach(f=>{const v=f.replace('$X',X);if(v!==t&&r.indexOf(v)<0)r.push(v);});break;}}
  return r;}
const norm=s=>String(s).normalize('NFC').replace(/[\u200b-\u200d\ufeff]/g,'').replace(/\u00a0/g,' ').trim().toLowerCase().replace(/[¿?¡!.,;:“”"«»…]/g,'').replace(/\s+/g,' ').trim();
const tok=s=>s.split(/\s+/).filter(Boolean);
const tokKey=t=>t.toLowerCase().replace(/[¿?¡!.,;:“”"«»…]/g,'');
function blankRe(b){return new RegExp('(^|[^\\p{L}])('+reEsc(b)+')(?=$|[^\\p{L}])','iu');}
function blankSentence(it){const m=it.es.match(blankRe(it.blank)); if(!m)return null; return it.es.replace(blankRe(it.blank),(a,p)=>p+'＿＿＿');}

/* ---------- 能出哪些題型 ---------- */
const teachOnly=it=>/^（/.test(it.zh);
const isPhone=it=>!!(it&&it.phone);
const isExample=it=>/^（(範例|例)/.test(it.zh||''); // 範例信箱、帳號、電話號碼這類：只看不練
let _ph=null;function phoneKeep(it){if(!_ph){_ph=new Set();SEGS.forEach(sg=>sg.items.forEach(x=>{if(isPhone(x)&&_ph.size<2)_ph.add(x);}));}return _ph.has(it);}
function sTypes(it){
  const t=[]; if(it.k!=='s')return t;
  const n=tok(it.es).length;
  if(it.blank&&blankRe(it.blank).test(it.es)){let ok=true;try{ok=!!classify(it);}catch(e){}if(ok)t.push('cloze');}
  if(teachOnly(it))return t;
  if(!/…/.test(it.es)&&!/…/.test(it.disp)){
    if(n>=3&&n<=11)t.push('order');
    if(n>=2&&n<=8)t.push('trans');
  }
  if(!/…/.test(it.es))t.push('mc_s');
  return t;
}
function wTypes(it){return it.k==='w'?['es_zh','zh_es','hear_zh','listen']:[];}
/* 單字題比例（12/25 16:12 改）：聽音選字只留 5%，新增「聽音選意思」約 28% */
const WW={es_zh:.335,zh_es:.335,hear_zh:.28,listen:.05};
function wPick(ts,W){W=W||WW;const tot=ts.reduce((a,t)=>a+(W[t]||0),0);if(!(tot>0))return pick(ts,1)[0];let r=Math.random()*tot;for(const t of ts){r-=(W[t]||0);if(r<=0)return t;}return ts[ts.length-1];}
function types(it){if(isPhone(it))return ['mc_s','order'];return it.k==='g'?['gq']:(it.k==='w'?wTypes(it):sTypes(it));}
const quizzable=it=>it.k!=='n'&&it.k!=='r'&&types(it).length>0;

/* ---------- 狀態與雲端存檔 ---------- */
const LS='cinna-es-v1';
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
const defState=()=>({v:1,ts:0,cleared:{},zones:{},boss:{won:false,final:false,tries:0},wrong:{},day:{d:today(),wb:false,ticket:false},auto:true,resume:null,stats:{a:0,c:0}});
let st=(function(){let loc=null;try{const j=JSON.parse(localStorage.getItem(LS));if(j&&j.v===1)loc=j;}catch(e){}
  /* progress.js 帶來的 Claude 版進度。12/27 修：不看時間，看內容——
     progress.js 裡有學完的小段是這台瀏覽器沒有的，就把兩邊合起來（學完的、錯題、單字都取聯集），什麼都不丟。 */
  const seed=window.SWC_SEED;
  if(seed&&seed.v===1){
    const lc=(loc&&loc.cleared)||{};const behind=Object.keys(seed.cleared||{}).some(k=>!lc[k]);
    /* 12/28：progress.js 換了新的一份（ts 比上次套用的新），也要合併一次，不然答對率這種新欄位帶不過來 */
    let applied=0;try{applied=+localStorage.getItem(LS+'-seed')||0;}catch(e){}
    const newer=(seed.ts||0)>applied;
    if(!loc||behind||newer){
      const m=JSON.parse(JSON.stringify(seed));
      if(loc){['cleared','wrong','vocab','zones','zseen','weak','wk','tz','xSeen','wkSeen','zlv'].forEach(f=>{const a=loc[f];if(a&&typeof a==='object'){m[f]=m[f]||{};Object.keys(a).forEach(k=>{if(!(k in m[f]))m[f][k]=a[k];});}});
        /* 答對率：同一格兩邊都有，留做比較多題的那一份 */
        const la=loc.acc||{};m.acc=m.acc||{};Object.keys(la).forEach(k=>{const x=la[k],y=m.acc[k];if(!y||(x&&x.n>y.n))m.acc[k]=x;});
        m.ts=Math.max(seed.ts||0,loc.ts||0);}
      try{localStorage.setItem(LS+'-seed',String(seed.ts));localStorage.setItem(LS,JSON.stringify(m));}catch(e){}
      return Object.assign(defState(),m);}}
  return loc?Object.assign(defState(),loc):defState();})();
if(st.day.d!==today())st.day={d:today(),wb:false,ticket:false};
function purgeGone(){try{Object.keys(st.wrong||{}).forEach(k=>{const e=st.wrong[k];if(e&&e.k==='i'&&!itemByKey[e.key])delete st.wrong[k];});}catch(_){}}
purgeGone();
let cloud=null,saveT=null;
/* 空白進度（還沒學任何東西）——絕對不能拿它蓋掉雲端有內容的進度（12/26 事故後加） */
function isBlank(o){o=o||{};const n=x=>Object.keys(x||{}).length;return !n(o.cleared)&&!n(o.wrong)&&!n(o.zones)&&!n(o.vocab)&&!n(o.zseen);}
let cloudHasData=false;
function saveLocal(){try{localStorage.setItem(LS,JSON.stringify(st));}catch(e){}}
function save(){st.ts=Date.now();try{localStorage.setItem(LS,JSON.stringify(st));}catch(e){}clearTimeout(saveT);saveT=setTimeout(pushCloud,1500);}
function pushCloud(){if(!cloud)return;if(isBlank(st)&&cloudHasData)return;try{cloud.set({json:JSON.stringify(st),ts:st.ts}).catch(()=>{});}catch(e){}}
/* 12/26 18:32：弱點的「答對」次數歸零一次（錯的留著），讓被藏起來的弱點重新出現 */
function weakReset(){if(st.wr1||isBlank(st))return;const W=st.weak||{};Object.keys(W).forEach(k=>{W[k].r=0;});st.wr1=1;save();}
async function initCloud(){
  try{
    if(typeof claude==='undefined')return;
    const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]);
    if(!db||!user)return;
    const id=await user.id(); if(!id)return;
    const ref=db.doc('data/users/'+id+'/state');
    const snap=await ref.get();
    cloud=ref;
    if(snap.exists){
      const d=snap.data();
      let o=null;try{o=d&&d.json?JSON.parse(d.json):null;}catch(e){}
      cloudHasData=!!(o&&!isBlank(o));
      if(isBlank(st)&&(!o||isBlank(o))&&typeof RESTORE!=='undefined'&&RESTORE&&!isBlank(RESTORE)){
        /* 本機、雲端都空白：用備份救回來，並寫回雲端 */
        st=Object.assign(defState(),JSON.parse(JSON.stringify(RESTORE)));st.ts=Date.now();
        if(st.day.d!==today())st.day={d:today(),wb:false,ticket:false};
        purgeGone();saveLocal();cloud=ref;cloudHasData=true;pushCloud();cloudOk=true;weakReset();wkInit();fixQ1();fixQ2();fixQ3();fixQ4();fixQ5();
        const b0=$('#cloud');if(b0)b0.innerHTML=ICO.cloud;if(cur==='home')go('home');return;
      }
      if(o&&(d.ts>st.ts||(isBlank(st)&&!isBlank(o)))){
        st=Object.assign(defState(),o);
        if(st.day.d!==today())st.day={d:today(),wb:false,ticket:false};
        purgeGone();
        try{localStorage.setItem(LS,JSON.stringify(st));}catch(e){}
        if(cur==='home')go('home');
      }else if(d&&d.ts<st.ts&&!(isBlank(st)&&cloudHasData))pushCloud();
    }else if(st.ts>0&&!isBlank(st))pushCloud();
    cloudOk=true; weakReset(); wkInit(); fixQ1(); fixQ2(); fixQ3(); fixQ4(); fixQ5(); const b=$('#cloud'); if(b)b.innerHTML=ICO.cloud;if(cur==='home')go('home');
  }catch(e){}
}
let cloudOk=false;

/* ---------- 發音 ---------- */
let ttsP=null,sayTok=0;
function initTts(){try{if(typeof claude==='undefined')return;claude.use('tts').then(t=>{ttsP=t||null;}).catch(()=>{});}catch(e){}}
const VK='cinna-voice';
let vpref=null;try{vpref=JSON.parse(localStorage.getItem(VK)||'null');}catch(e){}
function esVoices(){
  try{
    if(!('speechSynthesis' in window))return [];
    const good=/premium|enhanced|natural|neural|mónica|monica|paulina|jorge|juan|angélica|angelica|diego|marisol|google/i;
    const sc=v=>(/premium|enhanced|natural|neural/i.test(v.name)?30:0)+(good.test(v.name)?10:0)+(/^es[-_]ES/i.test(v.lang)?5:/^es[-_]MX/i.test(v.lang)?4:0)+(v.localService?1:0);
    return speechSynthesis.getVoices().filter(v=>/^es/i.test(v.lang)).sort((a,b)=>sc(b)-sc(a));
  }catch(e){return [];}
}
function pickVoice(){
  if(!vpref&&typeof st!=='undefined'&&st&&st.vpref)vpref=st.vpref;
  const vs=esVoices();
  if(vpref&&vpref.k==='dev'&&vpref.name){const f=vs.find(v=>v.name===vpref.name);if(f)return f;}
  return vs[0]||null;
}
function useClaude(){
  if(!vpref&&typeof st!=='undefined'&&st&&st.vpref)vpref=st.vpref;
  if(vpref&&vpref.k==='claude')return !!ttsP;
  if(vpref&&vpref.k==='dev'&&pickVoice())return false;
  return !!ttsP&&!pickVoice();
}
function webSay(text,done){
  try{
    if(!('speechSynthesis' in window)){done&&done();return;}
    speechSynthesis.cancel();
    const u=new SpeechSynthesisUtterance(text);
    const v=pickVoice();
    u.lang=v?v.lang:'es-ES';if(v)u.voice=v;u.rate=.8;u.pitch=1;
    u.onend=()=>done&&done();u.onerror=()=>done&&done();
    speechSynthesis.speak(u);
  }catch(e){done&&done();}
}
function clean(text){return String(text).replace(/\s*\/\s*/g,', ').replace(/[()]/g,' ').replace(/＿＿＿/g,'…');}
function say(text){
  text=clean(text);sayTok++;window.__lastSay=text;
  if(useClaude()){ttsP.speak(text,{language:'es',rate:.85}).catch(()=>webSay(text));}else webSay(text);
}
function sayAsync(text){
  return new Promise(res=>{
    text=clean(text);
    if(useClaude()){ttsP.speak(text,{language:'es',rate:.85}).then(res,()=>webSay(text,res));}else webSay(text,res);
  });
}
function voiceModal(){
  const vs=esVoices();
  const m=document.createElement('div');m.className='modal';
  const cur=pickVoice();
  let h='<div class="mbox vbox"><h3>Choose a voice</h3><p class="vh">點一個就會試聽，選到順耳的就好</p><div class="vlist">';
  vs.forEach((v,i)=>{const on=!useClaude()&&cur&&cur.name===v.name;h+='<button class="btn vbtn'+(on?' sel':'')+'" data-vd="'+i+'">'+esc(v.name)+' <small>'+esc(v.lang)+'</small></button>';});
  if(ttsP)h+='<button class="btn vbtn'+(useClaude()?' sel':'')+'" data-vc="1">Claude voice</button>';
  if(!vs.length&&!ttsP)h+='<p>這支手機找不到西班牙文聲音。到「設定 → 輔助使用 → 朗讀內容 → 聲音 → 西班牙文」下載一個，再回來。</p>';
  h+='</div><div class="mbtns"><button class="btn pri" data-vx="1">Done</button></div></div>';
  m.innerHTML=h;document.body.appendChild(m);
  const demo='Hola, me llamo Ana. Soy médica y trabajo en un hospital.';
  m.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;
    if(b.dataset.vx){m.remove();return;}
    if(b.dataset.vd!==undefined){const v=vs[+b.dataset.vd];vpref={k:'dev',name:v.name};}
    else if(b.dataset.vc){vpref={k:'claude'};}
    else return;
    try{localStorage.setItem(VK,JSON.stringify(vpref));}catch(_){}try{st.vpref=vpref;save();}catch(_){}
    m.querySelectorAll('.vbtn').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');
    say(demo);
  });
}
async function sayAll(texts,btn){
  const my=++sayTok; if(btn)btn.disabled=true;
  for(const t of texts){ if(my!==sayTok)break; await sayAsync(t); await new Promise(r=>setTimeout(r,250)); }
  if(btn)btn.disabled=false;
}

/* ---------- 錯題本 ---------- */
const wrongCount=()=>Object.keys(st.wrong).length;
function addWrong(d){try{const it=d.k==='i'&&itemByKey[d.key];if(it&&it.k==='w'){st.vocab=st.vocab||{};const v=st.vocab[it.key]=st.vocab[it.key]||{b:0,w:0,r:0};v.b=0;v.due=0;v.w++;}}catch(_){}const key=dKey(d);const e=st.wrong[key]||Object.assign({},d,{n:0});delete e.learn;delete e._re;e.n=0;e.ts=Date.now();st.wrong[key]=e;}
function dKey(d){return d.k==='x'?'x|'+d.id:d.k==='i'?'i|'+d.key:d.k==='tf'?'tf|'+d.i:'rd|'+d.p+'|'+d.q;}
function markRight(d){const key=dKey(d);const e=st.wrong[key];if(!e)return;e.n++;if(e.n>=3)delete st.wrong[key];}

/* ---------- 產生題目 ---------- */
function otherFirst(it){return tok(it.es)[0];}
/* ---- 相似選項：選項要長得像，才知道是真的懂 ---- */
const deacc=x=>String(x).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function lev(a,b){const m=a.length,n=b.length;let p=Array.from({length:n+1},(_,j)=>j);for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c;}return p[n];}
function simEs(a,b){a=deacc(plain(a));b=deacc(plain(b));return 1-lev(a,b)/(Math.max(a.length,b.length)||1);}
const zhCore=z=>zhN(String(z).replace(/[（(][^）)]*[）)]/g,''));
function closest(cands,score,keyOf,n){
  const sc=cands.map(c=>({c:c,s:score(c)})).sort((x,y)=>y.s-x.s);const seen=new Set(),top=[];
  for(const o of sc){const k=keyOf(o.c);if(seen.has(k))continue;seen.add(k);top.push(o.c);if(top.length>=n+2)break;}
  return pick(top.slice(0,n+1),n);
}
function wScore(it,w){let s=simEs(it.es,w.es)*3;if(w.pos===it.pos)s+=1.5;if(w.seg===it.seg)s+=1.2;else if(segById[w.seg].cat===segById[it.seg].cat)s+=.6;if(it.es.split(' ').length===w.es.split(' ').length)s+=.4;return s;}
/* 中文意思有重疊（例如 desear「希望、想要」和 querer「想要」）就不能同時當選項 */
const zhParts=z=>String(z).replace(/[（(][^）)]*[）)]/g,'').split(/[、，,／\/；;。\s]+|或/).map(x=>zhN(x).replace(/^(很|也)/,'').trim()).filter(x=>x.length>0); // 先切再正規化（zhN 會拿掉「、」）
function zhOverlap(a,b){const A=zhParts(a),B=zhParts(b);return A.some(x=>B.some(y=>x===y||(x.length>=2&&y.length>=2&&(x.indexOf(y)>=0||y.indexOf(x)>=0))));}
function pickApart(sorted,zhOf,n,base){const out=[],used=[base];for(const c of sorted){const z=zhOf(c);if(used.some(u=>zhOverlap(u,z)))continue;used.push(z);out.push(c);if(out.length>=n)break;}return out;}
/* 中文意思完全一樣的單字（jubilado／retirado 都是「退休的」）打字時互相算對 */
function synW(it){const z=zhN(it.zh);if(!z)return [];return ALLW.filter(w=>w!==it&&w.k==='w'&&w.es!==it.es&&zhN(w.zh)===z&&CLS(w.pos)===CLS(it.pos));}
function mcOpts(it,dir){
  const f=dir==='zh'?'zh':'es',g=f==='zh'?'es':'zh',ans=it[f];
  let pool=ALLW.filter(w=>w!==it&&w.es!==it.es&&w[f]!==ans&&!zhOverlap(w.zh,it.zh));
  const pc=pool.filter(w=>CLS(w.pos)===CLS(it.pos));if(pc.length>=3)pool=pc;
  const seenF=new Set([ans]),seenE=new Set([it.es]);const srt=pool.map(w=>({w:w,s:wScore(it,w)+Math.random()*.3})).sort((x,y)=>y.s-x.s).map(o=>o.w).filter(w=>{if(seenF.has(w[f])||seenE.has(w.es))return false;seenF.add(w[f]);seenE.add(w.es);return true;});
  const ds=pickApart(pick(srt.slice(0,6),6).concat(srt.slice(6)),w=>w.zh,3,it.zh);
  const all=shuffle([it].concat(ds));
  const o=all.map(w=>w[f]);
  return {opts:o,a:o.indexOf(ans),gloss:all.map(w=>w[g])};
}
function sScore(it,x){const A=new Set(tok(deacc(it.es))),B=new Set(tok(deacc(x.es)));let n=0;A.forEach(t=>{if(B.has(t))n++;});let s=n/(new Set([...A,...B]).size||1)*4;if(x.seg===it.seg)s+=1;s-=Math.abs(A.size-B.size)*.08;return s;}
function mcSOpts(it){
  const ok=x=>x!==it&&x.zh!==it.zh&&x.es!==it.es&&!teachOnly(x)&&!/…/.test(x.es);
  const zk=z=>String(z).replace(/[（(].*?[）)]|[，。？！、\s?!.,]/g,'');
  const srt=ALLS.filter(ok).map(x=>({x:x,s:sScore(it,x)+Math.random()*.2})).sort((a,b)=>b.s-a.s).map(o=>o.x);
  const ds=[],ue=new Set([deacc(norm(it.es))]),uz=new Set([zk(it.zh)]);
  /* 意思重疊的不能當錯的選項：中文一個包住另一個（生日快樂／祝你生日快樂），或西文同一組字只是順序不同（Feliz cumpleaños／Cumpleaños feliz） */
  const wset=e=>e.split(/\s+/).filter(Boolean).sort().join(' ');const zs=z=>z.replace(/^(祝你|祝您|我們大家)/,'').replace(/[在中了正著]/g,'');
  /* 12/27 13:29：意思一樣、說法不同的問句（問年齡、工作、名字、姓）算同一句，不能同時當選項 */
  const cq=e=>{e=' '+e+' ';const R=[[/ (cual es la edad de|cuantos anos tiene|que edad tiene) (.+) /,'edad $2'],[/ (cual es tu edad|cuantos anos tienes|que edad tienes) /,'edad tu'],
    [/ (que haces|en que trabajas|a que te dedicas) /,'trabajo tu'],[/ (que hace|en que trabaja|a que se dedica) (.+) /,'trabajo $2'],
    [/ (como te llamas|cual es tu nombre) /,'nombre tu'],[/ (como se llama|cual es el nombre de) (.+) /,'nombre $2'],
    [/ (como te apellidas|cual es tu apellido|que apellido tienes) /,'apellido tu']];
    for(const [r,t] of R){const m=e.match(r);if(m)return t.replace('$2',(m[2]||'').trim());}return '';};
  /* 12/27 17:01：只差一個主詞（yo、tú、él…）的句子意思一樣（Yo me llamo María.／Me llamo María.），不能同時當選項 */
  const nsub=es=>deacc(String(es).toLowerCase().replace(/[¿?¡!.,;:]/g,' ').split(/\s+/).filter(w=>w&&!SUBJW.has(w)).join(' '));const un=new Set([nsub(it.es)].concat(eqForms(it.es).map(nsub)));
  const near=(z,e)=>[...ue].some(u=>{const c=cq(u);return c&&c===cq(e);})||[...uz].some(u=>{const a=zs(u),b=zs(z);const m=Math.min(a.length,b.length);return a===b||(m>=3&&(a.includes(b)||b.includes(a)));})||[...ue].some(u=>wset(u)===wset(e));
  for(const x of srt){const e=deacc(norm(x.es)),z=zk(x.zh),n=nsub(x.es);if(ue.has(e)||uz.has(z)||un.has(n)||eqForms(x.es).some(f=>un.has(nsub(f)))||near(z,e))continue;ue.add(e);uz.add(z);un.add(n);eqForms(x.es).forEach(f=>un.add(nsub(f)));ds.push(x);if(ds.length>=3)break;}
  const all=shuffle([it].concat(ds));const o=all.map(x=>x.zh);
  return {opts:o,a:o.indexOf(it.zh),gloss:all.map(x=>x.es)};
}
/* 單字／動詞變化 → 中文意思（給填空選項看） */
let _fm=null;function FORMS(){if(_fm)return _fm;_fm={};
  ALLW.forEach(w=>{const v=w.es.trim();
    expand(v).forEach(x=>{const k=deacc(x);if(!_fm[k])_fm[k]={zh:w.zh};});
    if(/^v\./.test(w.pos)&&v.indexOf(' ')<0){const c=conj(v);if(c)c.forEach((r,i)=>{const b=r.base.split(' ').pop();const k=deacc(b);const e={zh:v+'（'+w.zh.replace(/（(.*?)）/,'，$1')+'）的「'+PERS[i]+'」形',inf:v,i:i,all:c.map(y=>y.base.split(' ').pop())};
      if(!_fm[k]||!_fm[k].inf)_fm[k]=e;else if(/se$/.test(_fm[k].inf)!==/se$/.test(v)&&!_fm[k].alt)_fm[k].alt=e;});}
  });return _fm;}
function glossOf(w){const e=FORMS()[deacc(w)];return e?e.zh:'';}
let _nm=null;function NOUNS(){if(_nm)return _nm;_nm={};ALLW.forEach(w=>{if(/^n\./.test(w.pos||''))expand(w.es).forEach(x=>{const k=deacc(x);if(!_nm[k])_nm[k]={zh:w.zh,pos:w.pos};});});return _nm;}
const DETS=new Set(['el','la','los','las','un','una','unos','unas','mi','mis','tu','tus','su','sus','este','esta','estos','estas','ese','esa','nuestro','nuestra','del','al']);
const CLOSED=[
 {el:'the（陽性單數，特定的）',la:'the（陰性單數，特定的）',los:'the（陽性複數，特定的）',las:'the（陰性複數，特定的）',un:'一個（陽性，第一次提到）',una:'一個（陰性，第一次提到）',unos:'一些（陽性複數，第一次提到）',unas:'一些（陰性複數，第一次提到）'},
 {mi:'我的',tu:'你的',su:'他的／她的／您的',mis:'我的（複數名詞）',tus:'你的（複數名詞）',sus:'他的／她的（複數名詞）'},
 {'qué':'什麼','cómo':'怎麼、如何','dónde':'哪裡','cuándo':'什麼時候','cuánto':'多少（陽性單數）','cuánta':'多少（陰性單數）','cuántos':'多少（陽性複數）','cuántas':'多少（陰性複數）','quién':'誰','quiénes':'誰（複數）','cuál':'哪一個'},
 {a:'到、給、對',de:'的、從',en:'在',con:'和、加',sin:'沒有',hasta:'直到',por:'因為、經過',para:'為了、給'},
 {yo:'我','tú':'你','él':'他',ella:'她',usted:'您',nosotros:'我們',vosotros:'你們',ellos:'他們',ellas:'她們'},
 {me:'我（我自己／讓我）',te:'你（你自己／讓你）',se:'他／她／您自己',nos:'我們（自己）',os:'你們（自己）'},
 {este:'這個（陽性）',esta:'這個（陰性）',esto:'這個（不知道是什麼）',estos:'這些（陽性）',estas:'這些（陰性）'}];
const EXTRA=[{y:'和',o:'或',pero:'但是',porque:'因為'},{'sí':'是、對',no:'不、沒有','también':'也',tampoco:'也不'},{hoy:'今天',ahora:'現在','mañana':'明天',luego:'待會',ayer:'昨天',siempre:'總是',pronto:'很快'},{'aquí':'這裡','allí':'那裡','ahí':'那邊',cerca:'近',lejos:'遠'},{muy:'很',mucho:'很多、很',poco:'很少',bien:'好（副詞）',mal:'不好（副詞）'}];
const CLS=pos=>{pos=(pos||'').trim();if(/^v/.test(pos))return 'v';if(/^n\./.test(pos))return 'n';if(/^adj/.test(pos))return 'adj';if(/^num/.test(pos))return 'num';if(/^art/.test(pos))return 'art';if(/^pron/.test(pos))return 'pron';return 'o';};
const CLSN={n:'名詞',adj:'形容詞',num:'數字',art:'冠詞',pron:'代名詞',o:'其他'};
let _wd=null;function WORDS(){if(_wd)return _wd;_wd={};ALLW.forEach(w=>{const c=CLS(w.pos);if(c==='v')return;expand(w.es).forEach(x=>{const k=deacc(x);if(!_wd[k])_wd[k]={zh:w.zh,cls:c,g:/f\./.test(w.pos)&&!/m\./.test(w.pos)?'f':'m',pl:/pl\./.test(w.pos)||/s$/.test(k),form:x,pos:w.pos};});});return _wd;}
/* 同一個字可以是名詞也可以是動詞（casa＝房子／casarse 的 él 形）：前面是主詞、小字、no 或句首才當動詞 */
const VPREV=new Set(['','yo','tu','tú','el','él','ella','usted','nosotros','nosotras','vosotros','vosotras','ellos','ellas','ustedes','me','te','se','nos','os','no','donde','dónde','como','cómo','y','pero','también']);
const NOUNX={apellido:{zh:'姓氏',cls:'n',g:'m',pl:false,form:'apellido',pos:'n.m.'}};
function nounOf(k){if(NOUNX[k])return NOUNX[k];const W=WORDS();for(const a of ['','el ','la ','los ','las ','un ','una ']){const e=W[a+k];if(e&&e.cls==='n')return e;}return null;}
function nounFirst(k,prev){const F=FORMS();if(!(nounOf(k)&&F[k]&&F[k].inf))return false;return !VPREV.has(prev);}
function classify(it){
  const bl=it.blank;if(!bl)return null;const k=deacc(bl),lk=bl.toLowerCase();
  const tk=tok(it.es).map(x=>deacc(x.replace(/[¿?¡!.,;:()]/g,'')));const bi=tk.indexOf(k);const prev=bi>0?tk[bi-1]:'';
  const W=WORDS(),F=FORMS();
  if((DETS.has(prev)&&W[k]&&W[k].cls==='n')||nounFirst(k,prev))return {kind:'word',e:W[k]||nounOf(k)};
  const grp=CLOSED.concat(EXTRA).find(g=>g[lk]);if(grp)return {kind:'closed',grp:grp};
  if(F[k]&&F[k].inf)return {kind:'verb',e:F[k]};
  if(W[k])return {kind:'word',e:W[k]};
  const FEMD=new Set(['la','las','una','unas','esta','estas']),MASD=new Set(['el','los','un','unos','este','estos','del','al']);
  if((FEMD.has(prev)||MASD.has(prev))&&!/^[A-ZÁÉÍÓÚÑ0-9]/.test(bl))return {kind:'word',e:{zh:'',cls:'n',g:FEMD.has(prev)?'f':'m',pl:/s$/.test(k),form:bl,pos:FEMD.has(prev)?'n.f.':'n.m.',unk:true,szh:it.zh}};
  return null;
}
function clozeOpts(it){
  const bl=it.blank,cap=bl[0]!==bl[0].toLowerCase(),c=classify(it);
  const fx=x=>cap?x[0].toUpperCase()+x.slice(1):x.toLowerCase();
  const fin=(ds,gl)=>{const o=shuffle([bl].concat(ds.slice(0,3)));return {opts:o,a:o.indexOf(bl),gloss:o.map(gl)};};
  if(!c)return null;
  if(c.kind==='closed'){const g=c.grp;const ks=Object.keys(g).filter(k=>k!==bl.toLowerCase());
    return fin(closest(ks,k=>simEs(bl,k)+Math.random()*.6,k=>k,3).map(fx),x=>g[x.toLowerCase()]||'');}
  if(c.kind==='verb'){const F=FORMS(),me=c.e;const bad=new Set([deacc(bl)]);const ds=[];
    const add=x=>{if(!x)return;const k=deacc(x);if(bad.has(k))return;bad.add(k);ds.push(fx(x));};
    shuffle(me.all.filter((x,i)=>i!==me.i)).slice(0,2).forEach(add); // 同一個動詞、不同人稱
    const same=Object.keys(F).filter(k=>F[k].inf&&F[k].inf!==me.inf&&F[k].i===me.i);
    closest(same,k=>simEs(bl,k)+Math.random()*.3,k=>k,4).forEach(k=>{if(ds.length<3)add(F[k].all[me.i]);}); // 同人稱、別的動詞
    return fin(ds,x=>glossOf(x));}
  const W=WORDS(),me=c.e,k0=deacc(bl);
  const ov=k=>me.zh&&zhOverlap(W[k].zh,me.zh);
  let ks=Object.keys(W).filter(k=>k!==k0&&W[k].cls===me.cls&&!ov(k)&&(k.indexOf(' ')<0)===(k0.indexOf(' ')<0));
  if(ks.length<3)ks=Object.keys(W).filter(k=>k!==k0&&!ov(k));
  const srt=ks.map(k=>({k:k,s:simEs(bl,k)*3+(W[k].g===me.g?1.5:0)+(W[k].pl===me.pl?1:0)+Math.random()*.5})).sort((x,y)=>y.s-x.s).map(o=>o.k);
  const ds=pickApart(pick(srt.slice(0,6),6).concat(srt.slice(6)),k=>W[k].zh,3,me.zh||'').map(k=>fx(W[k].form));
  return fin(ds,x=>{if(x===bl&&me.unk)return '本句：'+me.szh;const e=W[deacc(x)];return e?e.zh+'（'+CLSN[e.cls]+(e.cls==='n'?' '+(e.pos.replace(/^n\.\s*/,'')):'')+'）':'';});
}
function gFull(it){return it.sayT||(/＿＿＿/.test(it.es)?it.es.replace('＿＿＿',it.opts[it.a]):it.opts[it.a]);}
function handoutOf(it){const gm=!!(segById[it.seg]&&segById[it.seg].gram);if(it.k==='g'&&it.qaZh)return {es:gFull(it),zh:it.qaZh,n:'',src:segById[it.seg].src,qa:true};
  if(it.k==='g')return {es:gFull(it),zh:it.zh,n:'',src:segById[it.seg].src,gram:gm};return {gram:gm,es:it.disp||it.es,zh:it.zh,n:it.n,src:segById[it.seg].src,pos:it.pos};}
let _low=null;function LOWSET(){if(_low)return _low;_low=new Set();SEGS.forEach(g=>g.items.forEach(x=>{[x.es,x.n,x.disp].forEach(t=>{if(t)String(t).replace(/[¿?¡!.,;:()“”"«»…／/]/g,' ').split(/\s+/).forEach(w=>{if(w&&w===w.toLowerCase())_low.add(w);});});}));return _low;}
/* 排序題：標點符號拆成自己一格；句首大寫改小寫（人名、地名保留大寫），不能靠大寫和問號猜位置 */
function otok(es){const out=[];tok(es).forEach((w,i)=>{const m=w.match(/^([¿¡«“"(]*)(.*?)([.,;:?!»”")…]*)$/);if(!m)return out.push(w);
  m[1].split('').forEach(c=>out.push(c));let core=m[2];
  if(core&&out.filter(x=>!/^[¿¡«“"(]$/.test(x)).length===0){const lw=core.toLowerCase();if(LOWSET().has(lw)||LOWSET().has(deacc(lw)))core=core[0].toLowerCase()+core.slice(1);}
  if(core)out.push(core);(m[3].match(/…|./g)||[]).forEach(c=>out.push(c));});return out;}
function mkItem(it,t){
  const base={d:{k:'i',key:it.key,t:t},item:it,info:handoutOf(it),say:plain(it.es)};
  if(t==='gq'){const idx=shuffle(it.opts.map((x,i)=>i));const full=gFull(it);return Object.assign(base,{say:plain(full),k:'mc',head:it.head||'文法選擇',hico:'book',big:it.es,sub:it.zh,opts:idx.map(i=>it.opts[i]),a:idx.indexOf(it.a),gloss:idx.map(i=>it.why[i]),gwhy:true,optEs:true});}
  if(t==='es_zh'){const o=mcOpts(it,'zh');return Object.assign(base,{k:'mc',head:'西文 → 中文',big:it.es,tag:it.pos,opts:o.opts,a:o.a,gloss:o.gloss,hear:true});}
  if(t==='zh_es'){const o=mcOpts(it,'es');return Object.assign(base,{k:'mc',head:'中文 → 西文',big:it.zh,tag:it.pos,opts:o.opts,a:o.a,gloss:o.gloss,optEs:true});}
  if(t==='hear_zh'){const o=mcOpts(it,'zh');return Object.assign(base,{k:'mc',head:'聽音選意思',big:'先聽，再選中文意思',opts:o.opts,a:o.a,gloss:o.gloss,autoplay:true,noShow:true});}
  if(t==='listen'){const o=mcOpts(it,'es');return Object.assign(base,{k:'mc',head:'聽音選字',big:'先聽，再選正確拼字',opts:o.opts,a:o.a,gloss:o.gloss,autoplay:true,optEs:true,noShow:true});}
  if(t==='spell'){const acc=expand(it.es);synW(it).forEach(w=>expand(w.es).forEach(v=>{if(acc.indexOf(v)<0)acc.push(v);}));return Object.assign(base,{k:'type',head:'中文 → 西文（打字）',big:it.zh,tag:it.pos,accept:acc,show:acc.join('  /  '),hear:false});}
  if(t==='copy'){return Object.assign(base,{k:'type',head:'跟著打一遍（可以看著抄）',big:plain(it.es),sub:it.zh,tag:it.k==='w'?it.pos:'',accept:expand(it.es),show:expand(it.es).join('  /  '),hear:true,long:it.k!=='w',copy:true});}
  if(t==='cloze'){return Object.assign(base,{k:'type',head:'填空',big:blankSentence(it),sub:it.zh,accept:[it.blank].concat(it.alt||[]),show:it.blank+((it.alt&&it.alt.length)?'（'+it.alt.join('、')+' 也對）':''),sentence:it.es,hear:false});}
  /* 整句翻譯分三階段：排序 → 看首字母打字 → 整句打字。答對升一階，答錯降一階 */
  if(t==='trans'&&!it._tl){const stg=(st.tl&&st.tl[it.key])||0;
    if(stg===0){const o=mkItem(it,'order');return Object.assign(o,{head:'整句練習 1/3：先排順序',tl:it.key});}
    const o=mkItem(Object.assign({},it,{_tl:1}),'trans');o.tl=it.key;o.item=it;
    if(stg===1){const mask=plain(it.es).replace(/[A-Za-zÁÉÍÓÚÑáéíóúñü]+/g,w=>(/^[A-ZÁÉÍÓÚÑ]/.test(w)&&!LOWSET().has(w.toLowerCase()))?w:w[0]+'_'.repeat(w.length-1));
      o.head='整句練習 2/3：看首字母打整句';o.sub='Hint: '+mask;}
    else o.head='整句練習 3/3：整句打字';
    return o;}
  if(t==='trans'){const ws=it.es.replace(/[¿?¡!.,;:]/g,' ').split(/\s+/).filter(Boolean);const names=Array.from(new Set(ws.filter(w=>/^[A-ZÁÉÍÓÚÑ]/.test(w)&&!LOWSET().has(w.toLowerCase()))));return Object.assign(base,{k:'type',head:'中文 → 西文（整句打字）',big:it.zh,sub:names.length?'人名／地名照抄：'+names.join('、'):'',accept:(()=>{const E=expand(it.es);const X=[];E.forEach(e=>eqForms(e).forEach(f=>{if(E.indexOf(f)<0&&X.indexOf(f)<0)X.push(f);}));return E.concat(X);})(),show:expand(it.es).join('  /  ')+(()=>{const X=[];expand(it.es).forEach(e=>eqForms(e).forEach(f=>{if(X.indexOf(f)<0)X.push(f);}));return X.length?'（也對：'+X.join('／')+'）':'';})(),long:true});}
  if(t==='order'){const ot=otok(plain(it.es));return Object.assign(base,{k:'order',head:'句子重組',big:it.zh,tokens:shuffle(ot.slice()),exp:plain(it.es),expT:ot});}
  if(t==='mc_s'){const o=mcSOpts(it);return Object.assign(base,{k:'mc',head:'西文 → 中文',big:it.es,opts:o.opts,a:o.a,gloss:o.gloss,hear:true});}
  return null;
}
function mkTF(i){
  const t=TF[i];
  return {d:{k:'tf',i:i},k:'tf',head:'是非題：這句話寫對了嗎？',big:t.s,sub:t.zh?'意思：'+t.zh:'',t:t,say:t.fix.replace(/\.$/,''),info:{es:t.fix,zh:(t.zh?t.zh+'　':'')+t.why,n:'',src:'是非題（L'+t.les+'）'}};
}
function mkRead(p,q){
  const P=READ[p],Q=P.qs[q];
  const n=Q[1].length;const idx=n===2?[0,1]:shuffle(Array.from({length:n},(x,i)=>i));const opts=idx.map(j=>Q[1][j]);
  return {d:{k:'rd',p:p,q:q},k:'mc',head:n===2?'閱讀測驗：照短文判斷對錯':'閱讀測驗',read:P,big:Q[0],opts:opts,a:idx.indexOf(Q[2]),info:{es:Q[3]||Q[1][Q[2]],zh:Q[3]?(Q[2]===1?'短文裡寫的是這句，所以題目那句是錯的。':'短文裡就是這句。'):'',n:'',src:'短文：'+P.title},say:Q[0],hear:true};
}
function mk(d){
  if(d.k==='x')return mkX(d.id);
  if(d.k==='num')return mkNum(d.n);
  if(d.k==='tf')return mkTF(d.i);
  if(d.k==='rd')return mkRead(d.p,d.q);
  const it=itemByKey[d.key];if(!it)return null;
  if(d.t==='copy')return mkItem(it,'copy');
  const q=mkItem(it,types(it).indexOf(d.t)>=0?d.t:pick(types(it),1)[0]);if(q&&d.learn)q.learn=true;
  if(q&&q.learn&&q.k==='type'&&q.sentence&&it.blank){/* 學習階段：填空改成選擇題 */
    const o=clozeOpts(it)||{opts:[it.blank],a:0,gloss:['']};if(it.alt&&o.opts.length>1){const ax=new Set(it.alt.map(deacc));const keep=o.opts.map((x,i)=>i===o.a||!ax.has(deacc(x)));const na=keep.slice(0,o.a).filter(Boolean).length;o.opts=o.opts.filter((x,i)=>keep[i]);if(o.gloss)o.gloss=o.gloss.filter((x,i)=>keep[i]);o.a=na;} /* 12/27 14:39：算對的同義字不當錯誤選項 */const opts=o.opts;q.gloss=o.gloss;
    q.k='mc';q.head='填空（選一個）';q.opts=opts;q.a=o.a;q.optEs=true;q.noShow=false;delete q.accept;q.hear=false;}
  return q;
}
function learnTypes(it){const ts=types(it);const f=ts.filter(t=>t!=='trans');return f.length?f:ts;}
function learnType(it){const ts=learnTypes(it);if(!ts.length)return null;if(it.k==='w')return wPick(ts);const w={cloze:3.5,order:3,mc_s:2};const pool=[];ts.forEach(t=>{const n=Math.round((w[t]||1)*2);for(let i=0;i<n;i++)pool.push(t);});return pick(pool,1)[0];}
function randomType(it,zone){
  const ts=types(it);if(!ts.length)return null;
  if(it.k==='w')return wPick(ts);
  const w={cloze:3.5,order:3,mc_s:2,trans:1.5};
  const pool=[];ts.forEach(t=>{const n=Math.round((w[t]||1)*2);for(let i=0;i<n;i++)pool.push(t);});
  return pick(pool,1)[0];
}

/* ---------- 題庫範圍 ---------- */
const clearedIds=()=>new Set(Object.keys(st.cleared));
function eligSegs(){const c=clearedIds();return SEGS.filter(s=>c.has(s.id)||s.cat[0]==='R');}
function eligItems(){const o=[];eligSegs().forEach(s=>s.items.forEach(it=>{if(quizzable(it))o.push(it);}));return o;}
function frac(les){const ss=SEGS.filter(s=>s.lesson===les);if(!ss.length)return 1;return ss.filter(s=>st.cleared[s.id]).length/ss.length;}
/* 學到哪考到哪：是非題、閱讀短文裡的字，都在你過關的小段出現過才會出（人名、地名、數字不算） */
function knownSet(){const K=new Set();eligItems().forEach(it=>{[it.es,it.disp,it.k==='g'?gFull(it):''].forEach(x=>{if(x)tok(deacc(plain(String(x)).toLowerCase())).forEach(w=>K.add(w.replace(/[¿?¡!.,;:"“”()]/g,'')));});if(it.k==='w'){let ex=[];try{ex=expand(it.es);}catch(_){ex=[it.es];}ex.forEach(v=>tok(deacc(String(v).toLowerCase())).forEach(w=>K.add(w)));}});
  /* 陰陽性、單複數的變化也算學過：amigo → amiga、amigos、amigas */
  Array.from(K).forEach(w=>{K.add(w+'s');K.add(w+'es');if(/o$/.test(w)){const r=w.slice(0,-1);K.add(r+'a');K.add(r+'as');}if(/a$/.test(w)){const r=w.slice(0,-1);K.add(r+'o');K.add(r+'os');}});return K;}
function unknownIn(text,K){return tok(plain(text)).map(w=>w.replace(/[¿?¡!.,;:"“”()]/g,'')).filter(w=>w&&!/^\d/.test(w)&&!/@/.test(w)&&!(/^[A-ZÁÉÍÓÚÑ]/.test(w)&&!LOWSET().has(w.toLowerCase()))&&!K.has(deacc(w.toLowerCase())));}
const tfOk=()=>{const K=knownSet();return TF.map((t,i)=>i).filter(i=>unknownIn(TF[i].fix,K).length===0);};
const readOk=()=>{const K=knownSet();return READ.map((p,i)=>i).filter(i=>unknownIn(READ[i].es+' '+READ[i].qs.map(q=>q[0]+' '+q[1].join(' ')).join(' '),K).length<=4);}; /* 12/28：講義短文裡少數變位字（quiere、trabajan…）不擋 */
function segUnlocked(s){
  if(s.cat[0]==='R')return true;
  const i=ORDER.indexOf(s.id);
  return i<=0||!!st.cleared[ORDER[i-1]]||!!st.cleared[s.id];
}
function nextSeg(){for(const id of ORDER){if(!st.cleared[id])return segById[id];}return null;}

/* ---------- 建立各區的題目 ---------- */
/* 題型區不重複：沒出過的先出，再來是最久沒出的；每次出題都記下時間 */
function fresh(arr,kf){const S=st.zseen||{};return arr.map(x=>({x:x,s:(S[kf(x)]||0)+Math.random()*36e5})).sort((a,b)=>a.s-b.s).map(o=>o.x);}
function markSeen(out){st.zseen=st.zseen||{};const now=Date.now();out.forEach(d=>{st.zseen[d.k==='tf'?'tf'+d.i:(d.k==='rd'?'rd'+d.p:d.key)]=now;});save();return out;}
/* 題型區循序漸進：每區三階，一輪 10 題答對 9 題升一階，答對 5 題以下降一階 */
const ZLV=['第 1 階：短句','第 2 階：中等句子','第 3 階：全部（含長句）'];
const zlv=z=>((st.zlv||{})[z]||0);
function lenTier(it,lv){const n=tok(plain(it.es||'')).length;return n<=[4,7,99][lv];}
function tierPool(arr,lv,need){for(let l=lv;l<=2;l++){const a=arr.filter(it=>lenTier(it,l));if(a.length>=need)return a;}return arr;}
function buildZone(z){const r=buildZone0(z);return markSeen(r);}
function buildZone0(z){
  const LV=zlv(z);const items=eligItems(), out=[];
  const used=new Set();
  const take=(arr,n,typeFn)=>{
    fresh(arr,x=>x.key).some(it=>{ if(used.has(it.key))return false; const t=typeFn(it); if(!t)return false; used.add(it.key); out.push({k:'i',key:it.key,t:t}); return out.length>=n; });
  };
  if(z==='mc'){
    const all=items; const n=10;
    fresh(all,x=>x.key).some(it=>{ const ts=it.k==='g'?(LV>=2?['gq']:[]):(it.k==='w'?[['es_zh'],['es_zh','zh_es','hear_zh','listen'],['zh_es','hear_zh','listen']][LV]:(LV>=2&&types(it).indexOf('mc_s')>=0?['mc_s']:[])); if(!ts.length||used.has(it.key))return false; used.add(it.key); out.push({k:'i',key:it.key,t:it.k==='w'?wPick(ts):pick(ts,1)[0]}); return out.length>=n; });
  }else if(z==='cloze'){
    take(tierPool(items.filter(i=>types(i).indexOf('cloze')>=0),LV,10),10,()=> 'cloze');
  }else if(z==='trans'){
    const a=fresh(tierPool(items.filter(i=>types(i).indexOf('trans')>=0),LV,5),x=>x.key).slice(0,5).map(it=>({k:'i',key:it.key,t:'trans'}));
    a.forEach(d=>used.add(d.key));
    const b=[];fresh(items,x=>x.key).some(it=>{ if(used.has(it.key))return false; let t=null; if(it.k==='w')t='spell'; else if(types(it).indexOf('mc_s')>=0)t='mc_s'; if(!t)return false; used.add(it.key); b.push({k:'i',key:it.key,t:t}); return b.length>=5; });
    return shuffle(a.concat(b));
  }else if(z==='order'){
    take(tierPool(items.filter(i=>types(i).indexOf('order')>=0),LV,10),10,()=> 'order');
  }else if(z==='tf'){
    const ids0=tfOk(); const tl=i=>tok(TF[i].s).length<=[4,6,99][LV]; const ids=ids0.filter(tl).length>=10?ids0.filter(tl):ids0; const bad=ids.filter(i=>!TF[i].ok), good=ids.filter(i=>TF[i].ok);
    return shuffle(fresh(bad,i=>'tf'+i).slice(0,6).concat(fresh(good,i=>'tf'+i).slice(0,4))).map(i=>({k:'tf',i:i}));
  }else if(z==='qa'){
    /* 問答：看問句選回答、看回答選問句（句子裡的字都學過才出） */
    const K=knownSet();const pool=QASEG.items.filter(it=>unknownIn(it.es+' '+gFull(it),K).length===0);
    fresh(pool,x=>x.key).slice(0,10).forEach(it=>{used.add(it.key);out.push({k:'i',key:it.key,t:'gq'});});
    return shuffle(out);
  }else if(z==='gram'){
    /* 文法題：疑問詞總表的題目（句子裡的字都學過才出）＋學過的文法小段的題目 */
    const K=knownSet();const qw=QWSEG.items.filter(it=>it.k==='g'&&unknownIn(String(it.es).replace(/[^\u0000-\u024f]+/g,' ')+' '+gFull(it),K).length===0);
    const gs=items.filter(i=>i.k==='g').concat(GENSEG.items.filter(it=>unknownIn(String(it.es).replace(/＿＿＿/g,' ')+' '+gFull(it),K).length===0));
    /* 12/28：疑問詞題不再每輪固定先出 3 題，跟其他文法題一起輪 */
    fresh(gs.concat(qw),x=>x.key).some(it=>{if(out.length>=10)return true;if(used.has(it.key))return false;used.add(it.key);out.push({k:'i',key:it.key,t:'gq'});return out.length>=10;});
    return shuffle(out);
  }else if(z==='read'){
    const ro=readOk().sort((a,b)=>READ[a].es.length-READ[b].es.length);const rl=LV===0?ro.slice(0,Math.max(2,Math.ceil(ro.length/2))):ro;const ids=fresh(rl,i=>'rd'+i).slice(0,2);
    ids.forEach(p=>{const n=READ[p].qs.length;const qi=fresh(Array.from({length:n},(x,i)=>i),i=>'rq'+p+'-'+i).slice(0,3);const S=st.zseen=st.zseen||{};qi.forEach(i=>S['rq'+p+'-'+i]=Date.now());qi.forEach(q=>out.push({k:'rd',p:p,q:q}));});
  }
  return out;
}
/* ===== 老師的考題：三種新題型（12/26 21:09）：動詞變化、寫出相對的字、個人資料 =====
題目用 id 重新產生（k:'x'），所以錯題本也能存。答錯一樣進錯題本。 */
const XN={cj:'動詞變化',pr:'寫出相對的字',pi:'個人資料'};
function xBase(id,say,info){return {d:{k:'x',id:id},item:{k:'x',es:say,zh:info.zh},info:info,say:say};}
function xMC(id,say,info,head,big,sub,opts,a,gloss){const idx=shuffle(opts.map((x,i)=>i));return Object.assign(xBase(id,say,info),{k:'mc',head:head,big:big,sub:sub,opts:idx.map(i=>opts[i]),a:idx.indexOf(a),gloss:idx.map(i=>gloss[i]),optEs:true});}
function xType(id,say,info,head,big,sub,accept){return Object.assign(xBase(id,say,info),{k:'type',head:head,big:big,sub:sub,accept:accept,show:accept[0],hear:false});}
function mkX(id){const p=String(id).split('|');try{
  if(p[0]==='cj'){const v=XCONJ[+p[1]],pi=+p[2];if(!v||!v[2][pi])return null;const per=XPER[pi],ans=v[2][pi];
    const info={es:per[0].split('／')[0]+' '+ans,zh:v[0]+'（'+v[1]+'）：'+per[1],n:'',src:v[3]?'講義裡的其他動詞':'老師的考題：動詞變化（必考）'};
    const big=v[0]+'　→　'+per[0],sub=v[1]+'：'+per[1];
    const xq=(q=>{if(v[0]==='gustar'&&pi===2)q.extra=true;return q;});
    if(p[3]==='w')return xq(xType(id,ans,info,'動詞變化（寫出來）',big,sub,[ans]));
    const opts=[ans].concat(shuffle(v[2].filter((x,i)=>i!==pi)).slice(0,3));
    return xq(xMC(id,ans,info,'動詞變化（選擇）',big,sub,opts,0,opts.map(o=>{const k=v[2].indexOf(o);return (k===pi?'✓ ':'')+XPER[k][0]+' 用 '+o+'（'+XPER[k][1]+'）';})));}
  if(p[0]==='pr'){const x=XPAIR[+p[1]];if(!x)return null;const R=x[1].split('|');const ty={g:'男 ↔ 女',r:'關係',n:'單數 → 複數',s:'複數 → 單數',f:'女 → 男',j:'職業 → 工作地點',p:'工作地點 → 職業'}[x[2]];
    const info={es:x[0]+' → '+R.join(' / '),zh:x[3],n:'',src:'老師的考題：寫出相對的字'};
    if(p[2]==='w'){const acc=[];R.forEach(r=>{acc.push(r);if(x[2]==='j')['un ','una ','el ','la ','en un ','en una ','en el ','en la '].forEach(a=>acc.push(a+r));});return xType(id,R[0],info,'寫出相對的字（'+ty+'）',x[0]+'　→　？',ty,acc);}
    const pool=Array.from(new Set(XPAIR.filter(y=>y[2]===x[2]).map(y=>y[1].split('|')[0]))).filter(o=>R.indexOf(o)<0&&o!==x[0]&&!(x[2]==='p'&&(R.some(r=>deacc(r).slice(0,5)===deacc(o).slice(0,5))||/^(secretario|oficinista|comercial|jefe|director)$/.test(o))));
    const opts=[R[0]].concat(shuffle(pool).slice(0,3));const zhOf=o=>{if(x[2]==='p'){const j=XPAIR.find(z=>z[0]===o&&z[2]==='j');const w=DICT[o]||'';return j?j[3].split(' → ')[0]:w;}const y=XPAIR.find(z=>z[1].split('|')[0]===o&&z[2]===x[2]);return y?y[3]:'';};
    return xMC(id,R[0],info,'寫出相對的字（選擇）',x[0]+'　→　？',ty,opts,0,opts.map((o,i)=>i===0?'✓ '+x[3]:'這是：'+zhOf(o)));}
  if(p[0]==='pi'){const f=XINFO[+p[1]];if(!f)return null;const acc=f[2].split('|');
    const info={es:f[0]+': '+acc[0],zh:f[1]+'（考試固定題，背好的答案）',n:'',src:'老師的考題：個人資料'};
    if(p[2]==='w')return xType(id,acc[0],info,'個人資料（寫出你的答案）',f[0]+':',f[1],acc);
    const others=shuffle(XINFO.filter(y=>y!==f)).slice(0,3);const opts=[f[0]].concat(others.map(y=>y[0]));
    return xMC(id,acc[0],info,'個人資料：這是哪一欄的答案？',acc[0],'選欄位',opts,0,[f[1]].concat(others.map(y=>y[1])).map((z,i)=>(i===0?'✓ ':'')+z));}
}catch(e){}return null;}
function xDescs(kind,n,wr){const L=[];
  if(kind==='cj'){/* 必考動詞約七成、講義其他動詞約三成 */const M=[],E=[];XCONJ.forEach((v,vi)=>v[2].forEach((f,pi)=>(v[3]?E:M).push('cj|'+vi+'|'+pi)));
    const SE=st.xSeen=st.xSeen||{};const srt=A=>A.map(b=>({b:b,s:(SE[b]||0)+Math.random()*9e5})).sort((a,c)=>a.s-c.s).map(o=>o.b);
    const nm=Math.min(M.length,Math.ceil(n*0.7));const ids=srt(M).slice(0,nm).concat(srt(E).slice(0,n-nm));
    return shuffle(ids).map(b=>{SE[b]=Date.now();return {k:'x',id:b+'|'+(Math.random()<(wr==null?0.6:wr)?'w':'c')};});}
  if(kind==='pr')XPAIR.forEach((x,i)=>L.push('pr|'+i));
  if(kind==='pi')XINFO.forEach((x,i)=>L.push('pi|'+i));
  const SEEN=st.xSeen=st.xSeen||{};const ids=L.map(b=>({b:b,s:(SEEN[b]||0)+Math.random()*9e5})).sort((a,c)=>a.s-c.s).slice(0,n).map(o=>o.b);
  return shuffle(ids).map(b=>{SEEN[b]=Date.now();return {k:'x',id:b+'|'+(Math.random()<(wr==null?0.6:wr)?'w':'c')};});}
function tzCards(){const C=[['cj','動詞變化','berry','必考＋講義其他動詞'],['pr','寫出相對的字','tail','男女、關係、單複數、職業'],['pi','個人資料','wink','固定題，背好你的答案']];
  return '<h2 class="sec">'+ICO.book+'老師的考題</h2><div class="zgrid">'+C.map((c,i)=>{const z=(st.tz||{})[c[0]];return '<button class="cl zc z'+(i%3)+(z&&z.best===100?' done':'')+'" data-tz="'+c[0]+'"><img src="'+IMG(c[2])+'" alt=""><b>'+c[1]+'</b><small>'+accTxt('tz:'+c[0])+'</small></button>';}).join('')+'</div>';}
/* 12/27 23:16：題型區和老師的考題卡片顯示答對率（從這版開始算，只算第一次作答；舊的 Cleared／Best 紀錄照留） */
function accAdd(k,d,ok){if(d&&d._re)return;st.acc=st.acc||{};const a=st.acc[k]=st.acc[k]||{r:0,n:0};a.n++;if(ok)a.r++;save();}
function accTxt(k){const a=(st.acc||{})[k];return a&&a.n?'答對率 '+Math.round(a.r/a.n*100)+'%（'+a.r+'/'+a.n+'）':'答對率：還沒開始算';}
function startTZ(kind){const n=kind==='pi'?XINFO.length:10;const descs=xDescs(kind,n,kind==='pi'?0.8:0.6);const back=()=>{homeTab='practice';go('home');};
  runSet({descs:descs,requeue:true,exit:back,onAns:(d,ok)=>accAdd('tz:'+kind,d,ok),onEnd:r=>{st.tz=st.tz||{};const z=st.tz[kind]=st.tz[kind]||{n:0,best:0};const sc=r.first?Math.round(r.right/r.first*100):0;z.n++;z.best=Math.max(z.best,sc);save();
    app.innerHTML='<div class="list center"><img class="bigst" src="'+IMG(sc===100?'candy':'happy')+'" alt=""><h2>'+XN[kind]+'</h2><p>這一輪答對 '+r.right+' / '+r.first+'</p><div class="bt"><button class="btn big pri" id="tzag">Again</button><button class="btn big" id="tzbk">Back to Practice</button></div></div>';
    $('#tzag').onclick=()=>startTZ(kind);$('#tzbk').onclick=back;}});}
/* ===== 魔王＝模擬考（12/26 21:09）：照老師的 7 種題型依序出題，不設門檻 ===== */
const MOCK=[['cj','一、動詞變化'],['pr','二、寫出相對的字'],['pi','三、個人資料'],['qa','四、問答'],['tf','五、是非題'],['mc','六、選擇題'],['rd','七、閱讀測驗']];
function buildMock(){const out=[];const tag=(d,s)=>{d.sec=s;out.push(d);};
  xDescs('cj',4,0.75).forEach(d=>tag(d,'cj'));xDescs('pr',4,0.75).forEach(d=>tag(d,'pr'));xDescs('pi',3,1).forEach(d=>tag(d,'pi'));
  shuffle(QASEG.items.filter(it=>it.k==='g')).slice(0,3).forEach(it=>tag({k:'i',key:it.key,t:'gq'},'qa'));
  pick(tfOk(),2).forEach(i=>tag({k:'tf',i:i},'tf'));
  const items=eligItems();shuffle(items.filter(i=>i.k==='w')).slice(0,1).forEach(it=>tag({k:'i',key:it.key,t:wPick(['es_zh','zh_es'])},'mc'));
  shuffle(items.filter(i=>types(i).indexOf('mc_s')>=0)).slice(0,1).forEach(it=>tag({k:'i',key:it.key,t:'mc_s'},'mc'));
  const ro=readOk();const fam=READ.map((p,i)=>i).filter(i=>READ[i].les===5);const p0=pick(fam.length?fam:ro,1)[0];if(p0!=null)[0,1,2].forEach(q=>tag({k:'rd',p:p0,q:q},'rd'));
  return out;}
function buildBoss(){
  const items=eligItems(), out=[], used=new Set();
  const add=(arr,n,t)=>{let c=0;shuffle(arr).some(it=>{if(used.has(it.key))return false;used.add(it.key);out.push({k:'i',key:it.key,t:typeof t==='function'?t(it):t});c++;return c>=n;});};
  add(items.filter(i=>i.k==='w'||types(i).indexOf('mc_s')>=0),2,it=>it.k==='w'?wPick(['es_zh','zh_es','hear_zh','listen']):'mc_s');
  add(items.filter(i=>i.k==='g'),2,'gq');
  add(items.filter(i=>types(i).indexOf('cloze')>=0),3,'cloze');
  add(items.filter(i=>types(i).indexOf('trans')>=0),2,'trans');
  add(items.filter(i=>types(i).indexOf('order')>=0),2,'order');
  const ids=tfOk();pick(ids,2).forEach(i=>out.push({k:'tf',i:i}));
  const r=pick(readOk(),1);r.forEach(p=>[0,1,2].forEach(q=>out.push({k:'rd',p:p,q:q})));
  return shuffle(out);
}
function zoneCount(z){return buildZone0(z).length;}
const ZONES=[
 {id:'mc',name:'選擇題',img:'face',sub:'聽、看、選'},
 {id:'cloze',name:'填空題',img:'berry',sub:'打字填空'},
 {id:'trans',name:'翻譯題',img:'eat',sub:'中⇄西'},
 {id:'order',name:'句子重組',img:'tail',sub:'點積木排句'},
 {id:'read',name:'閱讀測驗',img:'lie',sub:'短文三題'},
 {id:'tf',name:'是非題',img:'wink',sub:'找出錯的字'},
 {id:'gram',name:'文法題',img:'bunny',sub:'疑問詞、小字、句型'},
 {id:'qa',name:'問答',img:'wink',sub:'這句要怎麼回答'}
];
const zoneById={};ZONES.forEach(z=>zoneById[z.id]=z);

/* ---------- 畫面骨架 ---------- */
const app=document.getElementById('app');
let cur='home';let homeTab=(function(){try{return sessionStorage.getItem('cinna-tab')||'today';}catch(_){return 'today';}})();
function go(name,arg){cur=name;sayTok++;try{speechSynthesis.cancel();}catch(e){}
  if(name==='home')renderHome();
  else if(name==='lesson')renderLesson(arg);
  else if(name==='book'){homeTab='review';cur='home';renderHome();}
  else if(name==='zonepick')renderZone(arg);
  window.scrollTo(0,0);
}
function modal(html,btns){
  const m=document.createElement('div');m.className='modal';
  m.innerHTML='<div class="mbox">'+html+'<div class="mbtns">'+btns.map((b,i)=>'<button class="btn '+(b.cls||'')+'" data-i="'+i+'">'+esc(b.t)+'</button>').join('')+'</div></div>';
  document.body.appendChild(m);
  m.addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(!b)return;const f=btns[+b.dataset.i].f;m.remove();f&&f();});
}
function gate(next){
  /* 不再強制先考錯題本：她想先練別的，最後再考錯題本（今日任務第 5 項） */
  if(false){
    modal('<img class="msticker" src="'+IMG('candy')+'"><h3>今天還沒考錯題本</h3><p>錯題本有 <b>'+wrongCount()+'</b> 題。每天第一局要先把它們考過。</p>',
      [{t:'先考錯題本',cls:'pri',f:()=>startWrong()},{t:'用休息券跳過今天（每天一張）',f:()=>{st.day.ticket=true;save();next();}}]);
  }else next();
}

/* ---------- 首頁地圖 ---------- */
function lessonProg(les){const ss=SEGS.filter(s=>s.lesson===les);const c=ss.filter(s=>st.cleared[s.id]).length;return {c:c,t:ss.length,p:ss.length?c/ss.length:0};}
function allCleared(){return ORDER.every(id=>st.cleared[id]);}
function zonesCleared(){return ZONES.filter(z=>z.id!=='gram'&&z.id!=='qa').every(z=>st.zones[z.id]);}
/* 倒數卡：名稱、日期、目標都能在首頁自己改（點卡片上的「改」） */
function cdGet(){const c=st.cd||{};const date=/^\d{4}-\d{2}-\d{2}$/.test(c.date||'')?c.date:'2026-12-27';return {name:c.name||'期末週',goal:c.goal||'100 pts',date:date,done:/^\d{4}-\d{2}-\d{2}$/.test(c.done||'')?c.done:cdShift(date,-2),doneSet:!!c.done};}
/* 日期字串加減天數 */
function cdShift(d,n){const t=new Date(d+'T00:00:00Z');t.setUTCDate(t.getUTCDate()+n);return t.toISOString().slice(0,10);}
/* 學完日：要在那天結束前學完，所以算到隔天 0 點 */
function studyDaysLeft(){return Math.ceil((cdDate(cdShift(cdGet().done,1))-Date.now())/864e5);}
function cdDate(d){return new Date(d+'T00:00:00+08:00');}
function daysLeft(){return Math.ceil((cdDate(cdGet().date)-Date.now())/864e5);}
function cdGoalTxt(){return cdGet().goal.replace(/\s*分$/,' pts');}
function cdMD(d){const x=d.split('-');return (+x[1])+'/'+(+x[2]);}
function cdAddDays(n){const t=new Date(Date.now()+8*36e5);t.setUTCHours(0,0,0,0);t.setUTCDate(t.getUTCDate()+n);return t.toISOString().slice(0,10);}
function cdEdit(){const c=cdGet();const v={name:c.name,goal:c.goal,date:c.date,done:c.done,doneSet:c.doneSet};
  modal('<h3>Edit countdown</h3><label class="cdf">Name<input id="cdName" maxlength="12" value="'+esc(c.name)+'" placeholder="例如：期末週、多益"></label>'
   +'<label class="cdf">Date<input id="cdDate" type="date" value="'+c.date+'"></label>'
   +'<label class="cdf">Or days left<input id="cdDays" type="number" min="0" max="999" inputmode="numeric" value="'+Math.max(daysLeft(),0)+'"></label>'
   +'<label class="cdf">Finish by<input id="cdDone" type="date" value="'+c.done+'"><small class="cdh">學完新內容的日期，之後留給複習。沒改就是前兩天。</small></label>'
   +'<label class="cdf">Goal<input id="cdGoal" maxlength="16" value="'+esc(c.goal)+'" placeholder="100 pts"></label>',
   [{t:'Cancel'},{t:'Save',cls:'pri',f:()=>{st.cd={name:(v.name||'').trim()||'期末週',goal:(v.goal||'').trim()||'100 pts',date:v.date};if(v.doneSet)st.cd.done=v.done;delete st.day.goal; /* 改了日期就重算今天的段數 */save();go('home');}}]);
  const n=$('#cdName'),d=$('#cdDate'),k=$('#cdDays'),g=$('#cdGoal'),f=$('#cdDone');
  const syncDone=()=>{if(!v.doneSet){v.done=cdShift(v.date,-2);f.value=v.done;}};
  f.oninput=()=>{if(/^\d{4}-\d{2}-\d{2}$/.test(f.value)){v.done=f.value;v.doneSet=true;}};
  n.oninput=()=>v.name=n.value;g.oninput=()=>v.goal=g.value;
  d.oninput=()=>{if(/^\d{4}-\d{2}-\d{2}$/.test(d.value)){v.date=d.value;k.value=Math.max(Math.ceil((cdDate(v.date)-Date.now())/864e5),0);syncDone();}};
  k.oninput=()=>{const x=parseInt(k.value,10);if(x>=0&&x<1000){v.date=cdAddDays(x);d.value=v.date;syncDone();}};}
document.addEventListener('click',e=>{if(e.target.closest('[data-cdedit]'))cdEdit();});

const SV={
 cherry:'<svg viewBox="0 0 40 40"><path d="M20 4c6 2 10 8 11 14M20 4c-3 6-5 12-5 18" fill="none" stroke="#7bbf6a" stroke-width="2.4" stroke-linecap="round"/><circle cx="12" cy="29" r="9" fill="#ff7b95" stroke="#fff" stroke-width="2"/><circle cx="30" cy="25" r="8" fill="#ff6a88" stroke="#fff" stroke-width="2"/><circle cx="9" cy="26" r="2.2" fill="#fff" opacity=".8"/><circle cx="27" cy="22" r="2" fill="#fff" opacity=".8"/></svg>',
 berry:'<svg viewBox="0 0 40 40"><path d="M20 36C8 28 5 17 8 12c4-4 9-2 12 0 3-2 8-4 12 0 3 5 0 16-12 24z" fill="#ff7f9a" stroke="#fff" stroke-width="2.2"/><path d="M12 11l8 4 8-4-3-6-5 3-5-3z" fill="#8fd18a" stroke="#fff" stroke-width="1.5"/><g fill="#fff3b0"><circle cx="14" cy="20" r="1.3"/><circle cx="22" cy="19" r="1.3"/><circle cx="18" cy="26" r="1.3"/><circle cx="26" cy="25" r="1.3"/></g></svg>',
 donut:'<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="16" fill="#e8b27a" stroke="#fff" stroke-width="2"/><path d="M6 19c0-9 7-12 14-12s14 3 14 12c0 3-3 3-4 1-1 3-4 3-5 0-1 3-4 3-5 0-1 3-4 3-5 0-1 2-5 2-5-1z" fill="#ffb3d1"/><circle cx="20" cy="20" r="4.5" fill="#fff6ee" stroke="#e8b27a" stroke-width="1.5"/><g stroke-width="2.4" stroke-linecap="round"><path d="M12 14l2-1" stroke="#fff"/><path d="M26 13l2 1" stroke="#9fd6ff"/><path d="M14 24l2 1" stroke="#ffe08a"/><path d="M27 23l-2 2" stroke="#fff"/></g></svg>',
 rainbow:'<svg viewBox="0 0 60 40"><path d="M8 34a22 22 0 0 1 44 0" fill="none" stroke="#ffb3d1" stroke-width="5"/><path d="M13 34a17 17 0 0 1 34 0" fill="none" stroke="#ffe39a" stroke-width="5"/><path d="M18 34a12 12 0 0 1 24 0" fill="none" stroke="#a9dcff" stroke-width="5"/><g fill="#fff" stroke="#e2e8f5" stroke-width="1.5"><circle cx="9" cy="33" r="6"/><circle cx="16" cy="35" r="5"/><circle cx="51" cy="33" r="6"/><circle cx="44" cy="35" r="5"/></g></svg>',
 cookie:'<svg viewBox="0 0 48 40"><path d="M10 34c-6 0-8-8-3-11-3-6 3-11 9-8 2-6 11-7 14-1 6-2 11 4 8 9 5 3 3 11-3 11z" fill="#fff" stroke="#efc88f" stroke-width="3"/><g stroke-width="2.4" stroke-linecap="round"><path d="M16 22l3-1" stroke="#ff9fc3"/><path d="M26 18l2 2" stroke="#9fd6ff"/><path d="M32 26l3-1" stroke="#ffd36e"/><path d="M20 28l2 2" stroke="#9fd6ff"/></g></svg>',
 star:'<svg viewBox="0 0 40 40"><path d="M20 3l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#ffe27a" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"/></svg>'
};
const dc=(n,st)=>'<span class="dc" style="'+st+'">'+SV[n]+'</span>';

/* ---------- 單字區：全部單字，系統自己挑（答錯、不熟的先） ---------- */
const VINT=[0,10*6e4,60*6e4,6*36e5,864e5,2*864e5]; // 考前衝刺：0、10 分鐘、1 小時、6 小時、1 天、2 天
function vClamp(){const V=st.vocab||{},now=Date.now();Object.keys(V).forEach(k=>{const v=V[k];if(v.due&&v.due>now+VINT[v.b||0])v.due=now+VINT[v.b||0];});}
function vocabAll(){return ALLW.filter(w=>w.key&&!teachOnly(w)&&types(w).length);}
function vocabStat(){vClamp();const V=st.vocab||{},now=Date.now(),all=vocabAll();let due=0,known=0,seen=0;all.forEach(w=>{const v=V[w.key];if(!v)return;seen++;if(v.b>=3)known++;if((v.due||0)<=now)due++;});return {all:all.length,due:due,known:known,seen:seen};}
function vocabPick(n){
  const V=st.vocab||{},now=Date.now(),all=vocabAll();
  const wrongKeys=new Set(Object.keys(st.wrong||{}).filter(k=>k.indexOf('i|')===0).map(k=>k.slice(2)));
  const score=w=>{const v=V[w.key];if(wrongKeys.has(w.key))return 0;if(!v)return 3+Math.random();if((v.due||0)<=now)return 1+(5-Math.min(5,v.b||0))*0.1+(v.due||0)/1e14;return 10+((v.due-now)/864e5);};
  const lesOf=w=>{const sg=segById[w.seg];return sg?(sg.lesson||(catById[sg.cat]||{}).lesson||3):3;};
  const fA=shuffle(all.filter(w=>!V[w.key]&&lesOf(w)>=3)),fB=shuffle(all.filter(w=>!V[w.key]&&lesOf(w)<3));
  const fresh=[];while(fA.length||fB.length){for(let i=0;i<3&&fA.length;i++)fresh.push(fA.shift());if(fB.length)fresh.push(fB.shift());} // 期末範圍 L3–L5：L1–L2 ＝ 3：1
  const nDue=all.filter(w=>V[w.key]&&(V[w.key].due||0)<=now).length;
  /* 答錯的先，再來是到期最久的（快熟的字先複習，不再讓剛背一次的字一直插隊，背對第三次就算已熟）；到期的字很多時，新字只放 2 個 */
  let pool=all.filter(w=>V[w.key]||wrongKeys.has(w.key)).filter(w=>score(w)<3).sort((a,b)=>score(a)-score(b)).slice(0,n-(nDue>30?2:5));
  pool=pool.concat(fresh.filter(w=>pool.indexOf(w)<0).slice(0,n-pool.length)); // 再補還沒背過的
  if(pool.length<n)pool=pool.concat(all.filter(w=>pool.indexOf(w)<0).sort((a,b)=>score(a)-score(b)).slice(0,n-pool.length));
  return shuffle(pool.slice(0,n));
}
function vocabCard(){const v=vocabStat();
  return '<section class="cl hcard vocab-card">'+dc('donut','width:34px;height:34px;right:18px;top:-24px')+'<h3>'+ICO.cards+'Vocabulary</h3><p class="wsub">'+v.all+' words (L1–L5) · '+v.known+' mastered · '+v.due+' due today</p><button class="btn pri big" data-vocab="1">Start</button></section>';}
function startVocab(){
  const ws=vocabPick(15);if(!ws.length)return;
  const vt=w=>{const ts=types(w);const r=Math.random();const want=r<0.6?'zh_es':(r<0.8?'es_zh':(r<0.95?'hear_zh':'listen'));return ts.indexOf(want)>=0?want:(ts.indexOf('zh_es')>=0?'zh_es':ts[0]);};
  const descs=ws.map(w=>({k:'i',key:w.key,t:vt(w)}));
  st.vocab=st.vocab||{};
  runSet({descs:descs,requeue:true,exit:homeBtn,onAns:(d,ok)=>{const now=Date.now();const v=st.vocab[d.key]=st.vocab[d.key]||{b:0,w:0,r:0};
      if(d._re)return; if(ok){v.r++;v.b=Math.min(5,(v.b||0)+1);v.due=now+VINT[v.b];}else{v.w++;v.b=0;v.due=now;}},
    onEnd:r=>{st.day.vr=(st.day.vr||0)+1;const vs=vocabStat();
      app.innerHTML='<div class="list center"><img class="bigst" src="'+IMG(r.right===r.first?'happy':'sleepy')+'" alt=""><h2>Round done</h2><p>First try: '+r.right+'/'+r.first+'</p><p class="hint">答錯的字會更常出現，答對的字會隔幾天再複習。已熟 '+vs.known+'/'+vs.all+' 個。</p><div class="bt"><button class="btn pri big" id="again">Again</button><button class="btn big" id="hm">Map</button></div></div>';
      $('#again').onclick=startVocab;$('#hm').onclick=homeBtn;save();}});
}
document.addEventListener('click',e=>{if(e.target.closest('[data-vocab]'))startVocab();});

/* ---------- 🔢 數字練習：三階段、由簡單到難 ---------- */
// 第 1 階段：看數字選西文（答對 30 題升級）；第 2 階段：挖掉幾個字母補上（答對 40 題升級）；第 3 階段：整個打出來（不設上限）
const NSTAGE=[{name:'Stage 1：看數字選拼法',need:30},{name:'Stage 2：看提示打整個字',need:40},{name:'Stage 3：整個自己拼',need:0}];
const NTIER=[[0,15],[16,29],[30,59],[60,99],[100,200]];
function nst(){st.num=st.num||{stage:0,ok:0};return st.num;}
function numPick(){const N=nst();const need=60;const frac=Math.min(1,N.ok/need);
  const top=Math.min(NTIER.length-1,Math.floor(frac*NTIER.length)); // 越練越難：先 0–15，再 veinti，再 30–99，最後 100–200
  const ti=Math.random()<0.7?top:Math.floor(Math.random()*(top+1));
  let [lo,hi]=NTIER[ti];const ex=[101,105,110,115,120,150,199,200];
  if(ti===4)return ex[Math.floor(Math.random()*ex.length)].toString()==='0'?100:(Math.random()<0.2?100:ex[Math.floor(Math.random()*ex.length)]);
  return lo+Math.floor(Math.random()*(hi-lo+1));}
function holes(es){const L=[...es];const idx=L.map((c,i)=>/[a-záéíóúñ]/i.test(c)?i:-1).filter(i=>i>=0);
  const k=Math.max(1,Math.min(3,Math.round(idx.length/4)));const pickI=shuffle(idx).slice(0,k).sort((a,b)=>a-b);
  return {mask:L.map((c,i)=>pickI.indexOf(i)>=0?'＿':c).join(''),miss:pickI.map(i=>L[i]).join('')};}
/* 12/27 14:29：老師說數字「認得就好、不用會拼」→ 只考認字：看西文選數字、聽音選數字。不再打字、不再考拼法。
   選項放長得像的：seis/siete、dos/doce、tres/trece、sesenta/setenta… */
function numConf(n){const c=new Set();const add=v=>{if(v>=0&&v<=200&&v!==n)c.add(v);};
  const P={2:[12],12:[2,20],3:[13],13:[3,30],4:[14],14:[4,40],5:[15],15:[5,50],6:[7,16],7:[6,17],16:[6,17,60],17:[7,16,70],11:[1,12],1:[11],10:[12,20],20:[12,10],18:[8,80],19:[9,90],8:[18],9:[19]};
  (P[n]||[]).forEach(add);
  if(n>=20&&n<100){const t=Math.floor(n/10),u=n%10;if(t===6)add(70+u);if(t===7)add(60+u);if(u===6)add(t*10+7);if(u===7)add(t*10+6);add(u?t*10:n+1);add(n+10);add(n-10);}
  if(n>=100){add(n===100?101:100);add(n+10);add(n-1);}
  const pri=[...c];add(n+1);add(n-1);return {pri:pri,all:[...c]};}
function mkNum(n){const es=numToEs(n);const base={item:null,info:{es:es,zh:String(n),n:'',src:'L2 講義 0–20、L3 講義 20–100'},say:es,numQ:true};
  const cf=numConf(n);const pri=shuffle(cf.pri);const rest=shuffle(cf.all.filter(v=>pri.indexOf(v)<0));const opts=[n].concat(pri.concat(rest).slice(0,3));while(opts.length<4){const v=Math.max(0,n+opts.length*2);if(opts.indexOf(v)<0)opts.push(v);else opts.push(v+1);}
  const o=shuffle(opts.map(String));const gloss=o.map(x=>(+x===n?'✓ ':'這是 ')+numToEs(+x)+'（'+x+'）');
  if(Math.random()<0.5)return Object.assign(base,{k:'mc',head:'數字：看西文選數字',hico:'num',big:es,opts:o,a:o.indexOf(String(n)),optEs:false,gloss:gloss});
  return Object.assign(base,{k:'mc',head:'數字：聽音選數字',hico:'num',big:'先聽，再選數字',opts:o,a:o.indexOf(String(n)),optEs:false,gloss:gloss,autoplay:true,noShow:true});}
function numCard(){const N=nst();const bar=Math.round(Math.min(1,N.ok/60)*100);
  return '<section class="cl hcard vocab-card">'+dc('star','width:30px;height:30px;right:18px;top:-22px')+'<h3>'+ICO.num+'Numbers</h3><p class="wsub">認字：看西文或聽音選數字 · '+N.ok+' 題答對'+(N.ok<60?'（越練數字越大）':'')+'</p><div class="nbar"><i style="width:'+bar+'%"></i></div><button class="btn pri big" data-numd="1">Start</button></section>';}
function startNum(){const N0=nst();N0.stage=0;
  const descs=[];for(let i=0;i<10;i++)descs.push({k:'num',n:numPick()});
  runSet({descs:descs,requeue:true,exit:homeBtn,onAns:(d,ok)=>{if(d._re)return;const N=nst();if(ok)N.ok++;else N.ok=Math.max(0,N.ok-1);save();},
    onEnd:r=>{st.day.nr=(st.day.nr||0)+1;save();
    app.innerHTML='<div class="list center"><img class="bigst" src="'+IMG(r.right===r.first?'happy':'sleepy')+'" alt=""><h2>Round done</h2><p>First try: '+r.right+'/'+r.first+'</p><div class="bt"><button class="btn pri big" id="again">Again</button><button class="btn big" id="hm">Map</button></div></div>';
    $('#again').onclick=startNum;$('#hm').onclick=homeBtn;}});}
document.addEventListener('click',e=>{if(e.target.closest('[data-numd]'))startNum();});
/* 弱點消失條件（兩種都一樣）：答對 6 次以上，而且答對是答錯的 3 倍以上 */
const weakGone=w=>!!w&&w.r>=6&&w.r>=w.w*3;
function weakList(){
  const seed=[['L5-3c','親戚：tíos、sobrinos 男女都有，cuñado 是姻親兄弟'],['L4-6b','¿Qué vas a tomar?（ir a＋原形）'],['L3-10b','¿Qué vino…?（qué＋名詞黏在一起）'],['L5-4a','形容詞放名詞後面、複數一起加 s（coches azules）'],['L5-2c','¿A qué te dedicas?（a 的意思）'],['G0-1a','找出真正的主詞（tu／tú、gusta／gustan）'],['G0-3a','小字：me、te、le、se 和 mi、tu、su'],['G0-4a','el agua fría、cuántas lenguas、esta es Ana、el día'],['G3-11a','gustar 的結構（Me gusta、Le gustan）'],['G0-2a','重音不同的字（tu／tú、está／esta）'],['G3-12a','陰性卻用 el（el agua、el ama）']];
  const W=st.weak||{};const auto=Object.keys(W).filter(k=>segById[k]&&catById[segById[k].cat]&&W[k].w>0&&!weakGone(W[k])) /* 問答、疑問詞總表這種題型區專用的不算學習段 */.sort((a,b)=>(W[b].w-W[b].r*.5)-(W[a].w-W[a].r*.5)).slice(0,3);
  const L=[];auto.forEach(k=>L.push({id:k,why:'Wrong '+W[k].w+' · Right '+W[k].r+' 次'}));
  seed.forEach(([k,why])=>{if(L.length<9&&!L.find(x=>x.id===k)&&segById[k]&&!(W[k]&&weakGone(W[k])))L.push({id:k,why:'You asked: '+why});});
  return L;
}
function weakCard(){const L=weakList();if(!L.length)return '';
  return '<section class="cl hcard weak-card">'+dc('star','width:30px;height:30px;right:18px;top:-22px')+'<h3>'+ICO.target+'My Weak Spots</h3><p class="wsub">From your questions and mistakes</p>'+L.map(x=>'<div class="wrow"><div><b>'+esc(segById[x.id].title.replace(/^📘\s*/,''))+'</b><small>'+esc(x.why)+'</small></div><span><button class="rlink" data-rule="'+x.id+'">Read</button><button class="rlink" data-seg="'+x.id+'">Try</button></span></div>').join('')+'</section>';}


/* 自繪小圖示（取代 emoji） */
const IC=(d)=>'<svg class="ic" viewBox="0 0 40 40">'+d+'</svg>';
const W='stroke="#fff" stroke-width="2" stroke-linejoin="round"';
const ICO={
 // 今日：糖霜屋頂的小屋
 home:IC('<path d="M8 19h24v14a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2z" fill="#fff1d6" '+W+'/><path d="M4 20L20 6l16 14z" fill="#ff9fbf" '+W+'/><path d="M9 16c1 3 3 3 4 0 1 3 3 3 4 0 1 3 3 3 4 0 1 3 3 3 4 0 1 3 3 3 4 0" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/><rect x="17" y="25" width="7" height="10" rx="3" fill="#b9dcff" '+W+'/><circle cx="29" cy="9" r="2.6" fill="#ff6a88"/>'),
 // 學習：粉藍兩色的書
 book:IC('<path d="M5 9c5-2 10-2 15 1v24c-5-3-10-3-15-1z" fill="#ffc6da" '+W+'/><path d="M35 9c-5-2-10-2-15 1v24c5-3 10-3 15-1z" fill="#bfe3ff" '+W+'/><path d="M9 15c3-1 5-1 7 0M9 20c3-1 5-1 7 0M24 15c2-1 4-1 7 0M24 20c2-1 4-1 7 0" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/><path d="M27 7v8l2-1.5 2 1.5V7z" fill="#ffe27a"/>'),
 // 題型、弱點：馬卡龍色的靶
 heal:IC('<path d="M20 35C8 27 3 20 5 13c2-6 10-8 15-2 5-6 13-4 15 2 2 7-3 14-15 22z" fill="#ff9fbf" '+W+'/><path d="M7 21c8 3.5 18 3.5 26 0" stroke="#fff6e6" stroke-width="3" fill="none" stroke-linecap="round"/><g transform="rotate(-32 22 16)"><rect x="11" y="12" width="22" height="9" rx="4.5" fill="#fff1d6" '+W+'/><rect x="19" y="12" width="6" height="9" fill="#ffd9a8"/><circle cx="21" cy="15" r="1" fill="#d39a5c"/><circle cx="23" cy="18" r="1" fill="#d39a5c"/></g>'),
 target:IC('<circle cx="20" cy="21" r="15" fill="#ffc6da" '+W+'/><circle cx="20" cy="21" r="10" fill="#fff6e6"/><circle cx="20" cy="21" r="5.5" fill="#bfe3ff"/><circle cx="20" cy="21" r="2" fill="#ff6a88"/><path d="M21 20L33 8" stroke="#b08bd9" stroke-width="2.4" stroke-linecap="round"/><path d="M30 6l4 1 1 4" fill="none" stroke="#b08bd9" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'),
 // 魔王：草莓寶石皇冠
 crown:IC('<path d="M6 29L4 12l9 7 7-11 7 11 9-7-2 17z" fill="#ffe27a" '+W+'/><rect x="6" y="29" width="28" height="5" rx="2" fill="#ffd34f" '+W+'/><circle cx="20" cy="22" r="3" fill="#ff6a88"/><circle cx="12" cy="24" r="2" fill="#bfe3ff"/><circle cx="28" cy="24" r="2" fill="#bfe3ff"/>'),
 // 錯題：包裝糖果
 candy:IC('<path d="M10 20L3 13v14z" fill="#bfe3ff" '+W+'/><path d="M30 20l7-7v14z" fill="#bfe3ff" '+W+'/><circle cx="20" cy="20" r="10" fill="#ff9fbf" '+W+'/><path d="M14 14c4 3 8 9 12 12M12 20c3 2 6 6 8 9M20 11c3 2 6 5 8 8" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none"/>'),
 // 單字區：兩張字卡
 cards:IC('<rect x="13" y="6" width="20" height="25" rx="4" fill="#bfe3ff" '+W+' transform="rotate(10 23 18)"/><rect x="7" y="10" width="20" height="25" rx="4" fill="#fff6e6" '+W+'/><path d="M17 26c-4-3-6-5-6-7.5a3 3 0 0 1 6-1 3 3 0 0 1 6 1c0 2.5-2 4.5-6 7.5z" fill="#ff9fbf"/>'),
 // 數字練習：寫著 123 的餅乾
 num:IC('<path d="M10 34c-6 0-8-8-3-11-3-6 3-11 9-8 2-6 11-7 14-1 6-2 11 4 8 9 5 3 3 11-3 11z" fill="#e8b27a" '+W+'/><text x="20" y="28" text-anchor="middle" font-size="12" font-weight="800" font-family="inherit" fill="#fff">123</text>'),
 // 今日進度：甜甜圈時鐘
 clock:IC('<circle cx="20" cy="21" r="15" fill="#ffc6da" '+W+'/><circle cx="20" cy="21" r="10.5" fill="#fff6ee"/><path d="M20 14v7l4 3" stroke="#e86a95" stroke-width="2.4" stroke-linecap="round" fill="none"/><rect x="16" y="2" width="8" height="5" rx="2" fill="#bfe3ff" '+W+'/>'),
 // 今日任務：打勾的小蛋糕盒
 check:IC('<rect x="5" y="8" width="30" height="27" rx="6" fill="#ff9fbf" '+W+'/><path d="M5 15h30" stroke="#fff" stroke-width="2"/><path d="M12 24l5 5 11-11" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="20" cy="6" r="3" fill="#ff6a88" '+W+'/>'),
 // 喇叭：粉紅糖果喇叭＋藍色聲波
 spk:IC('<path d="M6 15h6l9-7v24l-9-7H6a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2z" fill="#ff9fbf" '+W+'/><path d="M26 14c3 3 3 9 0 12M30 10c5 5 5 15 0 20" fill="none" stroke="#7cc0f5" stroke-width="2.8" stroke-linecap="round"/>'),
 // 靜音
 mute:IC('<path d="M6 15h6l9-7v24l-9-7H6a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2z" fill="#d9cfe0" '+W+'/><path d="M26 15l9 10M35 15l-9 10" stroke="#ff8aa8" stroke-width="2.8" stroke-linecap="round"/>'),
 // 雲端：棉花糖雲＋小愛心
 cloud:IC('<path d="M10 31a7 7 0 0 1-1-14 9 9 0 0 1 17-3 7 7 0 0 1 6 12 5 5 0 0 1-3 5z" fill="#cfe8ff" '+W+'/><path d="M20 27c-3-2-5-3.5-5-5.5a2.3 2.3 0 0 1 5-1 2.3 2.3 0 0 1 5 1c0 2-2 3.5-5 5.5z" fill="#ff9fbf"/>'),
 // 只存在這支手機
 phone:IC('<rect x="11" y="4" width="18" height="32" rx="5" fill="#ff9fbf" '+W+'/><rect x="14" y="9" width="12" height="19" rx="2" fill="#fff6e6"/><circle cx="20" cy="32" r="1.8" fill="#fff"/>'),
 // 換聲音：棒棒糖麥克風
 mic:IC('<rect x="18.5" y="22" width="3" height="13" rx="1.5" fill="#e8b27a"/><circle cx="20" cy="14" r="10" fill="#bfe3ff" '+W+'/><path d="M13 11c4 2 10 2 14 0M12 16c5 2 11 2 16 0" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none"/><circle cx="26" cy="8" r="2.2" fill="#ff9fbf"/>'),
 // 計時暫停
 pause:IC('<circle cx="20" cy="21" r="15" fill="#e6dcea" '+W+'/><circle cx="20" cy="21" r="10.5" fill="#fff6ee"/><rect x="15" y="15" width="3.6" height="12" rx="1.6" fill="#b9a3c9"/><rect x="21.4" y="15" width="3.6" height="12" rx="1.6" fill="#b9a3c9"/><rect x="16" y="2" width="8" height="5" rx="2" fill="#d9cfe0" '+W+'/>'),
 // 鎖：奶油色小鎖
 lock:IC('<path d="M13 18v-5a7 7 0 0 1 14 0v5" fill="none" stroke="#ff9fbf" stroke-width="3.4" stroke-linecap="round"/><rect x="8" y="17" width="24" height="18" rx="5" fill="#fff1d6" stroke="#f3c98b" stroke-width="2"/><circle cx="20" cy="25" r="2.6" fill="#e8b27a"/><path d="M20 26v4" stroke="#e8b27a" stroke-width="2.4" stroke-linecap="round"/>'),
 // 提示：檸檬糖燈泡
 bulb:IC('<path d="M20 4a11 11 0 0 1 6 20v4H14v-4A11 11 0 0 1 20 4z" fill="#ffe27a" '+W+'/><rect x="14" y="28" width="12" height="7" rx="3" fill="#bfe3ff" '+W+'/><path d="M17 15c1-3 4-4 6-3" stroke="#fff" stroke-width="2.2" stroke-linecap="round" fill="none"/>'),
 // 錯在哪：馬卡龍問號
 q:IC('<circle cx="20" cy="20" r="15" fill="#ff9fbf" '+W+'/><path d="M15.5 15.5a4.8 4.8 0 1 1 7 4.3c-1.6.9-2.5 1.8-2.5 3.6" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/><circle cx="20" cy="28.5" r="2" fill="#fff"/>'),
 // 拆句：糖果放大鏡
 glass:IC('<path d="M24 25l9 9" stroke="#ff9fbf" stroke-width="5" stroke-linecap="round"/><circle cx="17" cy="17" r="11" fill="#dff0ff" stroke="#7cc0f5" stroke-width="3"/><path d="M11 14c1-3 4-5 7-5" stroke="#fff" stroke-width="2.4" stroke-linecap="round" fill="none"/>'),
 // 只看就好：眼睛
 eye:IC('<path d="M3 20c5-8 11-11 17-11s12 3 17 11c-5 8-11 11-17 11S8 28 3 20z" fill="#fff6e6" stroke="#f3a9c4" stroke-width="2.4"/><circle cx="20" cy="20" r="6.5" fill="#7cc0f5"/><circle cx="22" cy="18" r="2" fill="#fff"/>'),
 // 注意：黃色三角
 warn:IC('<path d="M20 4L37 34H3z" fill="#ffe27a" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"/><path d="M20 14v10" stroke="#e8a23a" stroke-width="3.2" stroke-linecap="round"/><circle cx="20" cy="29" r="2" fill="#e8a23a"/>'),
 // 小星星
 star:IC('<path d="M20 4l4.6 9.6 10.4 1.4-7.6 7.2 1.9 10.4L20 27.6l-9.3 5 1.9-10.4L5 15l10.4-1.4z" fill="#ffe27a" '+W+'/>')
};
/* ---------- 今日任務清單 ---------- */
/* ===== 我的弱點（12/26 18:55 改版）：自己的區域，跟學習段落、錯題本分開 =====
進度存在 st.wk[類別id]={n:這次做了幾題, w:這次錯幾題, need:1 還要練／0 過關}；舊的 st.weak 原封不動留著（不刪資料）。
過關：做滿 20 題、最多錯 2 題（12/27 改）；錯第 3 題就從頭數。過關後再錯，會回到「還要練」。 */
const WNEED=20,WMAXW=0; /* 12/27 14:53：弱點全部改選擇題，所以 20 題要全對（原本最多錯 2 題） */
const ruleCat={};WCATS.forEach(c=>c.rules.forEach(r=>{ruleCat[r]=c.id;}));
const wcatById={};WCATS.forEach(c=>{wcatById[c.id]=c;});
function wkSt(){st.wk=st.wk||{};return st.wk;}
function wkOld(c){const o=st.weak||{};return c.rules.reduce((a,r)=>a+((o[r]&&o[r].w)||0),0);}
/* 12/27 13:29 一次性：清掉被誤判的那筆（Pepe 幾歲的兩個同義選項），弱點的錯也退回一次 */
function fixQ1(){if(st.fix1||isBlank(st))return;st.fix1=1;try{const it=ALLS.find(x=>x.es==='¿Cuántos años tiene Pepe?');const k=it&&('i|'+it.key);const e=k&&st.wrong[k];
  if(e&&(e.ts||0)>=Date.parse('2026-12-27T05:00:00Z'))delete st.wrong[k];const w=(st.wk||{}).qw;if(w&&w.w>0)w.w--;}catch(_){}save();}
/* 12/27 14:53 一次性：規則改成 20 題全對；已經答對的題數保留，錯的次數歸零，才不會下一題就被重來 */
function fixQ5(){if(st.fix5||isBlank(st))return;st.fix5=1;try{const W=wkSt();Object.keys(W).forEach(id=>{const e=W[id];if(e&&e.need&&e.w>0){e.n=Math.max(0,(e.n||0)-e.w);e.w=0;}});}catch(_){}save();}
/* 12/27 14:52 一次性：弱點混合練習在同一輪過關後又被下一題答錯重開，把今天過關過的類別恢復成過關 */
function fixQ4(){if(st.fix4||isBlank(st))return;st.fix4=1;try{const W=wkSt();const q=W.qw;if(q&&q.need&&(q.n||0)<16){q.n=16;q.w=0;} /* 她說疑問詞已經答對 16 題，被第 3 個錯重來；照她說的補回 16 */Object.keys(W).forEach(id=>{const e=W[id];if(e&&e.need&&(e.done||0)>=Date.parse('2026-12-27T05:00:00Z')){e.need=0;e.n=0;e.w=0;}});}catch(_){}save();}
/* 12/27 14:39 一次性：Me dedico a ser ＿＿＿ 她打 maestro 被判錯，現在 maestro 也算對，從錯題本拿掉、弱點的錯退回 */
function fixQ3(){if(st.fix3||isBlank(st))return;st.fix3=1;try{const it=ALLS.find(x=>x.es==='Me dedico a ser profesora.');if(it){const k='i|'+it.key,e=st.wrong[k];
  if(e&&(e.ts||0)>=Date.parse('2026-12-27T05:00:00Z')){delete st.wrong[k];rulesFor(it).forEach(r=>{const w=(st.weak||{})[r];if(w&&w.w>0)w.w--;});}}}catch(_){}save();}
/* 12/27 14:21 一次性：不小心按到「算對」的那題（Picasso es un maestro…，她打 meastro）放回錯題本 */
function fixQ2(){if(st.fix2||isBlank(st))return;st.fix2=1;try{const PP=ALLS.filter(x=>x.es==='Picasso es un maestro de la pintura.');const it=PP.find(x=>/^L5/.test(x.seg))||PP[0];
  if(it){const k='i|'+it.key;if(!st.wrong[k])st.wrong[k]={k:'i',key:it.key,t:'cloze',n:0,ts:Date.now()};st.appeal=(st.appeal||[]).filter(a=>a.key!==it.key);
    rulesFor(it).forEach(r=>{const w=(st.weak||{})[r];if(w){w.w++;w.r=Math.max(0,w.r-1);}});}}catch(_){}save();}
function wkInit(){if(st.wk1||isBlank(st))return;const W=wkSt();WCATS.forEach(c=>{if((wkOld(c)>0||c.asked.length)&&!W[c.id])W[c.id]={n:0,w:0,need:1};});st.wk1=1;save();}
/* 12/27 13:46 小點：每一類拆成幾個小點（＝裡面的文法段）。Read 裡每個小點旁邊有「練這一點」，一輪 5 題全對才打勾（12/27 14:52 起不出打字題）；
   全部小點打勾後，才開最後的混合練習（Try），混合那輪才開始算 20 題、最多錯 2 題。 */
const PTN=5;let wkRun=0;
function wkPts(c){return c.rules.filter(r=>wkPoolR(c,r).length>0);}
function ptOk(c,r){const e=wkSt()[c.id];return !!(e&&e.pts&&e.pts[r]);}
function ptsDone(c){return wkPts(c).every(r=>ptOk(c,r));}
function ptTitle(r){const g=segById[r];return g?String(g.title).replace(/^📘\s*/,''):r;}
function wkCount(it,ok){if(!it)return;const cs=new Set();rulesFor(it).forEach(r=>{if(ruleCat[r])cs.add(ruleCat[r]);});if(!cs.size)return;const W=wkSt();
  cs.forEach(id=>{let e=W[id];if(!e){if(ok)return;e=W[id]={n:0,w:0,need:1};}if(!e.need){if(ok||wkRun)return;e.need=1;e.n=0;e.w=0;} /* 12/27 14:52：同一輪裡剛過關，後面答錯不會重開 */
    if(!ptsDone(wcatById[id]))return; /* 小點還沒全部打勾：混合那輪還沒開始，不算 */
    e.n++;if(!ok){e.w++;e.t=Date.now();}
    if(e.w>WMAXW){e.n=0;e.w=0;e.restart=(e.restart||0)+1;}
    else if(e.n>=WNEED){e.need=0;e.done=Date.now();e.n=0;e.w=0;try{toast('Weak spot cleared: '+wcatById[id].name);}catch(_){}}});}
function wkList(){const W=wkSt();return WCATS.filter(c=>W[c.id]&&W[c.id].need).sort((a,b)=>wkOld(b)-wkOld(a));}
function wkCleared(){const W=wkSt();return WCATS.filter(c=>W[c.id]&&!W[c.id].need);}
function weakPage(){const L=wkList(),C=wkCleared(),W=wkSt();
  let h='<h2 class="sec">'+ICO.heal+'My Weak Spots</h2><p class="hint">先按 Read，每個小點練到 '+PTN+' 題全對打勾；小點全部打勾後，按 Try 做混合練習：連續答對 '+WNEED+' 題就過關（錯一題從頭數；全部是選擇題，不用打字）。這裡的練習不動學習段落，也不進錯題本。</p>';
  if(!L.length)h+='<p class="empty"><img src="'+IMG('berry')+'" alt=""><br>No weak spots right now.</p>';
  h+='<div class="wklist">'+L.map(c=>{const e=W[c.id];const P=wkPts(c),pd=P.filter(r=>ptOk(c,r)).length,all=pd===P.length;const pct=all?Math.round(e.n/WNEED*100):Math.round(pd/Math.max(1,P.length)*100);
    return '<div class="cl hcard wkrow"><div class="wkx"><b>'+esc(c.name)+'</b><small><em class="need">還要練</em>'+(all?'Mix: '+e.n+' / '+WNEED+' in a row':'小點 '+pd+' / '+P.length+' ✓')+'</small><span class="pb"><i style="width:'+pct+'%"></i></span></div><span class="wkb"><button class="rlink'+(all?'':' pri')+'" data-wread="'+c.id+'">Read</button><button class="rlink'+(all?' pri':' off')+'" data-wtry="'+c.id+'">'+(all?'Try':ICO.lock+'Try')+'</button></span></div>';}).join('')+'</div>';
  if(C.length)h+='<div class="wkdone"><b>Cleared</b>'+C.map(c=>'<span class="chip2">✓ '+esc(c.name)+'</span>').join('')+'</div>';
  return h;}
function wkWrongItems(c){const R=new Set(c.rules);const o=[];Object.values(st.wrong).forEach(e=>{if(e.k!=='i')return;const it=itemByKey[e.key];if(it&&rulesFor(it).some(r=>R.has(r)))o.push(it);});return o.slice(0,8);}
function wkRead(id){const c=wcatById[id];if(!c)return;const wi=wkWrongItems(c);const P=wkPts(c);
  let h='<div class="mbox gbox wkread"><h3>'+ICO.heal+esc(c.name)+'</h3>';
  if(wi.length)h+='<div class="wkbox"><b>你最近錯過的（錯題本裡）</b>'+wi.map(it=>{const sp=it.k==='g'?gFull(it):it.es;return '<div class="wkit tap" data-say="'+esc(plain(sp))+'"><span>'+esc(it.disp||sp)+'</span><small>'+esc(it.zh||'')+'</small></div>';}).join('')+'</div>';
  if(c.asked.length)h+='<div class="wkbox"><b>你問過的</b><ul>'+c.asked.map(a=>'<li>'+esc(a)+'</li>').join('')+'</ul></div>';
  h+='<p class="hint">小點 '+P.filter(r=>ptOk(c,r)).length+' / '+P.length+' ✓ — 看完一個小點的規則，按「練這一點」，'+PTN+' 題全對就打勾。全部打勾才能做混合練習。</p>';
  P.forEach((r,k)=>{const g=segById[r];const ok=ptOk(c,r);const cards=g?g.items.filter(x=>x.k==='r').map(x=>'<div class="gcard"><h3>'+esc(x.title)+'</h3><div class="gbody">'+x.html+'</div></div>').join(''):'';
    h+='<div class="wkpt'+(ok?' ok':'')+'"><div class="wkpth"><b>'+(k+1)+'. '+esc(ptTitle(r))+'</b><span>'+(ok?'✓ 過了':'還沒')+'</span></div>'+(cards||'<p class="hint">這一點沒有規則卡，直接練。</p>')+'<button class="btn '+(ok?'':'pri ')+'wkptb" data-wpt="'+c.id+'|'+r+'">'+(ok?'再練一次':'練這一點')+'</button></div>';});
  const all=ptsDone(c);
  h+='<div class="mbtns"><button class="btn" data-gx="1">Got it</button>'+(all?'<button class="btn pri" data-wtry="'+c.id+'">Try（混合）</button>':'')+'</div></div>';
  const m=document.createElement('div');m.className='modal';m.innerHTML=h;document.body.appendChild(m);addSpk(m);
  m.addEventListener('click',e=>{const pb=e.target.closest('[data-wpt]');if(pb){const x=pb.dataset.wpt.split('|');m.remove();wkTryPt(x[0],x[1]);return;}
    if(e.target.closest('.spk,.tap,[data-wtry]'))return;if(e.target===m||e.target.closest('[data-gx]'))m.remove();});}
function wkAdd(o,seen){return it=>{if(!it||!it.key||seen.has(it.key)||!quizzable(it)||teachOnly(it))return;seen.add(it.key);o.push(it);};}
function wkPool(c){const R=new Set(c.rules);const seen=new Set();const o=[];const add=wkAdd(o,seen);
  if(c.id==='qa'){QASEG.items.forEach(add);return o;}
  eligItems().forEach(it=>{if(rulesFor(it).some(r=>R.has(r)))add(it);});
  c.rules.forEach(r=>{const g=segById[r];if(g&&g.items)g.items.forEach(add);});
  return o;}
function wkPoolR(c,r){const seen=new Set();const o=[];const add=wkAdd(o,seen);
  if(r==='QAS'){QASEG.items.forEach(add);return o;}
  const g=segById[r];if(g&&g.items)g.items.forEach(add);
  eligItems().forEach(it=>{if(rulesFor(it).indexOf(r)>=0)add(it);});
  return o;}
/* 出題：打字用「整句翻譯」（trans），不用挖空（挖空會挖到跟這一點無關的字，像 móvil） */
function wkDescs(pool,N,needType){const SEEN=st.wkSeen=st.wkSeen||{};const sorted=pool.map(it=>({it:it,s:(SEEN[it.key]||0)+Math.random()*6e5})).sort((a,b)=>a.s-b.s).map(o=>o.it);
  const canType=it=>it.k!=='g'&&types(it).indexOf('trans')>=0;const chosen=sorted.filter(canType).slice(0,needType);
  sorted.forEach(it=>{if(chosen.length<Math.min(N,sorted.length)&&chosen.indexOf(it)<0)chosen.push(it);});
  /* 12/27 14:52：弱點裡不出打字題，只出選擇／排序 */
  const TYPED=['spell','copy','cloze','trans'];
  return shuffle(chosen).map(it=>{const ts=types(it).filter(t=>TYPED.indexOf(t)<0);let t;
    if(it.k==='g')t='gq';else if(it.k==='w')t=ts.length?wPick(ts):'es_zh';else{const o=ts.filter(x=>['order','mc_s'].indexOf(x)>=0);t=o.length?pick(o,1)[0]:(ts.length?pick(ts,1)[0]:'mc_s');}
    SEEN[it.key]=Date.now();return {k:'i',key:it.key,t:t};});}
function wkTryPt(id,r){const c=wcatById[id];if(!c)return;const pool=wkPoolR(c,r);if(!pool.length)return;
  wkRun=1;const descs=wkDescs(pool,PTN,0);const back=()=>{wkRun=0;homeTab='weak';go('home');setTimeout(()=>wkRead(id),50);};
  runSet({descs:descs,requeue:false,noBook:true,exit:back,onEnd:res=>{wkRun=0;const pass=res.first>=Math.min(PTN,pool.length)&&res.right===res.first;
    const e=wkSt()[id]||(wkSt()[id]={n:0,w:0,need:1});if(pass){e.pts=e.pts||{};e.pts[r]=Date.now();}save();const all=ptsDone(c);
    app.innerHTML='<div class="list center"><img class="bigst" src="'+IMG(pass?'candy':'happy')+'" alt=""><h2>'+esc(ptTitle(r))+'</h2><p>這一輪答對 '+res.right+' / '+res.first+'</p><p class="hint">'+(pass?(all?'這一點打勾了！小點全部過了，可以做混合練習了。':'這一點打勾了！'):PTN+' 題要全對才打勾，再一次。')+'</p><div class="bt">'+(pass?'':'<button class="btn big pri" id="ptag">Again</button>')+(pass&&all?'<button class="btn big pri" id="ptmx">Try（混合）</button>':'')+'<button class="btn big" id="ptbk">Back to Read</button></div></div>';
    const ag=$('#ptag');if(ag)ag.onclick=()=>wkTryPt(id,r);const mx=$('#ptmx');if(mx)mx.onclick=()=>wkTry(id);$('#ptbk').onclick=back;}});}
function wkTry(id){const c=wcatById[id];if(!c)return;if(!ptsDone(c)){wkRead(id);return;}const pool=wkPool(c);
  if(!pool.length){modal('<h3>'+esc(c.name)+'</h3><p>這一類還沒有可以出的題目。</p>',[{t:'OK',cls:'pri'}]);return;}
  wkRun=1;const descs=wkDescs(pool,8,0);const back=()=>{homeTab='weak';go('home');};
  runSet({descs:descs,requeue:false,noBook:true,exit:()=>{wkRun=0;back();},onEnd:r=>{wkRun=0;st.day.weak=(st.day.weak||0)+1;save();
    const e=wkSt()[id];const msg=e&&e.need?('混合練習：連續答對 '+e.n+' / '+WNEED):'這一類過關了！（過關之後這一輪剩下的題目不算）';
    app.innerHTML='<div class="list center"><img class="bigst" src="'+IMG(r.right===r.first?'candy':'happy')+'" alt=""><h2>'+esc(c.name)+'</h2><p>這一輪答對 '+r.right+' / '+r.first+'</p><p class="hint">'+esc(msg)+'</p><div class="bt"><button class="btn big pri" id="wkag">Again</button><button class="btn big" id="wkbk">Back to Weak</button></div></div>';
    $('#wkag').onclick=()=>wkTry(id);$('#wkbk').onclick=back;}});}
function taskCard(goal,ns,resume){
  const D=st.day,wc=wrongCount();const wl=weakList();const w0=wl[0];
  const T=[];
  const wk0=wkList()[0];if(wk0)T.push({t:'Practice 1 weak spot',sub:wk0.name,done:(D.weak||0)>=1,btn:'<button class="tgo" data-wtry="'+wk0.id+'">Go</button>'});
  T.push({t:'Learn '+goal+' new parts',sub:'Today '+(D.n||0)+'/'+goal,done:(D.n||0)>=goal,btn:resume?'<button class="tgo" data-resume="1">Go</button>':(ns?'<button class="tgo" data-seg="'+ns.id+'">Go</button>':'')});
  T.push({t:'3 vocab rounds',sub:'Today '+Math.min(3,D.vr||0)+'/3',done:(D.vr||0)>=3,btn:'<button class="tgo" data-vocab="1">Go</button>'});
  T.push({t:'1 number round',sub:'Today '+Math.min(1,D.nr||0)+'/1',done:(D.nr||0)>=1,btn:'<button class="tgo" data-numd="1">Go</button>'});
  /* 錯題本放最後：先練別的，隔一段時間再考，才看得出是不是真的記住（不是背答案） */
  T.push({t:'Clear review',sub:wc?wc+' left':'No mistakes',done:wc===0||!!D.wb,btn:'<button class="tgo" data-wb="1">Go</button>'});
  const n=T.filter(x=>x.done).length;const first=T.findIndex(x=>!x.done);
  return '<section class="cl hcard task-card">'+dc('cherry','width:32px;height:32px;right:18px;top:-24px')+'<div class="prow"><b>'+ICO.check+'Today’s Tasks</b><b>'+n+' / '+T.length+'</b></div>'
   +(n===T.length?'<p class="tdone">'+ICO.star+'All done today! Want more? Do another vocab round.</p>':'')
   +T.map((x,i)=>'<div class="trw'+(x.done?' ok':'')+(i===first?' now':'')+'"><span class="tck">'+(x.done?'✓':(i+1))+'</span><div><b>'+esc(x.t)+'</b><small>'+esc(x.sub)+'</small></div>'+(x.done?'':x.btn)+'</div>').join('')+'</section>';
}
function renderHome(){
  const L=[3,4,5].map(lessonProg);
  const rs=SEGS.filter(s=>s.cat[0]==='R');const rc=rs.filter(s=>st.cleared[s.id]).length;
  const totalLeft=ORDER.filter(id=>!st.cleared[id]).length;
  const dl=Math.max(daysLeft(),0);
  const sdl=Math.max(studyDaysLeft(),0);const perDay=sdl>0?Math.ceil(totalLeft/sdl):totalLeft; /* 照學完日分，不壓線到考試那天 */
  const ns=nextSeg();const wc=wrongCount();const bossOpen=true;
  const needWb=false; // 錯題本改到最後做，不搶「下一步」
  const done=st.day.n||0;
  /* 今天要學幾段：每天第一次打開算好就固定，今天之內不跟著變；多學的隔天自動少一點 */
  if(!(st.day.goal>0)){st.day.goal=Math.max(sdl>0?Math.ceil((totalLeft+done)/sdl):totalLeft+done,1);saveLocal();} /* 只存本機、不改時間，免得空白進度變成「最新」去蓋雲端 */
  const goal=st.day.goal;
  const pct=Math.min(100,Math.round(done/goal*100));
  const resume=st.resume&&segById[st.resume.seg]&&!st.cleared[st.resume.seg]?st.resume:null;
  let nextTxt,btn;
  if(needWb){nextTxt='Review first ('+wc+')';btn='<button class="go" data-wb="1">▶ Start review</button>';}
  else if(resume){nextTxt='Continue: '+segById[resume.seg].title;btn='<button class="go" data-resume="1">▶ Continue</button>';}
  else if(ns){nextTxt='Next: '+ns.title;btn='<button class="go" data-seg="'+ns.id+'">▶ Start</button>';}
  else{nextTxt=bossOpen?'Time for the Boss':'Go practice';btn='<button class="go" data-isle="'+(bossOpen?'boss':'mc')+'">▶ Go</button>';}
  const DK={L3:'cherry',L4:'berry',L5:'donut',R:'star'};
  const lcard=(id,name,img,c,t,p,tone)=>'<button class="cl lc '+tone+'" data-isle="'+id+'">'+dc(DK[id]||'star','width:34px;height:34px;right:-6px;top:-24px;transform:rotate(12deg)')+'<img src="'+IMG(img)+'" alt=""><b>'+esc(name)+'</b><small>'+c+' / '+t+'</small><span class="pb"><i style="width:'+Math.round(p*100)+'%"></i></span></button>';
  let zhtml='';
  ZONES.forEach((z,i)=>{
    const open=zoneCount(z.id)>0,ok=!!st.zones[z.id];
    zhtml+='<button class="cl zc z'+(i%3)+(open?'':' locked')+(ok?' done':'')+'" data-isle="'+z.id+'">'+dc(['cookie','rainbow','star','cherry','berry','donut','cookie','star'][i],'width:'+(i==1?46:36)+'px;height:'+(i==1?32:34)+'px;right:-4px;top:-26px;transform:rotate(10deg)')+'<img src="'+IMG(z.img)+'" alt=""><b>'+esc(z.name)+'</b><small>'+(open?accTxt('z:'+z.id):ICO.lock+'Finish Learn first')+'</small></button>';
  });
  const hp=st.boss.won?0:100;
  const HEAD='<header class="top"><div class="brand"><img src="'+IMG('face')+'" alt=""><h1>Study with Cinnamoroll</h1></div><span class="pill" id="cloud" title="Saved to your Claude account">'+(cloudOk?ICO.cloud:ICO.phone)+'</span><button class="sound" id="voiceBtn" title="Voice">'+ICO.mic+'</button><button class="sound '+(st.timer!==false?'on':'')+'" id="tmrBtn" title="Timer">'+(st.timer!==false?ICO.clock:ICO.pause)+'</button><button class="sound '+(st.auto?'on':'')+'" id="autoBtn" title="Auto speak">'+(st.auto?ICO.spk:ICO.mute)+'</button></header>';
  const P={};
  P.today='<section id="s-today" class="cl hcard cd-card">'+dc('rainbow','width:84px;height:56px;left:14px;top:-40px')+dc('star','width:34px;height:34px;right:22px;top:-30px')+'<div class="cd-tx"><span class="lab">'+esc(cdGet().name)+'倒數</span><div class="num">'+dl+'<small>'+(dl===1?'day':'days')+'</small></div><div class="chips2"><span class="chip2">Goal '+esc(cdGoalTxt())+'</span><span class="chip2">Date '+cdMD(cdGet().date)+'</span></div></div><img class="cd-img" data-cdedit src="'+IMG('happy')+'" alt="" style="cursor:pointer"></section>'
  +taskCard(goal,ns,resume)
  +'<section class="cl hcard prog-card">'+dc('donut','width:40px;height:40px;right:20px;top:-30px')+'<div class="prow"><b>'+ICO.clock+'Today’s Progress</b><b>'+done+' / '+goal+'</b></div><div class="pbar"><i style="width:'+pct+'%"></i></div><div class="pmeta"><span>'+totalLeft+' parts left</span><span>~'+goal+' / day</span></div><div class="next">'+esc(nextTxt)+'</div>'+btn+'</section>';
  P.learn='<h2 id="s-learn" class="sec">'+ICO.book+'Learn</h2><div class="lgrid">'
  +lcard('L3','L3','cozy',L[0].c,L[0].t,L[0].p,'t1')+lcard('L4','L4','hug',L[1].c,L[1].t,L[1].p,'t2')+lcard('L5','L5','sit',L[2].c,L[2].t,L[2].p,'t3')
  +'</div>'+(function(){const T=lessonProg(6);return '<button class="cl lc wide t1 must" data-isle="L6">'+dc('rainbow','width:60px;height:40px;right:14px;top:-28px')+'<img src="'+IMG('chef')+'" alt=""><b>老師說必考（期末）</b><small>'+T.c+' / '+T.t+'</small><span class="pb"><i style="width:'+Math.round(T.p*100)+'%"></i></span></button>';})()+'<button class="cl lc wide t4" data-isle="R">'+dc('star','width:32px;height:32px;right:14px;top:-22px')+'<img src="'+IMG('bear')+'" alt=""><b>L1・L2 期中複習（少量）</b><small>'+rc+' / '+rs.length+'</small><span class="pb"><i style="width:'+Math.round((rs.length?rc/rs.length:0)*100)+'%"></i></span></button>';
  P.practice='<h2 id="s-types" class="sec">'+ICO.target+'Practice</h2>'+vocabCard()+numCard()+tzCards()+'<h2 class="sec">'+ICO.target+'題型區</h2><div class="zgrid">'+zhtml+'</div>';
  P.weak=weakPage();
  P.review='<h2 class="sec">'+ICO.candy+'Review Book</h2>'+bookHtml();
  P.boss='<h2 id="s-boss" class="sec">'+ICO.crown+'Boss</h2><button class="cl hcard bosscard '+(bossOpen?'':'locked')+'" data-isle="boss">'+dc('rainbow','width:70px;height:46px;right:20px;top:-34px')+'<img src="'+IMG('chef')+'" alt=""><span class="bt2"><b>Final Boss：模擬考</b><small>老師的 7 種題型 · 21 題'+(st.boss.last!=null?' · Last '+st.boss.last+' · Best '+(st.boss.best||0):'')+'</small><span class="hpbar"><i style="width:'+hp+'%"></i></span></span></button>';
  if(!P[homeTab])homeTab='today';
  const TB=[['today',ICO.home,'Today'],['learn',ICO.book,'Learn'],['practice',ICO.target,'Practice'],['weak',ICO.heal,'Weak'],['review',ICO.candy,'Review'],['boss',ICO.crown,'Boss']];
  app.innerHTML=HEAD+'<div class="tpage tp-'+homeTab+'">'+P[homeTab]+'</div>'
  +'<footer class="foot"><span>'+esc(cdGet().name)+' · '+dl+' '+(dl===1?'day':'days')+' left</span></footer>'
  +'<nav class="tabs six">'+TB.map(x=>'<button data-tab="'+x[0]+'"'+(x[0]===homeTab?' class="on"':'')+'><span>'+x[1]+'</span>'+x[2]+'</button>').join('')+'</nav>';
  try{sessionStorage.setItem('cinna-tab',homeTab);}catch(_){}
  if(homeTab==='review'){const wa=$('#wball');if(wa)wa.onclick=()=>sayAll($$('.wrow[data-say]').map(b=>b.dataset.say),wa);}
}
function renderLesson(id){
  const les=id==='R'?2:+id;
  const cats=CATS.filter(c=>(id==='R'?c.lesson<=2:c.lesson===les));
  let h='<header class="top"><button class="back" data-home="1">← Map</button><h1>'+(id==='R'?'L1・L2 期中複習':(les===6?'老師說必考':'L'+les+' · Learn'))+'</h1></header><div class="list">';
  cats.forEach(c=>{
    const ss=SEGS.filter(s=>s.cat===c.id);
    h+='<section class="cat"><h2>'+(c.gAnchor?ICO.book+'Grammar':esc(c.name))+'</h2>';
    ss.forEach(s=>{
      const ok=!!st.cleared[s.id],un=segUnlocked(s);
      const n=s.items.filter(quizzable).length;
      h+='<button class="seg '+(ok?'ok':(un?'':'lock'))+'" '+(un?'data-seg="'+s.id+'"':'disabled')+'><span class="ic">'+(ok?'✓':(un?'▶':ICO.lock))+'</span><span class="tx"><b>'+esc(s.title)+'</b><small>'+n+' points'+(un?'':' · finish previous first')+'</small></span></button>';
    });
    h+='</section>';
  });
  app.innerHTML=h+'</div>';
}
function renderBook(){homeTab='review';renderHome();}
function bookHtml(){
  const es=Object.values(st.wrong);
  let h='<div class="list">';
  if(!es.length)h+='<p class="empty"><img src="'+IMG('berry')+'" alt=""><br>No mistakes. Great!</p>';
  else{
    h+='<p class="hint">一題要「連續答對 3 次」才會消失。目前 '+es.length+' 題。</p><button class="btn pri big" data-wb="1">Start review</button><button class="btn big" id="wball">'+ICO.spk+'Read all</button>';
    es.sort((a,b)=>a.n-b.n).forEach(e=>{
      let t='',z='',sp='',th='';
      if(e.k==='i'){const it=itemByKey[e.key];if(!it)return;t=it.disp||it.es;z=it.zh;sp=it.k==='g'?gFull(it):it.es;
        /* 12/27 14:26：文法題把空格補好，填進去的字標粗 */
        if(it.k==='g'){const ans=it.opts[it.a];if(/＿＿＿/.test(it.es)){const p2=it.es.split('＿＿＿');th=esc(p2[0])+'<em class="fill">'+esc(ans)+'</em>'+esc(p2.slice(1).join('＿＿＿'));}else th=esc(it.es)+' → <em class="fill">'+esc(ans)+'</em>';}}
      else if(e.k==='tf'){t=TF[e.i].fix;z=(TF[e.i].zh?TF[e.i].zh+'　':'')+TF[e.i].why;sp=t;}
      else if(e.k==='x'){const q=mkX(e.id);if(!q)return;t=q.info.es;z=q.info.zh;sp=q.say;}
      else{const P=READ[e.p];const Q=P.qs[e.q];t=Q[0];z=P.title+'：'+Q[1][Q[2]];sp=Q[0]+' '+Q[1][Q[2]];}
      /* 每一題都可以聽：填空題唸完整句子，是非題唸正確寫法，閱讀唸問題＋答案 */
      h+='<div class="wrow'+(sp&&/[a-záéíóúñ]/i.test(sp)?' tap" data-say="'+esc(plain(sp))+'"':'"')+'><b>'+(th||esc(t))+'</b><small>'+esc(z)+'</small><span class="dots">'+'●'.repeat(e.n)+'○'.repeat(3-e.n)+'</span></div>';
    });
  }
  return h+'</div>';
}
function renderZone(z){
  const Z=zoneById[z];const n=zoneCount(z);
  const info={mc:'聽音、西→中、中→西，混在一起選。',cloze:'一句話挖一個空，自己打出來（重音要對）。',trans:'一半中翻西整句打字，一半西翻中選擇。',order:'把打散的單字積木排成正確的句子。',read:'兩篇短文，各三題選擇。',tf:'先判斷對錯；錯的要點出錯的那個字。',qa:'練問答：看問句選對的回答，或看回答猜是在回答哪一句。答完會唸出整組問答。',gram:'只考文法：疑問詞怎麼選、後面接什麼、問句順序、怎麼回答，加上你學過的文法小段。'}[z];
  const reason=n?'':(z==='tf'?'是非題會出你學過的字組成的句子，再多過幾個學習小段就會出現。':(z==='read'?'閱讀短文要裡面的字你都學過才會出，再多過幾個學習小段就會出現。':'先到學習區過幾個小段。'));
  app.innerHTML='<header class="top"><button class="back" data-home="1">← Map</button><h1>'+esc(Z.name)+'</h1></header><div class="list center"><img class="bigst" src="'+IMG(Z.img)+'" alt=""><p>'+esc(info)+'</p>'+(z==='qa'?'':z==='gram'?'<button type="button" class="rlink" data-rule="QWT">'+ICO.book+'Question Words</button>':'<p class="lvchip">'+ICO.star+'Now: '+ZLV[zlv(z)]+'</p>')+'<p class="hint">'+(n?'這一輪 '+n+' 題。要<b>全對</b>（95% 以上）才算過關，錯的會進錯題本。':reason)+'</p>'+(n?'<button class="btn pri big" data-zone="'+z+'">Start</button>':'')+'</div>';
}

/* ---------- 作答畫面 ---------- */
const ACC=['á','é','í','ó','ú','ü','ñ','¿','¡'];
function qShell(ctx){
  app.innerHTML='<header class="qtop"><button class="x" id="qx">✕</button><div class="bar"><i id="qbar" style="width:'+(ctx.done/ctx.total*100)+'%"></i></div>'+(ctx.boss?'<span class="hp">'+ICO.crown+Math.max(0,ctx.total-ctx.done)+'</span>':'<span class="cnt">'+Math.min(ctx.done+1,ctx.total)+'/'+ctx.total+'</span>')+'</header><div id="q" class="qwrap"></div>';
  $('#qx').onclick=()=>modal('<h3>Leave now?</h3><p>This round won’t count.</p>',[{t:'Keep going',cls:'pri'},{t:'Leave',f:()=>{ctx.exit&&ctx.exit();}}]);
}
const isEs=o=>!/[\u4e00-\u9fff]/.test(o);
const spk=t=>'<button class="spk sm" data-say="'+esc(plain(t))+'">'+ICO.spk+'</button>';
/* 單字記法：同一家的字、常見字尾、像英文的字（只顯示真的有關係的） */
let _wz=null;function wZh(es){if(!_wz){_wz={};ALLW.forEach(w=>{if(!_wz[w.es])_wz[w.es]=w.zh.replace(/（.*?）/g,'');});}return _wz[es]||'';}
function memoHtml(es){if(!es)return '';const tips=[],fam=[];
  MEMO_FAM.forEach(([t,ws])=>{if(ws.indexOf(es)>=0){if(tips.length<2)tips.push(t);ws.forEach(x=>{if(x!==es&&fam.indexOf(x)<0)fam.push(x);});}});
  if(!tips.length){const sf=MEMO_SUF.find(([r])=>r.test(es));if(sf)tips.push(sf[1]);}
  const en=MEMO_EN[es];
  if(!tips.length&&!en&&!fam.length)return '';
  return '<div class="memo"><span>Tip</span>'+tips.map(t=>'<p>'+esc(t)+'</p>').join('')+(en?'<p>Like English: '+esc(en)+'</p>':'')+
    (fam.length?'<div class="fam"><em>Word family</em>'+fam.slice(0,6).map(x=>'<span class="fw tap" data-say="'+esc(plain(x.replace(/\/[ao]$/,'')))+'">'+esc(x.replace(/\/[ao]$/,''))+(wZh(x)?'<small>'+esc(wZh(x))+'</small>':'')+'</span>').join('')+'</div>':'')+'</div>';}
function toast(m){const d=document.createElement('div');d.className='toast';d.textContent=m;document.body.appendChild(d);setTimeout(()=>d.remove(),1400);}
function tSecs(q){
  const L=x=>String(x||'').length;
  /* 閱讀：照短文長度給時間。第一題要讀完整篇（約每個字 1 秒），後面兩題回頭找答案（每個字 0.5 秒） */
  if(q.read){const n=tok(q.read.es).length;const first=/ 1\/3$/.test(q.head);return Math.min(90,Math.max(25,Math.round(15+n*(first?1:0.5))));}
  if(q.k==='mc'){if(q.head.indexOf('聽')>=0)return 12;const avg=q.opts.reduce((a,o)=>a+L(o),0)/q.opts.length;const long=L(q.big)+avg*2;return Math.min(25,Math.max(10,Math.round(6+long/8)));}
  if(q.k==='type'&&q.numT){const n=String(q.accept[0]).length;return Math.min(45,Math.max(20,Math.round(10+n*1.2)));} // 數字拼寫：照字長給，doscientos 約 22 秒、novecientos noventa y nueve 約 45 秒
  /* 要手打字的題目都多給時間：整句每個字 4 秒，單字照字長 */
  if(q.k==='type'){if(q.long){const n=tok(String(q.accept[0])).length;return Math.min(90,20+n*4);}const n=String(q.accept[0]).length;return Math.min(40,Math.max(20,Math.round(10+n*1.2)));}
  if(q.k==='order')return Math.min(35,10+q.tokens.length*2);
  if(q.k==='tf')return Math.min(25,Math.max(12,Math.round(8+L(q.big)/8)));
  return 20;
}
/* 12/27 14:31：回答型的題目（問答、問句選回答…）中文先藏，答完才出現；挖空題（句子裡有 ＿＿＿）要靠中文才知道填什麼，照樣顯示 */
function qaHide(q){if(q.k==='tf'&&q.sub)return true; /* 12/28 13:15：是非題的「意思」也答完才出現 */const it=q.item;if(!it||!q.sub)return false;if(it.qaZh)return true;/* 12/27 22:49：只藏「西文問句、要選回答」的；español → ? 這種變形題要靠中文才知道變成什麼，照樣顯示 */return it.k==='g'&&/¿/.test(it.es||'')&&!/→|＿＿＿/.test(it.es||'')&&!/[\u4e00-\u9fff]/.test(it.es||'');}
function renderQ(q,ctx,after){
  if(window.__dbg)window.__cur=q;
  const box=$('#q');
  const useT=st.timer!==false;
  let h='<div class="card">'+(useT?'<div class="tmr" id="tmr"><i id="tmri"></i><span id="tmrs"></span></div>':'')+'<div class="head">'+(q.hico&&ICO[q.hico]?ICO[q.hico]:'')+esc(q.head)+((q.extra||(q.item&&q.item.extra)||(q.read&&q.read.extra))?' <span class="xtra">補充，不一定考</span>':'')+(ctx.requeued?' <em>(try again)</em>':'')+'</div>'+((q.item&&q.item.ctx)?'<p class="qctx">'+esc(q.item.ctx)+'</p>':'')+'';
  if(q.read){h+='<div class="passage"><p class="tap" data-say="'+esc(q.read.es)+'">'+esc(q.read.es)+'</p><details><summary>Chinese</summary><p class="zh">'+esc(q.read.zh)+'</p></details></div>';}
  if(q.k==='tf'){h+='<div class="bigrow tap" data-say="'+esc(plain(q.big))+'"><p class="big sent">'+esc(q.big)+'</p></div>'+(q.sub?'<p class="sub qahide">'+esc(q.sub)+'</p>':'')+'<div class="two"><button class="btn ok" data-tf="1">True ✓</button><button class="btn no" data-tf="0">False ✗</button></div><div id="tfstep"></div>';}
  else{
    h+='<div class="bigrow'+((q.hear||q.autoplay)?' tap" data-say="'+esc(q.say)+'"':'"')+'><p class="big'+(q.k==='type'&&q.long?' sent':'')+'">'+esc(q.big)+'</p></div>';
    if(q.tag)h+='<span class="tag">'+esc(q.tag)+'</span>';
    if(q.sub)h+='<p class="sub'+(qaHide(q)?' qahide':'')+'">'+esc(q.sub)+'</p>'; /* 12/27 14:02：問答題的中文答完才出現 */
    if(q.k==='mc')h+='<div class="opts">'+q.opts.map((o,i)=>'<div class="orow"><button class="opt" data-o="'+i+'">'+esc(o)+((q.gloss&&q.gloss[i])?'<small class="gl" hidden>'+esc(q.gloss[i])+'</small>':'')+'</button>'+((!q.noShow&&isEs(o))?spk(o):((q.gloss&&q.gloss[i]&&isEs(q.gloss[i]))?'<span class="glspk" hidden>'+spk(q.gloss[i])+'</span>':''))+'</div>').join('')+'</div>';
    if(q.k==='type'&&q.learn){h+='<button type="button" class="hintb" id="hintb">'+ICO.bulb+'Hint</button><p class="hintx" id="hintx" hidden></p>';}
    if(q.k==='type'){h+='<div class="typebox"><input id="ans" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="打在這裡"><div class="acc">'+ACC.map(c=>'<button type="button" data-ch="'+c+'">'+c+'</button>').join('')+'</div><button class="btn pri" id="chk">Check</button></div>';}
    if(q.k==='order'){h+='<div class="oans" id="oans"></div><div class="obank" id="obank">'+q.tokens.map((t,i)=>'<button class="chip" data-t="'+i+'">'+esc(t)+'</button>').join('')+'</div><button class="btn pri" id="chk" disabled>Check</button>';}
  }
  h+='<div id="fb"></div></div>';
  box.innerHTML=h;
  let answered=false;let onTimeout=null;
  let tLeft=tSecs(q),tTot=tLeft,tLast=Date.now();
  const tick=()=>{if(answered||!document.body.contains(box)||!$('#tmr'))return;
    const now=Date.now();if(!document.hidden)tLeft-=(now-tLast)/1000;tLast=now;
    const r=Math.max(0,tLeft);$('#tmri').style.width=(r/tTot*100)+'%';$('#tmrs').textContent=Math.ceil(r)+'s';$('#tmr').classList.toggle('low',r<=3);
    if(r<=0){if(onTimeout)onTimeout();else finish(false,'<div class="tout">'+ICO.clock+'Time’s up</div>');return;}
    setTimeout(tick,100);};
  if(useT)setTimeout(tick,100);
  const hb=$('#hintb');
  if(hb){let lv=0;const ans=String(q.accept[0]);
    const mask=n=>ans.split(' ').map(w=>w.slice(0,n)+w.slice(n).replace(/[^\s¿?¡!.,;:]/g,'＿')).join('  ');
    hb.onclick=()=>{lv++;const hx=$('#hintx');hx.hidden=false;
      if(q.k==='type'&&q.long&&lv===1){hx.textContent='Words: '+shuffle(tok(ans)).join('  ／  ');}
      else{hx.textContent=mask(Math.min(lv,3));}
      if(lv>=3)hb.disabled=true;tLeft+=8;tTot=Math.max(tTot,tLeft);};
  }
  let why=[];
  const finish=(ok,extra)=>{try{$$('.qahide').forEach(el=>el.classList.add('shown'));}catch(_){}
    if(answered)return;answered=true;
    extra=(extra||'')+(ok?'':whyHtml(why))+ruleHtml(q.item)+(q.item&&q.item.k==='s'?parseBtn(q.item.es):'');
    try{st.weak=st.weak||{};rulesFor(q.item).forEach(r=>{const w=st.weak[r]=st.weak[r]||{w:0,r:0};if(ok)w.r++;else{w.w++;w.t=Date.now();}});}catch(_){}
    try{if(!q.copy)wkCount(q.item,ok);}catch(_){}
    st.stats.a++;if(ok)st.stats.c++;
    /* 對完答案先唸一次正確的完整句子／字 */
    try{if(st.auto!==false){const sp=q.read?(q.opts&&q.opts[q.a]):((q.info&&q.info.es)||q.say);if(sp)setTimeout(()=>say(plain(String(sp))),250);}}catch(_){}
    if(q.tl){st.tl=st.tl||{};const c=st.tl[q.tl]||0;st.tl[q.tl]=ok?Math.min(2,c+1):Math.max(0,c-1);}
    const fb=$('#fb');
    let right='';
    if(!ok){
      right=(function(){const a=(q.k==='mc'?q.opts[q.a]:(q.k==='type'?q.show:(q.k==='order'?q.exp:(q.t?q.t.fix:''))));return '<div class="rbox'+(a&&isEs(a)?' tap" data-say="'+esc(plain(String(a).split('  /  ')[0]))+'"':'"')+'><span>Answer</span><b>'+esc(a)+'</b></div>';})();
    }
    const i=q.info||{};
    const src=(i.es||i.zh||i.n)?'<div class="src'+(i.es?' tap" data-say="'+esc(plain(i.es))+'"':'"')+'><span>'+(i.qa?'整組問答':i.gram?'文法練習句（依你的弱點編的，不是講義原文）':(/^是非題/.test(i.src||'')?'正確寫法':(/^短文/.test(i.src||'')?'短文原文':'講義原文')))+'</span><b>'+esc(i.es||'')+'</b>'+(i.zh?'<em>'+esc(i.zh)+'</em>':'')+(i.n?'<small>'+esc(i.n)+'</small>':'')+'<small class="from">Source: '+esc(i.src||'')+'</small></div>':'';
    const mine=!ok&&(q.k==='type'||q.k==='order')?(q.k==='type'?($('#ans')||{}).value:''):'';
    const canAp=!ok&&(q.k==='type'||q.k==='order')&&!(extra||'').includes('tout');
    fb.innerHTML='<div class="fbk '+(ok?'good':'bad')+'"><img src="'+IMG(ok?'happy':'sleepy')+'" alt=""><b>'+(ok?'Correct!':'Oops')+'</b></div>'+(extra||'')+right+src+memoHtml(q.item&&q.item.k==='w'?q.item.es:(q.numQ&&q.info?q.info.es:''))+(canAp?'<button class="btn big" id="appeal">I think mine is right too</button>':'')+'<button class="btn pri big" id="nxt">'+(ctx.last?'Done':'Next')+'</button>';
    let res=ok;$('#nxt').onclick=()=>after(res);
    /* 12/28 00:05：打字題答錯，要照著正確答案完整打一遍，Next 才會出現（大小寫、標點不算；「我覺得我也對」按了就不用抄；模擬考不用） */
    let cpUnlock=()=>{};
    if(!ok&&q.k==='type'&&q.accept&&q.accept.length&&!ctx.boss){const nx=$('#nxt');nx.style.display='none';const tgt=String(q.accept[0]);
      const cp=document.createElement('div');cp.className='copyq';cp.innerHTML='<p class="hint">照著正確答案打一遍，打完按「確認」，抄對了才能按 Next：<b class="tap" data-say="'+esc(tgt)+'">'+esc(tgt)+'</b></p><div class="typebox"><input id="cpin" class="tin" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="在這裡打一遍"><div class="acc">'+ACC.map(c=>'<button type="button" data-cpch="'+c+'">'+c+'</button>').join('')+'</div><button class="btn pri" id="cpok" type="button">確認</button></div><p class="cpmsg hint"></p>';
      nx.parentNode.insertBefore(cp,nx);const ci=cp.querySelector('#cpin');let done=false;
      $$('[data-cpch]',cp).forEach(b=>{b.onmousedown=e=>e.preventDefault();b.onclick=()=>{const c=b.dataset.cpch;const s0=ci.selectionStart||ci.value.length,e0=ci.selectionEnd||ci.value.length;ci.value=ci.value.slice(0,s0)+c+ci.value.slice(e0);ci.focus();ci.setSelectionRange(s0+1,s0+1);};});
      cpUnlock=on=>{nx.style.display=(on||done)?'':'none';cp.style.display=on&&!done?'none':'';if(on||done)setTimeout(()=>nx.focus(),30);};
      const chk=()=>{if(done)return;if(q.accept.some(a=>sameAns(a,ci.value))){done=true;ci.classList.add('right');ci.disabled=true;cpUnlock(false);}};
      /* 12/28 00:38：打完自己按確認（或 Enter）才檢查，不會打到一半就被當成抄完（despacho／despacho de abogados） */const cfm=()=>{chk();if(!done){ci.classList.add('wrong');const h=cp.querySelector('.cpmsg');if(h)h.textContent='還沒抄對，再看一次上面的答案';try{ci.focus();}catch(_){}}};ci.addEventListener('input',()=>ci.classList.remove('wrong'));ci.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing&&e.keyCode!==229){e.preventDefault();e.stopPropagation();cfm();}});cp.querySelector('#cpok').onclick=cfm;setTimeout(()=>{try{ci.focus();}catch(_){}},60);}
    /* 「我覺得我的也對」：按了算對；12/27 14:21 加 Undo，按錯可以改回算錯 */
    const ap=$('#appeal');let apOn=false;
    if(ap)ap.onclick=()=>{const b=$('.fbk',fb);
      if(!apOn){apOn=true;res=true;st.stats.c++;try{rulesFor(q.item).forEach(r=>{const w=st.weak[r];if(w){w.w=Math.max(0,w.w-1);w.r++;}});}catch(_){}
        st.appeal=(st.appeal||[]).concat([{key:q.item&&q.item.key,want:q.k==='type'?q.show:q.exp,mine:mine||'',t:Date.now()}]).slice(-50);save();
        ap.textContent='Undo（改回算錯）';ap.classList.add('undo');cpUnlock(true);if(b){b.className='fbk good';b.querySelector('b').textContent='Counted!';}}
      else{apOn=false;res=false;st.stats.c=Math.max(0,st.stats.c-1);try{rulesFor(q.item).forEach(r=>{const w=st.weak[r];if(w){w.w++;w.r=Math.max(0,w.r-1);}});}catch(_){}
        st.appeal=(st.appeal||[]).slice(0,-1);save();
        ap.textContent='I think mine is right too';ap.classList.remove('undo');cpUnlock(false);if(b){b.className='fbk bad';b.querySelector('b').textContent='Oops';}}};
    fb.scrollIntoView({behavior:'smooth',block:'nearest'});
    if(q.say&&!q.read&&(ok||q.k!=='tf'))say(q.say);
    $$('.opt,[data-tf],#chk,.chip,#ans',box).forEach(e=>{e.disabled=true;});
  };
  if(q.k==='mc'){
    $$('.opt',box).forEach(b=>b.onclick=()=>{const i=+b.dataset.o;const ok=i===q.a;b.classList.add(ok?'right':'wrong');$$('.opt',box)[q.a].classList.add('right');$$('.gl,.glspk',box).forEach(e=>e.hidden=false);if(!ok)why=whyMc(q,i);finish(ok);});
    onTimeout=()=>{$$('.opt',box)[q.a].classList.add('right');$$('.gl,.glspk',box).forEach(e=>e.hidden=false);finish(false,'<div class="tout">'+ICO.clock+'Time’s up</div>');};
  }
  if(q.k==='type'){
    const inp=$('#ans');setTimeout(()=>{try{inp.focus({preventScroll:true});}catch(e){}},50);
    $$('[data-ch]',box).forEach(b=>b.onmousedown=e=>e.preventDefault());
    $$('[data-ch]',box).forEach(b=>b.onclick=()=>{const c=b.dataset.ch;const s=inp.selectionStart||inp.value.length,e=inp.selectionEnd||inp.value.length;inp.value=inp.value.slice(0,s)+c+inp.value.slice(e);inp.focus();inp.setSelectionRange(s+1,s+1);});
    const check=()=>{const v=norm(inp.value);if(!v)return;const ok=q.accept.some(a=>sameAns(a,inp.value));inp.classList.add(ok?'right':'wrong');if(!ok)why=whyType(q,inp.value);finish(ok);};
    $('#chk').onclick=check;inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();check();}};
    onTimeout=()=>{if(norm(inp.value)){const ok=q.accept.some(a=>sameAns(a,inp.value));if(ok){inp.classList.add('right');finish(true);return;}inp.classList.add('wrong');why=whyType(q,inp.value);}finish(false,'<div class="tout">'+ICO.clock+'Time’s up</div>');};
  }
  if(q.k==='order'){
    const picked=[];const bank=$$('.chip',box);
    const sync=()=>{ $('#oans').innerHTML=picked.map((i,k)=>'<button class="chip on" data-k="'+k+'">'+esc(q.tokens[i])+'</button>').join(''); bank.forEach((b,i)=>b.classList.toggle('used',picked.indexOf(i)>=0)); $('#chk').disabled=picked.length!==q.tokens.length; $$('#oans .chip').forEach(b=>b.onclick=()=>{if(answered)return;picked.splice(+b.dataset.k,1);sync();}); };
    bank.forEach((b,i)=>b.onclick=()=>{if(answered||picked.indexOf(i)>=0)return;picked.push(i);sync();});
    $('#chk').onclick=()=>{const pt=picked.map(i=>q.tokens[i]);const ok=q.expT?ordSame(pt,q.expT):norm(pt.join(' '))===norm(q.exp);if(!ok)why=whyOrder(q,picked.map(i=>q.tokens[i]));finish(ok);};
    onTimeout=()=>{if(picked.length)why=whyOrder(q,picked.map(i=>q.tokens[i]));finish(false,'<div class="tout">'+ICO.clock+'Time’s up</div>');};
  }
  if(q.k==='tf'){
    const t=q.t;
    $$('[data-tf]',box).forEach(b=>b.onclick=()=>{
      const say1=b.dataset.tf==='1';
      if(t.ok){ finish(say1,t.ok?'<p class="why">'+esc(t.why)+'</p>':''); return; }
      if(say1){ finish(false,'<p class="why">這句其實是錯的。'+esc(t.why)+'</p>'); return; }
      // 判斷為錯 → 點出錯的字
      $$('[data-tf]',box).forEach(x=>x.disabled=true);
      const words=q.big.split(/\s+/);
      const bad=t.bad.split('|').map(tokKey);
      /* 錯的字可能有 1～3 個：全部點完再按確定 */
      try{$$('.qahide').forEach(el=>el.classList.add('shown'));}catch(_){} /* 選了 False 之後要找錯字，意思先給 */
      $('#tfstep').innerHTML='<p class="sub">哪幾個字錯了？可能 1～3 個，全部點完再按「確定」。</p><div class="obank">'+words.map((w,i)=>'<button class="chip" data-w="'+i+'">'+esc(w)+'</button>').join('')+'</div><button class="btn pri" id="tfok" disabled>OK</button>';
      const sel=new Set();
      $$('[data-w]',box).forEach(c=>c.onclick=()=>{if(answered)return;const i=+c.dataset.w;if(sel.has(i)){sel.delete(i);c.classList.remove('sel');}else{sel.add(i);c.classList.add('sel');}$('#tfok').disabled=!sel.size;});
      $('#tfok').onclick=()=>{if(answered||!sel.size)return;
        const picked=[...sel].map(i=>tokKey(words[i]));
        const ok=picked.length===bad.length&&bad.every(b=>picked.indexOf(b)>=0);
        $$('[data-w]',box).forEach(c=>{const k=tokKey(words[+c.dataset.w]);const isBad=bad.indexOf(k)>=0;const was=sel.has(+c.dataset.w);c.classList.remove('sel');if(isBad&&was)c.classList.add('right');else if(isBad){c.classList.add('miss');c.title='這個也錯了，你沒點到';}else if(was)c.classList.add('wrong');});
        $('#tfok').disabled=true;
        const miss=bad.filter(b=>picked.indexOf(b)<0),extra=picked.filter(p=>bad.indexOf(p)<0);
        const note=ok?'':'<p class="why">'+(miss.length?'還有錯的字沒點到：'+esc(miss.join('、'))+'。':'')+(extra.length?' 這些其實沒錯：'+esc(extra.join('、'))+'。':'')+'</p>';
        finish(ok,note+'<p class="why">'+esc(t.why)+'</p>');
      };
    });
  }
  if(q.autoplay&&st.auto)say(q.say);
  else if(q.hear&&st.auto&&q.k!=='tf'&&!q.read)say(q.say);
}


/* ---------- 答錯說明：錯在哪、為什麼 ---------- */
const ART={el:['定冠詞（the，特定的）','陽性','單數'],la:['定冠詞（the，特定的）','陰性','單數'],los:['定冠詞（the，特定的）','陽性','複數'],las:['定冠詞（the，特定的）','陰性','複數'],un:['不定冠詞（a，第一次提到）','陽性','單數'],una:['不定冠詞（a，第一次提到）','陰性','單數'],unos:['不定冠詞（some，第一次提到）','陽性','複數'],unas:['不定冠詞（some，第一次提到）','陰性','複數']};
const PRON=['me','te','se','nos','os'];
function wordWhy(x,y){ // x=你的、y=正確
  const a=deacc(x).replace(/[¿?¡!.,;:]/g,''),b=deacc(y).replace(/[¿?¡!.,;:]/g,'');
  const ax=String(x).toLowerCase().replace(/[¿?¡!.,;:]/g,''),by=String(y).toLowerCase().replace(/[¿?¡!.,;:]/g,'');
  if(ax===by)return '';
  if(a===b)return '「'+x+'」→「'+y+'」只差在重音符號。';
  if(ART[ax]&&ART[by]){const p=ART[ax],q=ART[by],d=[];if(p[0]!==q[0])d.push('這裡要'+q[0].replace(/（.*/,'')+'（'+q[0].replace(/.*（|）/g,'')+'），你選的是'+p[0].replace(/（.*/,''));if(p[1]!==q[1])d.push('名詞是'+q[1]+'，你用了'+p[1]);if(p[2]!==q[2])d.push('名詞是'+q[2]+'，你用了'+p[2]);return '「'+x+'」→「'+y+'」：'+d.join('；')+'。';}
  const F=FORMS(),fx=F[a],fy=F[b];
  if(fx&&fy&&fx.inf&&fy.inf){
    if(fx.inf===fy.inf)return '「'+x+'」是 '+fx.inf+' 的「'+PERS[fx.i]+'」形，這句的主詞要用「'+PERS[fy.i]+'」形 →「'+y+'」。';
    return '「'+x+'」是 '+fx.zh.replace(/的「.*/,'')+'，「'+y+'」是 '+fy.zh.replace(/的「.*/,'')+'，動詞不一樣。';
  }
  if(a.length>2&&a.slice(0,-1)===b.slice(0,-1)&&/[oa]$/.test(a)&&/[oa]$/.test(b))return '「'+x+'」→「'+y+'」：陰陽性不同（-o 陽性、-a 陰性），要跟名詞或說話的人一致。';
  if(a.replace(/e?s$/,'')===b.replace(/e?s$/,'')&&a!==b)return '「'+x+'」→「'+y+'」：單複數不同，'+(b.length>a.length?'這裡要複數。':'這裡要單數。');
  if(a.slice(0,-2)===b.slice(0,-2)&&/(os|as)$/.test(a)&&/(os|as)$/.test(b))return '「'+x+'」→「'+y+'」：陰陽性不同（-os 陽性複數、-as 陰性複數）。';
  if(lev(a,b)<=2&&Math.max(a.length,b.length)>3){
    const cx=String(x).replace(/[¿?¡!.,;:]/g,''),cy=String(y).replace(/[¿?¡!.,;:]/g,'');
    const NM={l:'小寫 L（l）',I:'大寫 i（I）',i:'小寫 i（i）',L:'大寫 L（L）',O:'大寫 O',o:'小寫 o','0':'數字 0',n:'n','ñ':'ñ（有波浪）'};
    const nm=c=>NM[c]||('「'+c+'」');
    let k=0;while(k<cx.length&&k<cy.length&&cx[k]===cy[k])k++;
    if(k<Math.max(cx.length,cy.length)){
      const ux=cx[k]||'',uy=cy[k]||'';
      let m='「'+y+'」的第 '+(k+1)+' 個字母：';
      if(!ux)m+='你少打了 '+nm(uy)+'。';else if(!uy)m+='你多打了 '+nm(ux)+'。';else m+='你打的是 '+nm(ux)+'，應該是 '+nm(uy)+'。';
      if(/[lI]/.test(ux)&&/[lI]/.test(uy))m+='（這兩個字母在螢幕上長得一模一樣，很容易打錯）';
      return m;
    }
    return '「'+x+'」→「'+y+'」：拼字差一點，再看一次字母。';
  }
  const gx=glossOf(x),gy=glossOf(y);
  if(gx||gy)return '「'+x+'」'+(gx?'是「'+gx+'」':'')+'；這裡要「'+y+'」'+(gy?'（'+gy+'）':'')+'。';
  return '';
}
function whyMc(q,i){
  const L=[];
  if(q.gwhy){L.push('你選的「'+q.opts[i]+'」：'+q.gloss[i].replace(/^✓\s*/,''));L.push('正確「'+q.opts[q.a]+'」：'+q.gloss[q.a].replace(/^✓\s*/,''));return L;}
  const x=q.opts[i],y=q.opts[q.a];
  const w=(q.optEs||q.sentence)?wordWhy(x,y):'';
  if(w)L.push(w);
  if(q.gloss&&q.gloss[i]){
    if(q.optEs)L.push('你選的「'+x+'」意思是「'+q.gloss[i]+'」，題目要的是「'+(q.head.indexOf('聽')>=0?y:q.big)+'」。');
    else L.push('你選的「'+x+'」是「'+q.gloss[i]+'」的意思；「'+q.big+'」是「'+y+'」。');
  }
  return L;
}
function whyType(q,v){
  const L=[];const ans=String(q.accept[0]);
  const ut=tok(String(v).trim()),at=tok(ans);
  if(deacc(norm(v))===deacc(norm(ans))){
    const d=[];at.forEach((t,k)=>{if(ut[k]&&norm(ut[k])!==norm(t))d.push('「'+ut[k].replace(/[.,;:?!¿¡]/g,'')+'」→「'+t.replace(/[.,;:?!¿¡]/g,'')+'」');});
    L.push('只差重音符號：'+d.join('、')+'。重音錯也算錯，考試會扣分。');return L;
  }
  const srt=a=>a.map(x=>deacc(norm(x))).sort().join('|');
  if(srt(ut)===srt(at)){const u2=ut.map(u=>at.find(a=>deacc(norm(a))===deacc(norm(u)))||u);const o=whyOrder({exp:ans},u2);o.unshift('字都對，但順序不對。');if(deacc(norm(v))!==deacc(norm(ans))&&norm(ut.join(' '))!==norm(u2.join(' ')))o.push('另外注意重音符號。');return o.slice(0,4);}
  if(ut.length===at.length){at.forEach((t,k)=>{if(norm(ut[k])!==norm(t)){const w=wordWhy(ut[k],t);L.push(w||('第 '+(k+1)+' 個字「'+ut[k]+'」應該是「'+t+'」。'));}});}
  else{
    const un=ut.map(norm),an=at.map(norm);
    const miss=at.filter(t=>un.indexOf(norm(t))<0),extra=ut.filter(t=>an.indexOf(norm(t))<0);
    if(miss.length)L.push('少了：'+miss.join('、'));
    if(extra.length)L.push('多了或拼錯：'+extra.join('、'));
    if(extra.length===1&&miss.length===1){const w=wordWhy(extra[0],miss[0]);if(w)L.push(w);}
  }
  return L.slice(0,4);
}
/* 排序題：完全一樣算對；句子裡只有一個主詞代名詞（yo、tú…）時，它放在別的動詞前面也算對
   例：Yo me presento: soy María. ＝ Me presento: yo soy María. */
const SUBJW=new Set(['yo','tú','él','ella','usted','nosotros','nosotras','vosotros','vosotras','ellos','ellas','ustedes']);
function ordSame(pt,ex){if(ordSame0(pt,ex))return true;return adjSwaps(ex).some(A=>ordSame0(pt,A));}
function ordSame0(pt,ex){if(pt.join('\u0001')===ex.join('\u0001'))return true;
  if(pt.join('\u0001').toLowerCase()===ex.join('\u0001').toLowerCase())return true; // 大小寫不算（No. no estoy… 兩個 no 可以互換）
  if(ex.some(t=>/[¿?]/.test(t)))return false; /* 12/27 16:46：問句不放寬，主詞要照講義放在動詞後面（¿Cómo se llama él?） */
  const lo=a=>a.map(t=>t.toLowerCase());const P=lo(pt),E=lo(ex);
  const sp=E.filter(t=>SUBJW.has(t));if(sp.length!==1||P.filter(t=>SUBJW.has(t)).length!==1||P.indexOf(sp[0])<0)return false;
  const r=a=>a.filter(t=>!SUBJW.has(t)).join('\u0001');if(r(P)!==r(E))return false;
  const i=P.indexOf(sp[0]);const nx=P[i+1];if(!nx)return false;
  // 位置檢查：代名詞後面要接動詞（或 me/te/se、no）
  const F=FORMS();return /^(me|te|se|nos|os|no)$/.test(nx)||!!(F[deacc(nx)]&&F[deacc(nx)].inf);}
function whyOrder(q,picked){
  const L=[];const ut=picked,at=q.expT||tok(q.exp);
  const ix=t=>ut.findIndex(x=>x===t);
  const k=at.findIndex((t,j)=>ut[j]!==t);
  /* 12/28 11:55：時間到或還沒排完時，不要寫「你放 undefined」 */
  if(k>=0&&ut[k]===undefined){L.push(ut.length?'你只排了前 '+ut.length+' 個字（排的順序都對），後面還少了：「'+at.slice(k).join(' ').replace(/ ([.,?!])/g,'$1')+'」':'還沒有排任何字，時間就到了。');return L;}
  if(k>=0)L.push('從第 '+(k+1)+' 個字開始不一樣：你放「'+ut[k]+'」，應該是「'+at[k]+'」。');
  if(ut.length<at.length)L.push('你只排了 '+ut.length+' 個字，還有 '+(at.length-ut.length)+' 個沒排上去。');
  at.forEach((t,j)=>{const lt=t.toLowerCase();
    if(PRON.indexOf(lt)>=0&&at[j+1]&&ix(at[j+1])>=0&&ix(at[j+1])<ix(t))L.push('「'+t+'」要放在動詞「'+at[j+1]+'」前面（me／te／se ＋ 動詞），不能放在後面。');
    if(lt==='no'&&at[j+1]&&ix(at[j+1])<ix(t))L.push('「no」要放在「'+at[j+1]+'」前面（否定放在動詞前）。');
    /* 疑問詞＋名詞黏在一起：¿Cuántos años tiene Pepe? */
    if(/^(qué|cuánt[oa]s?|cuál(es)?)$/i.test(lt)&&at[j+1]&&/^[a-záéíóúñ]+$/i.test(at[j+1])&&!(FORMS()[deacc(at[j+1])]||{}).inf&&ix(at[j+1])!==ix(t)+1)L.push('「'+t+' '+at[j+1]+'」要黏在一起（疑問詞＋名詞＝一塊），後面才接動詞：¿'+t[0].toUpperCase()+t.slice(1)+' '+at[j+1]+' ＋ 動詞 ＋ 誰?');
    if(ART[lt.replace(/^¿/,'')]&&at[j+1]&&ix(at[j+1])!==ix(t)+1){const nx=at[j+1].replace(/[.,?]/g,'');const dd=DICT[nx]||DICT[nx.toLowerCase()]||'';L.push(/^形容詞/.test(dd)?'冠詞「'+t+'」後面接名詞片語（這裡講義是「'+t+' '+nx+' …」）。':'冠詞「'+t+'」要緊接在名詞「'+nx+'」前面。');}
  });
  if(q.expT){const P=at.filter(x=>/^[¿¡?!.,;:]$/.test(x));const bad=ut.length>=at.length&&P.some(p=>at.indexOf(p)!==ut.indexOf(p));if(bad)L.push('標點也要放對：¿ 放在問句最前面，? 和 . 放在最後面，逗號 , 放在要停頓的地方。');}
  else if(at[0]&&/^[¿¡]?[A-ZÁÉÍÓÚÑ]/.test(at[0])&&ut[0]!==at[0])L.push('小技巧：「'+at[0]+'」開頭是大寫（或有 ¿），代表它是句子的第一個字。');
  const last=at[at.length-1];if(!q.expT&&/[.?!]$/.test(last)&&ut[ut.length-1]!==last)L.push('小技巧：「'+last+'」後面有標點，要放在最後一個。');
  return Array.from(new Set(L)).slice(0,4);
}
function rulesFor(it){
  if(!it)return [];
  if(it.k==='g'||segById[it.seg]&&segById[it.seg].gram)return [it.seg];
  const t=it.es||'';const o=[];RXS.forEach(r=>{if(o.length<2&&r.re.test(t)&&o.indexOf(r.seg)<0)o.push(r.seg);});return o;
}
/* 文法說明裡的西文例子：每一格／每一行都加小喇叭 */
function esPart(t){return String(t).replace(/[（(][^）)]*[\u4e00-\u9fff][^）)]*[）)]/g,' ').replace(/[\u3000-\u9fff\uff00-\uffef→＋=＝]+/g,' ').replace(/\s+/g,' ').trim();}
function addSpk(root){if(!root)return;root.querySelectorAll('.gbody td,.gbody li').forEach(el=>{if(el.dataset.say||el.querySelector('[data-say]'))return;const t=esPart(el.innerText);if((t.match(/[a-záéíóúñ]/gi)||[]).length<2)return;if(/^[-–]/.test(t))return;
  el.classList.add('tap','gs');el.dataset.say=t;});}
function ruleModal(sid){
  const g=segById[sid];if(!g)return;
  const m=document.createElement('div');m.className='modal';
  m.innerHTML='<div class="mbox gbox"><h3>'+ICO.book+esc(g.title)+'</h3>'+g.items.filter(x=>x.k==='r').map(x=>'<div class="gcard"><h3>'+esc(x.title)+'</h3><div class="gbody">'+x.html+'</div></div>').join('')+'<div class="mbtns"><button class="btn pri" data-gx="1">Got it</button></div></div>';
  document.body.appendChild(m);addSpk(m);
  m.addEventListener('click',e=>{if(e.target.closest('.spk,.tap'))return;if(e.target===m||e.target.closest('[data-gx]'))m.remove();});
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-rule]');if(b)ruleModal(b.dataset.rule);});
function whyHtml(L){return L.length?'<div class="whyx"><span>'+ICO.q+'Why</span><ul>'+L.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div>':'';}
function ruleHtml(it){const r=rulesFor(it).filter(id=>segById[id]&&segById[id].items.some(x=>x.k==='r'));return r.length?'<div class="rlinks">'+r.map(id=>'<button type="button" class="rlink" data-rule="'+id+'">'+ICO.book+'Grammar: '+esc(segById[id].title.replace(/^📘\s*/,''))+'</button>').join('')+'</div>':'';}


/* ---------- 拆句：每個字是什麼 ---------- */
let _inf=null;function INF(){if(_inf)return _inf;_inf={};ALLW.forEach(w=>{if(/^v/.test(w.pos||''))expand(w.es).forEach(x=>{if(x.indexOf(' ')<0)_inf[deacc(x)]=w.zh;});});return _inf;}
let _nw=null;function NUMW(){if(_nw)return _nw;_nw={};for(let n=0;n<2000;n++){const t=numToEs(n);if(t&&t.indexOf(' ')<0&&!(deacc(t) in _nw))_nw[deacc(t)]=n;}_nw.cien=100;_nw.ciento=100;_nw.mil=1000;return _nw;}
const GRPN=['冠詞','所有格','疑問詞','介系詞','主詞','動詞前小字','指示詞'];
function parseSent(es){
  const raw=tok(plain(es));const W=WORDS(),F=FORMS();const out=[];
  raw.forEach((t,i)=>{
    const w=t.replace(/[¿?¡!.,;:()"“”]/g,'');if(!w)return;const lk=w.toLowerCase(),k=deacc(w);
    const prev=i>0?deacc(raw[i-1].replace(/[¿?¡!.,;:()]/g,'')):'';
    let lab='',cls='o';
    const gi=CLOSED.findIndex(g=>g[lk]);const ex=EXTRA.find(g=>g[lk]);
    if((DETS.has(prev)&&W[k]&&W[k].cls==='n')||nounFirst(k,prev)){lab='名詞：'+(W[k]||nounOf(k)).zh;cls='n';}
    else if(gi>=0){lab=GRPN[gi]+'：'+CLOSED[gi][lk];cls=gi===4?'s':'f';}
    else if(NUMW()[k]!==undefined&&!/^un[ao]?$/.test(k)){lab='數字：'+NUMW()[k];}
    else if(F[k]&&F[k].inf){let fe=F[k];if(fe.alt){const PI={me:[0],te:[1],se:[2,5],nos:[3],os:[4]};const refl=!!(PI[prev]&&PI[prev].indexOf(fe.i)>=0);if(/se$/.test(fe.inf)!==refl)fe=fe.alt;}lab='動詞：'+fe.zh;cls='v';} // 小字跟動詞同一個人（me presento、se llama）才是代名動詞；te presento、le presento 是一般動詞
    else if(ex){lab=ex[lk];cls='f';}
    else if(W[k]&&!(DICT[lk]&&!/[\u4e00-\u9fff]/.test(W[k].zh))){lab=CLSN[W[k].cls]+'：'+W[k].zh;cls=W[k].cls==='n'?'n':(W[k].cls==='adj'?'a':'o');}
    else if(INF()[k]){lab='動詞原形：'+INF()[k];cls='v';}
    else if(DICT[lk]||DICT[k]){const d=DICT[lk]||DICT[k];lab=d;cls=/^動詞/.test(d)?'v':(/^名詞/.test(d)?'n':(/^形容詞/.test(d)?'a':(/^主詞/.test(d)?'s':'o')));}
    else if(/^\d/.test(w)){lab='數字：'+w+'（電話、門牌或年份照念）';}
    else if(/@/.test(w)||/_/.test(w)){lab='電子郵件／帳號：照抄';}
    else if(/^[A-ZÁÉÍÓÚÑ]/.test(w)){lab='名字：'+w+'（照抄）';}
    else if(DETS.has(prev)){lab='名詞（還沒教過的字）';cls='n';}
    else {lab='（還沒教過的字）';}
    out.push({w:w,lab:lab,cls:cls});
  });
  /* ir a ＋ 原形：a 不是「到」，是「要、打算」句型的一部分 */
  const IRF=/^(voy|vas|va|vamos|vais|van)$/i;
  /* 問句開頭的 a／de／en／con：是後面動詞要的介系詞，跟著疑問詞跑到最前面 */
  out.forEach((x,n)=>{if(n===0&&/^(a|de|en|con)$/i.test(x.w)&&out[1]&&/^(qué|quién|quiénes|dónde|cuál|cuáles)$/i.test(out[1].w)){const lw=x.w.toLowerCase();
    const rest=out.map(o=>o.w.toLowerCase()).join(' ');
    x.lab=/dedic/.test(rest)?'介系詞：dedicarse a（從事…）的 a，跟著疑問詞放最前面':'介系詞：'+({a:'到、給、對',de:'從、的、關於',en:'在',con:'跟、和'}[lw])+'（跟著疑問詞放最前面）';}});
  /* un poco ＝ 一點：poco 單獨是「很少」，前面有 un 就變「一點」 */
  out.forEach((x,n)=>{if(x.w.toLowerCase()==='poco'&&n>0&&out[n-1].w.toLowerCase()==='un'){out[n-1].lab='un poco：一點（un 這裡不是「一個」）';x.lab='un poco：一點';}});
  out.forEach((x,n)=>{if(x.w.toLowerCase()==='a'&&n>0&&IRF.test(out[n-1].w)&&out[n+1]&&/(ar|er|ir)$/i.test(out[n+1].w))x.lab='ir a ＋ 原形：要、打算（做某事）';});
  return out;
}
function parseHtml(es){return '<div class="pz">'+parseSent(es).map(x=>'<button type="button" class="pw c'+x.cls+'" data-pw="'+esc(x.w)+'"><b>'+esc(x.w)+'</b><small>'+esc(x.lab||'—')+'</small></button>').join('')+'</div>';}
document.addEventListener('click',e=>{const b=e.target.closest('[data-pw]');if(!b)return;b.classList.add('pon');setTimeout(()=>b.classList.remove('pon'),500);say(b.dataset.pw);});
document.addEventListener('click',e=>{const b=e.target.closest('[data-parse]');if(!b)return;const n=b.nextElementSibling;if(n&&n.classList.contains('pzw')){n.hidden=!n.hidden;b.innerHTML=n.hidden?ICO.glass+'Breakdown':ICO.glass+'Hide';}});
function parseBtn(es){return '<button type="button" class="rlink pbtn" data-parse="1">'+ICO.glass+'Breakdown</button><div class="pzw" hidden>'+parseHtml(es)+'</div>';}
/* ---------- 一輪考試（各區共用）---------- */
function runSet(opts){
  // opts: {descs, title, requeue, boss, onEnd(res), exit, wb}
  const queue=opts.descs.slice();
  const res={n:queue.length,first:0,right:0,failed:false,done:0,log:[]};
  const total=queue.length;
  const ctx={done:0,total:total,boss:opts.boss,exit:opts.exit,requeued:false,last:false};
  const loop=()=>{
    if(!queue.length){opts.onEnd(res);return;}
    const d=queue.shift();
    let q=mk(d);
    if(!q){loop();return;}
    ctx.requeued=!!d._re;ctx.last=queue.length===0;
    qShell(ctx);
    renderQ(q,ctx,ok=>{
      if(opts.onAns)try{opts.onAns(d,ok);}catch(_){}
      if(!d._re){res.first++;if(ok)res.right++;}
      if(ok){if(d.t!=='copy'&&d.k!=='num'&&!opts.noBook)markRight(d);ctx.done=Math.min(ctx.done+1,total);}
      else{
        if(d.t!=='copy'&&d.k!=='num'&&!opts.noBook)addWrong(d);
        if(opts.boss){res.failed=true;save();opts.onEnd(res);return;}
        if(opts.requeue){
          let nd=Object.assign({},d,{_re:true});
          if(d.k==='i'&&d.t!=='copy'&&!opts.keepType&&!d.keepT){const it=itemByKey[d.key];const ts=(d.learn?learnTypes(it):types(it)).filter(t=>t!==d.t);nd.t=ts.length?(it.k==='w'?wPick(ts):pick(ts,1)[0]):d.t;}
          queue.push(nd);
          // 先把再講一次的卡片放在前面
          if(!d._re)ctx.total=total;
        }else ctx.done=Math.min(ctx.done+1,total);
      }
      save();
      loop();
    });
  };
  loop();
}
const homeBtn=()=>go('home');

/* ---------- 學習區：教學＋小考 ---------- */
/* 只出學過的課：文法／弱點段的句子，如果用到還沒學到的課的單字，先不出 */
let _wl=null;function wordLesson(){if(_wl)return _wl;_wl={};ALLW.forEach(w=>{const sg=segById[w.seg];if(!sg||sg.gram)return;const L=sg.lesson||3;expand(w.es).forEach(x=>{tok(plain(x)).forEach(t=>{const k=deacc(t.replace(/[¿?¡!.,;:()]/g,''));if(k.length>2&&(!_wl[k]||_wl[k]>L))_wl[k]=L;});});
  try{const c=conj(expand(w.es)[0]);if(c)c.forEach(r=>{const k=deacc(r.base.split(' ').pop());if(k.length>2&&(!_wl[k]||_wl[k]>L))_wl[k]=L;});}catch(_){}});return _wl;}
function itemLesson(it){const W=wordLesson();const txt=it.k==='g'?gFull(it):(it.es||'');let m=1;tok(plain(txt)).forEach(t=>{const k=deacc(t.replace(/[¿?¡!.,;:()]/g,''));if(W[k]&&W[k]>m)m=W[k];});return m;}
function learnedLesson(){let m=3;ORDER.forEach(id=>{if(st.cleared[id]){const sg=segById[id];if(!sg.gram&&sg.lesson>m)m=sg.lesson;}});const r=st.resume&&segById[st.resume.seg];if(r&&!r.gram&&r.lesson>m)m=r.lesson;return m;}
function gramItems(seg){if(!seg.gram)return seg.items;const L=learnedLesson();
  const keep=seg.items.filter(it=>!(it.k==='s'||it.k==='g')||itemLesson(it)<=L);
  return keep.filter(quizzable).length>=4?keep:seg.items;}
function partsOf(seg){
  const parts=[];let cur={items:[],q:0};
  gramItems(seg).forEach(it=>{
    const qz=quizzable(it);
    if(qz&&cur.q>=8){const tail=[];while(cur.items.length&&cur.items[cur.items.length-1].k==='n')tail.unshift(cur.items.pop());parts.push(cur);cur={items:tail,q:0};}
    cur.items.push(it);if(qz)cur.q++;
  });
  if(cur.items.length)parts.push(cur);
  if(parts.length>1&&parts[parts.length-1].q<3){const l=parts.pop();parts[parts.length-1].items=parts[parts.length-1].items.concat(l.items);parts[parts.length-1].q+=l.q;}
  return parts;
}
function startSeg(id,partIdx){
  const seg=segById[id];const parts=partsOf(seg);
  const pi=partIdx||0;
  st.resume={seg:id,part:pi};save();
  if(pi>=parts.length){finalQuiz(seg,parts);return;}
  const dr=st.draft&&st.draft[id];
  teach(seg,parts,pi,(dr&&dr.pi===pi&&dr.page)||0);
}

/* ---------- 教學頁打字：冠詞、中文、動詞變化 ---------- */
const PERS=['yo','tú','él / ella / usted','nosotros/as','vosotros/as','ellos / ellas / ustedes'];
const REFL=['me','te','se','nos','os','se'];
const IRR={decir:['digo','dices','dice','decimos','decís','dicen'],pedir:['pido','pides','pide','pedimos','pedís','piden'],dar:['doy','das','da','damos','dais','dan'],entender:['entiendo','entiendes','entiende','entendemos','entendéis','entienden'],preferir:['prefiero','prefieres','prefiere','preferimos','preferís','prefieren'],saber:['sé','sabes','sabe','sabemos','sabéis','saben'],sentir:['siento','sientes','siente','sentimos','sentís','sienten'],recordar:['recuerdo','recuerdas','recuerda','recordamos','recordáis','recuerdan'],repetir:['repito','repites','repite','repetimos','repetís','repiten'],despedir:['despido','despides','despide','despedimos','despedís','despiden'],incluir:['incluyo','incluyes','incluye','incluimos','incluís','incluyen'],ser:['soy','eres','es','somos','sois','son'],estar:['estoy','estás','está','estamos','estáis','están'],tener:['tengo','tienes','tiene','tenemos','tenéis','tienen'],hacer:['hago','haces','hace','hacemos','hacéis','hacen'],ir:['voy','vas','va','vamos','vais','van'],poder:['puedo','puedes','puede','podemos','podéis','pueden'],querer:['quiero','quieres','quiere','queremos','queréis','quieren']};
function conj(inf){
  const w=inf.trim().split(/\s+/);let v=w[0];const rest=w.slice(1).join(' ');let refl=false;
  if(/se$/.test(v)&&v.length>4){refl=true;v=v.slice(0,-2);}
  let f=IRR[v];
  if(!f){const st0=v.slice(0,-2),e=v.slice(-2);
    const E={ar:['o','as','a','amos','áis','an'],er:['o','es','e','emos','éis','en'],ir:['o','es','e','imos','ís','en']}[e];
    if(!E)return null;f=E.map(x=>st0+x);}
  return f.map((x,i)=>({base:(refl?REFL[i]+' ':'')+x,rest:rest}));
}
const FEM_EL=['agua','ama','aula','área','hambre','alma','águila','hacha','arma'];
function genderForms(es){
  const ws=es.split(' ');let m=[],f=[];
  ws.forEach(w=>{const v=expand(w);let a=v[0],b=v[1]||v[0];if(v[1]&&/a$/.test(a)&&/o$/.test(b)){const t=a;a=b;b=t;}m.push(a);f.push(b);});
  return {m:m.join(' '),f:f.join(' ')};
}
function artFor(word,fem,pl){
  if(pl)return fem?'las':'los';
  if(fem&&FEM_EL.indexOf(word.split(' ')[0].toLowerCase())>=0)return 'el';
  return fem?'la':'el';
}
/* 中文異體字當成一樣：姐＝姊、台＝臺、裡＝裏、妳＝你、着＝著、么＝麼、爲＝為… */
const ZHV={'姐':'姊','臺':'台','裏':'裡','妳':'你','着':'著','么':'麼','爲':'為','綫':'線','衆':'眾','峯':'峰','啓':'啟','秘':'祕','痴':'癡','麪':'麵','麫':'麵','面':'麵','祢':'你','她':'他','它':'他','牠':'他','祇':'只','隻':'只','於':'于','嗎':'嗎','吧':'吧','哪':'那','喫':'吃','歲':'歲','粧':'妝','檯':'台','枱':'台','鬆':'松'};
const zhN=s=>String(s).replace(/[\s，,。.、；;：:！!？?「」『』“”"'‘’／/～~—\-…＝=]/g,'').replace(/[姐臺裏妳着么爲綫衆峯啓秘痴麪麫面祢她它牠祇隻於喫粧檯枱鬆]/g,c=>ZHV[c]||c);
function zhRefs(zh){
  const raw=String(zh);const strip=raw.replace(/[（(][^）)]*[）)]/g,'');
  const r=[zhN(raw),zhN(strip)];
  strip.split(/[、，,／/；;]|或/).forEach(x=>{x=zhN(x);if(x)r.push(x);});
  r.slice().forEach(x=>{if(/住在/.test(x))r.push(x.replace(/住在/g,'住'));}); // 住在哪裡＝住哪裡
  return r.filter(Boolean);
}
function lcs(a,b){const m=a.length,n=b.length;if(!m||!n)return 0;let p=new Array(n+1).fill(0);for(let i=1;i<=m;i++){const c=new Array(n+1).fill(0);for(let j=1;j<=n;j++)c[j]=a[i-1]===b[j-1]?p[j-1]+1:Math.max(p[j],c[j-1]);p=c;}return p[n];}
/* 中文同義說法：談／聊／講＝說，「說話、說一下、說說」都當成「說」 */
const ZSYN=[
 [/[談聊講]/g,'說'],[/說(話|一下|說)/g,'說'],
 [/有空/g,'有時間'],[/(哪兒|哪邊)/g,'哪裡'],[/住在/g,'住'],[/甚麼/g,'什麼'],
 [/(這位|這個)/g,'這'],[/(那位|那個)/g,'那'],
 [/(不好意思|抱歉)/g,'對不起'],[/(感謝|多謝)/g,'謝謝'],[/(掰掰|拜拜|再會)/g,'再見'],[/(哈囉|嗨|您好)/g,'你好'],
 [/(多大|幾歲了)/g,'幾歲'],[/電話號碼/g,'電話'],[/多少錢/g,'多少'],[/教授/g,'老師'],
 [/(在哪工作|在哪上班)/g,'在哪裡工作'],[/上班/g,'工作'],[/(名字叫|名叫)/g,'叫'],
 [/(幸會|很開心認識|很高興見到)/g,'很高興認識'],
 [/[呢啊喔吧呀啦嘛]$/,''],[/一下/g,''],
 /* 親戚：西文一個字、中文分好幾種，寫總稱或其中一個都算對（-os 複數也可能是男女都有） */
 [/([幾一兩二三四五六七八九十])位/g,'$1個'],
 [/(叔叔阿姨|叔伯阿姨)們?/g,'Ⓣ'],[/(叔叔|伯伯|舅舅|姑丈|姨丈)們?/g,'Ⓣ'],[/(阿姨|姑姑|嬸嬸|舅媽)們?/g,'Ⓣf'],
 [/(姪子外甥|姪子姪女|外甥外甥女|姪子女|姪甥)們?/g,'Ⓢ'],[/(外甥女|姪女)們?/g,'Ⓢf'],[/(姪子|外甥)們?/g,'Ⓢ'],
 [/(孫子孫女|孫子女)們?/g,'Ⓝ'],[/(外孫女|孫女)們?/g,'Ⓝf'],[/(外孫|孫子)們?/g,'Ⓝ'],
 [/(爺爺奶奶|外公外婆|祖父母)/g,'Ⓐ'],
 [/(堂表|堂|表)兄弟姊妹/g,'Ⓟ'],[/(堂表|堂|表)兄弟/g,'Ⓟm'],[/(堂表|堂|表)姊妹/g,'Ⓟf'],
 [/(姻親兄弟|姊夫|妹夫|小舅子|大伯)/g,'Ⓒ'],[/(姻親姊妹|嫂子|弟媳|小姨子|大姑)/g,'Ⓒf'],
 [/(兄弟姊妹|兄弟)們?/g,'Ⓗ']];
const zhSyn=x=>ZSYN.reduce((t,[r,w])=>t.replace(r,w),String(x));
function zhOk(inp,refs){refs=refs.map(zhSyn);const v=zhSyn(zhN(inp));if(!v)return false;if(refs.indexOf(v)>=0)return true;const full=refs[1]||refs[0];const f2=full.replace(/^(還有|而且)/,'');if(f2!==full&&v===f2)return true; /* 開頭的「還有」（Y…）可省略 */
  return full.length>=6&&(lcs(v,full)/Math.max(full.length,v.length)>=.85||(f2!==full&&lcs(v,f2)/Math.max(f2.length,v.length)>=.85));}
function fieldsFor(it){
  // 回傳這一列要打的格子
  const F=[];const pos=it.pos||'';const proper=/^[A-ZÁÉÍÓÚÑ]/.test(it.es);
  if(it.k==='w'&&/^n\./.test(pos)){
    const pl=/pl\./.test(pos);
    if(/m\.\/f\./.test(pos)){
      const g=genderForms(it.es);
      F.push({lab:'Masculine（冠詞＋字）',kind:'es',acc:[artFor(g.m,false,pl)+' '+g.m],say:g.m});
      F.push({lab:'Feminine（冠詞＋字）',kind:'es',acc:[artFor(g.f,true,pl)+' '+g.f],say:g.f});
    }else{
      const fem=/^n\.f/.test(pos);
      const acc=[];expand(it.es).forEach(v=>{acc.push(artFor(v,fem,pl)+' '+v);if(proper)acc.push(v);});
      F.push({lab:'Article + Spanish',kind:'es',acc:acc,say:plain(it.es)});
    }
  }else if(it.k==='w'&&/^v\.( pron\.| refl\.)?$/.test(pos.trim())&&!/\s/.test(it.es.trim())){
    const infs=expand(it.es).concat([it.es]);
    const fi={lab:'Infinitive',kind:'es',acc:infs,say:plain(it.es),inf:true};F.push(fi);
    const c=conj(expand(it.es)[0]);
    if(c){
      const restAlt=r=>{if(!r)return [''];const e=expand(r);const o=[''];e.forEach(x=>{o.push(' '+x);if(/[aoe]$/.test(x))o.push(' '+x+'s');});return o;};
      c.forEach((x,i)=>{const acc=restAlt(x.rest).map(r=>x.base+r);F.push({lab:PERS[i],kind:'es',acc:acc,say:x.base,conj:true});});
    }
  }else if(it.k==='s'&&tok(plain(it.es)).length>8){
    // 長句分段打：在 y／pero／porque／逗號前切，每段 3–5 個字
    const T=tok(plain(it.es));const ch=[];let cur=[];
    T.forEach((t,i)=>{const lk=t.toLowerCase();
      if(cur.length>=3&&(['y','pero','porque','o','que'].indexOf(lk)>=0))
        {ch.push(cur);cur=[];}
      cur.push(t);
      if(/,$/.test(t)&&cur.length>=3){ch.push(cur);cur=[];}
      else if(cur.length>=5&&i<T.length-2){ch.push(cur);cur=[];}
    });
    if(cur.length){if(cur.length<=2&&ch.length)ch[ch.length-1]=ch[ch.length-1].concat(cur);else ch.push(cur);}
    ch.forEach((c,i)=>{const txt=c.join(' ');F.push({lab:'Spanish (part '+(i+1)+'/'+ch.length+')',kind:'es',acc:[txt],ph:c[0]+' … （'+c.length+' 個字）',say:txt.replace(/[¿?¡!.,;:]/g,'')});});
  }else{
    F.push({lab:'Spanish',kind:'es',acc:expand(it.es).concat([it.es]),say:plain(it.es)});
  }
  /* 句子裡沒寫 usted 時（¿Dónde vive?），動詞本身分不出「他」還是「您」，兩個都算對 */
  const zr=zhRefs(it.zh);if(/您/.test(it.zh)&&!/\busted(es)?\b/i.test(it.es))zr.slice().forEach(x=>zr.push(x.replace(/您/g,'他')));
  F.push({lab:'Chinese',kind:'zh',refs:zr});
  return F;
}

let TYF={},tyN=0;
function tyHtml(it){
  const F=fieldsFor(it);let h='<div class="tty">';let infId=null;let conjOpen=false;
  const inp=(id,f,lock)=>{const long=f.kind!=='zh'&&String((f.acc&&f.acc[0])||'').length>18;
    const at=' data-f="'+id+'" data-k="'+esc(f._k||'')+'"'+(lock?' data-lock="'+lock+'" disabled':'')+' autocomplete="off" '+(f.kind==='zh'?'':'autocapitalize="off" autocorrect="off" spellcheck="false" lang="es"')+' enterkeyhint="next"'+(f.ph?' placeholder="'+esc(f.ph)+'"':'');
    return '<div class="tf"><label>'+esc(f.lab)+'</label><div class="tfi">'+(long?'<textarea class="tin long" rows="1"'+at+'></textarea>':'<input class="tin'+(f.kind==='zh'?' zh':'')+'" type="text"'+at+'>')+'<span class="tok"></span></div><div class="tfwhy" hidden></div></div>';};
  const conjs=F.filter(f=>f.conj);
  F.forEach((f,fi)=>{
    f._k=it.key+'|'+fi;const id='f'+(tyN++);TYF[id]=f;
    if(f.inf)infId=id;
    if(f.conj){
      if(!conjOpen){conjOpen=true;h+='<div class="cgrid off"><div class="chd">現在式變化（先打對原形才能打）</div>';}
      h+=inp(id,f,infId);
      if(f===conjs[conjs.length-1]){h+='<button type="button" class="link" data-showc="1">Conjugation</button><div class="ctab" hidden>'+conjs.map((c,i)=>'<span>'+esc(PERS[i])+'</span><b>'+esc(c.acc[0])+'</b>').join('')+'</div></div>';}
      return;
    }
    h+=inp(id,f,null);
  });
  return h+'</div>';
}
function teach(seg,parts,pi,page){
  TYF={};
  const part=parts[pi];
  const PG=[];let cur=[],w=0;
  part.items.filter(it=>it.k!=='g').forEach(it=>{const iw=it.k==='r'?3:1;if(cur.length&&w+iw>6){PG.push(cur);cur=[];w=0;}cur.push(it);w+=iw;});
  if(cur.length)PG.push(cur);if(!PG.length)PG.push([]);
  /* 說明（例如「地址可以這樣問：」）不要卡在頁尾，跟著下一頁的例句一起 */
  for(let i=0;i<PG.length-1;i++){while(PG[i].length>1&&PG[i][PG[i].length-1].k==='n')PG[i+1].unshift(PG[i].pop());}
  const pages=PG.length;
  const rows=PG[page]||[];
  let h='<header class="top"><button class="back" id="tback">← Exit</button><h1>'+esc(seg.title)+'</h1></header><div class="tmeta">Part '+(pi+1)+'/'+parts.length+' · Page '+(page+1)+'/'+pages+' · '+(seg.gram?'先看懂規則，再聽例句':'聽、看，再自己打一遍')+'</div><div class="tlist" id="tlist">';
  rows.forEach(it=>{
    if(it.k==='n'){h+='<div class="trow note"><p>'+esc(it.txt)+'</p></div>';return;}
    if(it.k==='r'){h+='<div class="gcard"><h3>'+ICO.book+esc(it.title)+'</h3><div class="gbody">'+it.html+'</div></div>';return;}
    const same=(it.disp||it.es)===it.es;
    /* 用 Y／Pero… 開頭、接著上一句講的句子：上面加一行小字，標出前一句 */
    let pv='';if(it.k==='s'&&/^[¿¡]?(Y|E|Pero|Entonces|También|Pues)\b/.test(it.es)){const si=seg.items.indexOf(it);for(let j=si-1;j>=0;j--){const p=seg.items[j];if(p.k==='s'){pv='<span class="prevs">接上一句：'+esc(p.es)+'（'+esc(p.zh.replace(/[。．]$/,''))+'）</span>';break;}if(p.k==='r')break;}}
    h+='<div class="trow"><div class="tx">'+pv+'<button class="es" data-reveal="1" data-say="'+esc(plain(it.es))+'">'+esc(it.es)+'</button>'+(it.k==='w'&&it.pos?'<span class="tag">'+esc(it.pos)+'</span>':'')+'<span class="zh">'+esc(it.zh)+'</span>'+(same?'':'<span class="orig">Handout: '+esc(it.disp)+'</span>')+(it.n?'<span class="nt">'+esc(it.n)+'</span>':'')+(isExample(it)?'<div class="exnote">'+ICO.eye+'只看就好：這是讀法範例，不用背、不會考</div>':((it.k==='s'?parseBtn(it.es):'')+(seg.gram?'':tyHtml(it))))+'</div></div>';
  });
  h+='</div><div class="tbar"><button class="btn" id="tall">▶ Read all</button><button class="btn" id="tcover">Hide Spanish</button></div><div class="tbar">'+(page>0?'<button class="btn big" id="tprev">Back</button>':'')+'<button class="btn pri big" id="tnext">'+(page+1<pages?'Next':'Start quiz')+'</button></div>';
  app.innerHTML=h;
  $('#tback').onclick=()=>{go('lesson',seg.lesson<=2?'R':String(seg.lesson));};
  addSpk(app);
  $('#tall').onclick=e=>sayAll(rows.filter(i=>i.k!=='n'&&i.k!=='r').map(i=>plain(i.es)),e.target);
  $('#tcover').onclick=()=>{$('#tlist').classList.toggle('cover');};
  $$('[data-reveal]').forEach(b=>b.onclick=e=>{e.stopPropagation();const l=$('#tlist');if(l&&l.classList.contains('cover')&&!b.classList.contains('shown')){b.classList.add('shown');return;}tapSay(b);});
  const ins=$$('.tin',app);
  st.draft=st.draft||{};const DR=st.draft[seg.id]=st.draft[seg.id]||{v:{}};DR.pi=pi;DR.page=page;DR.v=DR.v||{};save();
  let dT=null;const keep=inp=>{if(!inp.dataset.k)return;if(inp.value)DR.v[inp.dataset.k]=inp.value;else delete DR.v[inp.dataset.k];clearTimeout(dT);dT=setTimeout(save,400);};
  const left=()=>ins.filter(x=>!x.classList.contains('right')).length;
  const nb=$('#tnext');const label=nb.textContent;
  const upd=()=>{const n=left();nb.disabled=n>0;nb.textContent=n?(n+' left to fix'):label;};
  const chk=(inp,force)=>{
    const f=TYF[inp.dataset.f];const v=inp.value;let ok=false;
    if(f.kind==='zh')ok=zhOk(v,f.refs);
    else{const nv=norm(v);ok=!!nv&&f.acc.some(a=>sameAns(a,v));}
    const mk=inp.nextElementSibling;
    inp.classList.toggle('right',ok);inp.classList.toggle('wrong',!ok&&!!v.trim()&&force);
    mk.textContent=ok?'✓':(v.trim()&&force?'✗':'');
    const wy=inp.closest('.tf').querySelector('.tfwhy');
    if(wy){if(!ok&&force&&v.trim()&&f.kind!=='zh'){const L=whyType({accept:f.acc},v);wy.innerHTML=L.length?ICO.q+L.map(esc).join('<br>'+ICO.q):'';wy.hidden=!L.length;}else if(ok||!force){wy.hidden=true;}}
    if(inp.tagName==='TEXTAREA'){inp.style.height='auto';inp.style.height=inp.scrollHeight+'px';}
    if(ok&&!inp.dataset.done){inp.dataset.done='1';if(f.kind==='es')say(f.say);}
    if(f.inf){$$('.tin[data-lock="'+inp.dataset.f+'"]',app).forEach(x=>{x.disabled=!ok;});const g=inp.closest('.tty').querySelector('.cgrid');if(g)g.classList.toggle('off',!ok);}
    upd();return ok;
  };
  ins.forEach((inp,i)=>{
    inp.oninput=()=>{chk(inp,false);keep(inp);};
    inp.addEventListener('focus',()=>{const k=(inp.dataset.k||'').split('|')[0];if(k&&k!==window.__lastFocusKey){window.__lastFocusKey=k;const it=itemByKey[k];if(it&&it.es)say(plain(it.es));}}); // 點進新字卡的格子時唸那張卡
    inp.onblur=()=>chk(inp,true);
    inp.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing&&e.keyCode!==229){e.preventDefault();const ok=chk(inp,true);if(ok){const nx=ins.slice(i+1).find(x=>!x.disabled&&!x.classList.contains('right'));if(nx)nx.focus();else inp.blur();}}};
  });
  $$('[data-showc]',app).forEach(b=>b.onclick=()=>{const t=b.nextElementSibling;t.hidden=!t.hidden;b.textContent=t.hidden?'Conjugation':'Hide';});
  ins.forEach(inp=>{const v=inp.dataset.k&&DR.v[inp.dataset.k];if(v){inp.disabled=false;inp.value=v;inp.dataset.done='1';chk(inp,false);}}); // 還原打到一半的字
  ins.forEach(inp=>{if(inp.value)chk(inp,true);});
  upd();
  const pb=$('#tprev');if(pb)pb.onclick=()=>teach(seg,parts,pi,page-1);
  nb.onclick=()=>{ if(left())return; if(page+1<pages)teach(seg,parts,pi,page+1);else quizPart(seg,parts,pi); };
  if(st.auto&&rows[0]&&rows[0].k!=='n'&&rows[0].k!=='r'&&page===0&&pi===0)say(plain(rows[0].es));
  window.scrollTo(0,0);
}
function copyPart(seg,parts,pi){
  const its=parts[pi].items.filter(it=>it.k!=='n'&&it.key&&itemByKey[it.key]);
  if(!its.length){quizPart(seg,parts,pi);return;}
  app.innerHTML='<div class="list center"><img class="bigst" src="'+IMG('sit')+'" alt=""><h2>Type it yourself</h2><p>剛剛聽過、看過的 '+its.length+' 個，用你的西文鍵盤自己再打一遍。可以看著抄，打錯會請你重打。</p><button class="btn pri big" id="go">Start typing</button><button class="btn" id="skp">Skip to quiz</button></div>';
  $('#go').onclick=()=>runSet({descs:its.map(it=>({k:'i',key:it.key,t:'copy'})),requeue:true,exit:()=>go('lesson',seg.lesson<=2?'R':String(seg.lesson)),onEnd:()=>quizPart(seg,parts,pi)});
  $('#skp').onclick=()=>quizPart(seg,parts,pi);
}
function quizPart(seg,parts,pi){
  const part=parts[pi];
  const its=part.items.filter(quizzable);
  let descs=its.map(it=>({k:'i',key:it.key,t:learnType(it),learn:true}));
  while(descs.length<5&&its.length){const it=its[descs.length%its.length];const used=descs.filter(d=>d.key===it.key).map(d=>d.t);const ts=learnTypes(it).filter(t=>used.indexOf(t)<0);if(!ts.length)break;descs.push({k:'i',key:it.key,t:it.k==='w'?wPick(ts):pick(ts,1)[0],learn:true});}
  descs=shuffle(descs);
  runSet({descs:descs,requeue:true,exit:()=>go('lesson',seg.lesson<=2?'R':String(seg.lesson)),onEnd:r=>{
    if(pi+1<parts.length){
      app.innerHTML='<div class="list center"><img class="bigst" src="'+IMG('happy')+'" alt=""><h2>Part cleared!</h2><p>First try: '+r.right+'/'+r.first+'</p><button class="btn pri big" id="go">Next part</button></div>';
      $('#go').onclick=()=>startSeg(seg.id,pi+1);
    }else startSeg(seg.id,parts.length);
  }});
}
function finalQuiz(seg,parts){
  const its=seg.items.filter(quizzable);
  const wrongs=its.filter(it=>Object.keys(st.wrong).some(k=>k.indexOf('i|'+it.key)===0));
  const base=shuffle(its);const chosen=[];
  wrongs.concat(base).forEach(it=>{if(chosen.indexOf(it)<0&&chosen.length<6)chosen.push(it);});
  const descs=chosen.map(it=>({k:'i',key:it.key,t:learnType(it),learn:true}));
  if(descs.length<3||parts.length===1){ // 小段很短就直接過關
    clearSeg(seg,{right:descs.length,first:descs.length});return;
  }
  app.innerHTML='<div class="list center"><img class="bigst" src="'+IMG('phones')+'" alt=""><h2>Final review</h2><p>這一段整體再考 '+descs.length+' 題，確定真的記住。</p><button class="btn pri big" id="go">Start</button></div>';
  $('#go').onclick=()=>runSet({descs:descs,requeue:true,exit:()=>go('lesson',seg.lesson<=2?'R':String(seg.lesson)),onEnd:r=>clearSeg(seg,r)});
}
function clearSeg(seg,r){
  st.cleared[seg.id]={ts:Date.now()};st.resume=null;if(st.draft)delete st.draft[seg.id];st.day.n=(st.day.n||0)+1;save();
  const nx=nextSeg();
  app.innerHTML='<div class="list center win"><img class="bigst" src="'+IMG('berry')+'" alt=""><h2>「'+esc(seg.title)+'」過關！</h2><p>霧散開了一點 '+ICO.cloud+'</p><div class="bt">'+(nx&&seg.cat[0]!=='R'?'<button class="btn pri big" id="nxs">Next: '+esc(nx.title)+'</button>':'')+'<button class="btn big" id="hm">Map</button></div></div>';
  const n=$('#nxs');if(n)n.onclick=()=>gate(()=>startSeg(nx.id,0));
  $('#hm').onclick=homeBtn;
}

/* ---------- 題型區、魔王、錯題本 ---------- */
function startZone(z){
  const descs=buildZone(z);if(!descs.length){go('zonepick',z);return;}
  /* 12/27 23:54：跟老師的考題一樣，答錯的排到最後再出，全部答對才結束（升降階、答對率只算第一次） */
  /* 12/28 00:20：題型區重出用原本的題型（keepType） */
  runSet({descs:descs,requeue:true,keepType:true,exit:homeBtn,onAns:(d,ok)=>accAdd('z:'+z,d,ok),onEnd:r=>{
    const perfect=r.right===r.first;
    if(perfect){st.zones[z]=true;save();}
    st.zlv=st.zlv||{};const lv0=zlv(z);let lvMsg='';const rate=r.first?r.right/r.first:0;
    if(z==='gram'||z==='qa')lvMsg='';
    else if(rate>=.9&&lv0<2){st.zlv[z]=lv0+1;lvMsg='Level up! Next: '+ZLV[lv0+1];}
    else if(rate<=.5&&lv0>0){st.zlv[z]=lv0-1;lvMsg='這輪錯比較多，先回到'+ZLV[lv0-1]+'練穩';}
    else lvMsg='Now: '+ZLV[lv0]+(lv0<2?'（一輪答對 9 成就升級）':'');
    save();
    app.innerHTML='<div class="list center"><img class="bigst" src="'+IMG(perfect?'happy':'sleepy')+'" alt=""><h2>'+(perfect?'Perfect! Cleared':'So close')+'</h2><p>Correct: '+r.right+'/'+r.first+'（要全對才算過關）</p>'+(perfect?'':'<p class="hint">答錯的都放進錯題本了。</p>')+'<div class="bt"><button class="btn pri big" id="again">'+(perfect?'Again':'Again')+'</button><button class="btn big" id="hm">Map</button></div></div>';
    $('#again').onclick=()=>startZone(z);$('#hm').onclick=homeBtn;
  }});
}
function startBoss(){
  const descs=buildMock();const SC={};MOCK.forEach(m=>SC[m[0]]={r:0,n:0});
  st.boss.tries++;save();
  runSet({descs:descs,requeue:false,exit:homeBtn,onAns:(d,ok)=>{if(d._re)return;const s=SC[d.sec];if(s){s.n++;if(ok)s.r++;}},onEnd:r=>{
    const sc=r.first?Math.round(r.right/r.first*100):0;const win=r.right===r.first&&r.first>=descs.length;
    st.boss.last=sc;st.boss.best=Math.max(st.boss.best||0,sc);if(win)st.boss.won=true;save();
    const rows=MOCK.map(m=>{const s=SC[m[0]];return '<div class="mkrow"><span>'+m[1]+'</span><b class="'+(s.n&&s.r===s.n?'ok':'ng')+'">'+s.r+' / '+s.n+'</b></div>';}).join('');
    app.innerHTML='<div class="list center"><img class="bigst" src="'+IMG(win?'happy':'sleepy')+'" alt=""><h2>Mock exam: '+sc+' / 100</h2><div class="mkbox">'+rows+'</div><p class="hint">'+(win?'全對！這就是一百分。':'錯的題已經進錯題本，練完再考一次。')+'</p><div class="bt"><button class="btn big pri" id="again">Again</button><button class="btn big" id="hm">Back</button></div></div>';
    $('#again').onclick=startBoss;$('#hm').onclick=()=>{homeTab='boss';go('home');};
  }});
}
function startBossOld(){
  const descs=buildBoss();
  if(descs.length<6){modal('<h3>Not enough questions yet</h3><p>多過幾個學習小段再來打魔王。</p>',[{t:'OK',cls:'pri'}]);return;}
  st.boss.tries++;save();
  runSet({descs:descs,requeue:false,boss:true,exit:homeBtn,onEnd:r=>{
    const win=!r.failed&&r.right===r.first&&r.first>=descs.length;
    if(win){st.boss.won=true;if(allCleared())st.boss.final=true;save();}
    app.innerHTML='<div class="list center"><img class="bigst" src="'+IMG(win?'happy':'sleepy')+'" alt=""><h2>'+(win?'Boss defeated!':'The Boss healed…')+'</h2><p>'+(win?(st.boss.final?'全部學習區都過關了，這就是一百分的練習量。':'繼續把學習區全部過關，再回來打一次。'):'錯一題就要重打。錯的題已經進錯題本。')+'</p><div class="bt"><button class="btn pri big" id="again">'+(win?'Fight again':'Retry')+'</button><button class="btn big" id="hm">Map</button></div></div>';
    $('#again').onclick=startBoss;$('#hm').onclick=homeBtn;
  }});
}
function startWrong(){
  const es=Object.values(st.wrong).sort((a,b)=>a.n-b.n||a.ts-b.ts).slice(0,10);
  if(!es.length){modal('<h3>Review Book is empty</h3>',[{t:'OK',cls:'pri'}]);return;}
  /* 錯題本：順序打亂、同一題換題型；再依錯的文法點多考幾題相關文法題 */
  const ALT=['mc_s','cloze','order','es_zh','zh_es','hear_zh','listen','spell'];
  const descs=shuffle(es.map(e=>{if(e.k==='x')return {k:'x',id:e.id};if(e.k!=='i')return e.k==='tf'?{k:'tf',i:e.i}:{k:'rd',p:e.p,q:e.q};
    /* 12/28 10:03：原本是打字題錯的，錯題本裡還是打字（不換成選擇） */
    if(['spell','cloze','trans','copy'].indexOf(e.t)>=0){const it0=itemByKey[e.key];let tt=e.t;try{const ty=types(it0);if(ty.indexOf(tt)<0){const o=['cloze','spell','trans'].filter(x=>ty.indexOf(x)>=0);tt=o.length?o[0]:tt;}}catch(_){}return {k:'i',key:e.key,t:tt,keepT:true};}
    const it=itemByKey[e.key];let t=e.t;try{const ts=it.k==='g'?['gq']:types(it).filter(x=>ALT.indexOf(x)>=0);const other=ts.filter(x=>x!==e.t);if(other.length)t=it.k==='w'?wPick(other):pick(other,1)[0];else if(ts.length)t=ts[0];}catch(_){}
    return {k:'i',key:e.key,t:t};}));
  const extra=[],seenR=new Set();
  es.forEach(e=>{if(extra.length>=3||e.k!=='i')return;const it=itemByKey[e.key];if(!it)return;let rs=[];try{rs=rulesFor(it);}catch(_){}
    rs.forEach(r=>{if(extra.length>=3||seenR.has(r)||!segById[r])return;seenR.add(r);const qs=segById[r].items.filter(x=>x.k==='g'&&!st.wrong['i|'+x.key]);if(qs.length)extra.push({k:'i',key:pick(qs,1)[0].key,t:'gq'});});});
  descs.splice(0,0);extra.forEach(d=>descs.splice(Math.floor(Math.random()*(descs.length+1)),0,d));
  runSet({descs:descs,requeue:false,exit:homeBtn,onEnd:r=>{
    st.day.wb=true;save();
    const left=wrongCount();
    app.innerHTML='<div class="list center"><img class="bigst" src="'+IMG('candy')+'" alt=""><h2>Review done</h2><p>Correct: '+r.right+'/'+r.first+'。還剩 '+left+' 題要消（每題要連續答對 3 次）。</p><div class="bt">'+(left?'<button class="btn big" id="again">Again</button>':'')+'<button class="btn pri big" id="hm">Map</button></div></div>';
    const a=$('#again');if(a)a.onclick=startWrong;$('#hm').onclick=homeBtn;
  }});
}

/* 點框就唸：唸的時候框閃一下，讓人知道這裡可以點 */
function tapSay(el){if(!el||!el.dataset.say)return;say(el.dataset.say);el.classList.add('saying');setTimeout(()=>el.classList.remove('saying'),700);}
/* ---------- 全域事件 ---------- */
document.addEventListener('click',e=>{
  const sp=e.target.closest('.spk.sm');if(sp){say(sp.dataset.say);return;}
  const tp=e.target.closest('.tap[data-say]');if(tp&&!e.target.closest('button,input,textarea,a,summary,details')){tapSay(tp);return;}
  const t=e.target.closest('[data-tz],[data-tab],[data-wread],[data-wtry],[data-jump],[data-isle],[data-home],[data-seg],[data-zone],[data-wb],[data-resume],#autoBtn,#voiceBtn,#tmrBtn,#reset');
  if(!t)return;
  if(t.id==='tmrBtn'){st.timer=(st.timer===false);save();t.innerHTML=st.timer?ICO.clock:ICO.pause;t.classList.toggle('on',st.timer);toast(st.timer?'Timer: on':'Timer: off');return;}
  if(t.id==='autoBtn'){st.auto=!st.auto;save();t.innerHTML=st.auto?ICO.spk:ICO.mute;t.classList.toggle('on',st.auto);return;}
  if(t.id==='voiceBtn'){voiceModal();return;}
  /* 重設進度按鈕已拿掉（2026-12-25，怕誤點）。要加回來：footer 加 #reset 按鈕，這裡接 modal 後 st=defState() */
  if(t.dataset.jump){const el=document.getElementById(t.dataset.jump);if(el)el.scrollIntoView({behavior:'smooth',block:'start'});return;}
  if(t.dataset.tz){startTZ(t.dataset.tz);return;}
  if(t.dataset.tab){homeTab=t.dataset.tab;go('home');return;}
  if(t.dataset.wread){wkRead(t.dataset.wread);return;}
  if(t.dataset.wtry){const m=t.closest('.modal');if(m)m.remove();wkTry(t.dataset.wtry);return;}
  if(t.dataset.home){go('home');return;}
  if(t.dataset.resume){gate(()=>startSeg(st.resume.seg,st.resume.part));return;}
  if(t.dataset.seg){gate(()=>startSeg(t.dataset.seg,0));return;}
  if(t.dataset.zone){gate(()=>startZone(t.dataset.zone));return;}
  if(t.dataset.wb){startWrong();return;}
  const id=t.dataset.isle;
  if(id==='book'){go('book');return;}
  if(id==='R'||id==='L3'||id==='L4'||id==='L5'||id==='L6'){go('lesson',id==='R'?'R':id.slice(1));return;}
  if(id==='boss'){
    gate(startBoss);return;
  }
  if(zoneById[id]){go('zonepick',id);return;}
});
window.addEventListener('beforeunload',()=>{try{localStorage.setItem(LS,JSON.stringify(st));}catch(e){}});
weakReset();wkInit();fixQ1();fixQ2();fixQ3();fixQ4();fixQ5();initTts();initCloud();try{if('speechSynthesis' in window)speechSynthesis.onvoiceschanged=()=>{};}catch(e){}
go('home');
window.__dbg={eqFormsX:es=>eqForms(es),DICTX:()=>DICT,FORMSX:()=>FORMS(),runSet,wkTryPt,wkPts,wkPoolR,ptsDone,mcSOpts,ALLS:()=>ALLS,mkX,xDescs,buildMock,startTZ,startBoss,wkList,wkPool,wkTry,wkCount,WCATS:()=>WCATS,homeTab:()=>homeTab,weakList,synW,mcSOpts,ALLS:()=>ALLS,tapSay,mkNum,memoHtml,zhRefsI:(zh,es)=>{const zr=zhRefs(zh);if(/您/.test(zh)&&!/\busted(es)?\b/i.test(es))zr.slice().forEach(x=>zr.push(x.replace(/您/g,'他')));return zr},zhOk,zhOkT:(a,b)=>zhOk(a,zhRefs(b)),parseSent,ordSame,zhN,startWrong,tfOk,readOk,knownSet,unknownIn,nounFirst,sameAns,mcOpts,zhOverlap,ALLW:()=>ALLW,itemLesson,learnedLesson,gramItems,numToEs,phoneToEs,startNum,vocabPick,vocabStat,startVocab,tSecs,parseSent,weakList,classify,WORDS,clozeOpts,whyMc,whyType,whyOrder,wordWhy,rulesFor,st:()=>st,quizPart,learnTypes,mkItem,itemByKey,SEGS,TF,READ,mk,types,partsOf,buildZone,buildBoss,expand,norm,fieldsFor,zhOk,zhRefs,eligItems,startSeg,startZone,startBoss,clearSeg,go};
})();
