/* Resteverwerter v2 – Kern: Daten, Zustand, Logik. Läuft rein lokal (GitHub Pages tauglich). */
const APP_NAME='Resteverwerter'; // Arbeitstitel
const KEY='rv1';
/* ---------- Geräte ---------- */
const DEVICES = [
 {id:'herd',name:'Herd',hint:'Pfanne, Topf, Wok',subs:[['pfanne','Pfanne'],['topf','Topf'],['wok','Wok']]},
 {id:'backofen',name:'Backofen',hint:'Ober-/Unterhitze, Umluft, Grill',subs:[['ou','Ober-/Unterhitze'],['umluft','Umluft'],['grill','Grill']]},
 {id:'airfryer',name:'Airfryer',hint:'Heißluftfritteuse',subs:[['korb','Im Korb'],['form','Mit Backform']]},
 {id:'optigrill',name:'Optigrill',hint:'Kontaktgrill mit Programmen',subs:[['burger','Burger'],['gefluegel','Geflügel'],['sandwich','Sandwich'],['wuerstchen','Würstchen'],['schwein','Schwein'],['steak','Steak'],['fisch','Fisch'],['manuell','Manuell'],['backschale','Backschale']]},
 {id:'mikrowelle',name:'Mikrowelle',hint:'Auch mit Grill oder Kombi',subs:[['mikro','Nur Mikrowelle'],['grill','Mit Grill'],['kombi','Kombi / Heißluft']]},
 {id:'ohne',name:'Ohne Kochen',hint:'Kalt, Wasserkocher, Mixer',subs:[['kalt','Kalt'],['wasserkocher','Wasserkocher'],['mixer','Mixer / Pürierstab']]}
];
const DEV = Object.fromEntries(DEVICES.map(d=>[d.id,d]));
const subName = (d,s)=>(DEV[d]?.subs.find(x=>x[0]===s)||[,s])[1];
const C='var(--ap1)',L='var(--ap2)',W='var(--ap3)';
const ILL = {
 herd:`<ellipse cx="40" cy="58" rx="30" ry="4" fill="#000" opacity=".12"/><ellipse cx="34" cy="38" rx="26" ry="17" fill="${C}"/><ellipse cx="34" cy="35" rx="22" ry="13" fill="${L}"/><path d="M58 33l20-6a3 3 0 0 1 1 6l-20 6Z" fill="${C}"/><ellipse cx="32" cy="35" rx="11" ry="7" fill="#fff"/><circle cx="34" cy="34" r="4.2" fill="#ffc83a"/><circle cx="33" cy="33" r="1.3" fill="#fff" opacity=".8"/>`,
 backofen:`<ellipse cx="40" cy="60" rx="30" ry="3.5" fill="#000" opacity=".12"/><rect x="10" y="4" width="60" height="54" rx="6" fill="${C}"/><rect x="10" y="4" width="60" height="11" rx="5" fill="${L}"/><circle cx="20" cy="9.5" r="2.6" fill="${C}"/><circle cx="29" cy="9.5" r="2.6" fill="${C}"/><rect x="48" y="7" width="16" height="5" rx="1.5" fill="#f2431f"/><rect x="16" y="20" width="48" height="31" rx="4" fill="#ff8a1f"/><rect x="16" y="20" width="48" height="31" rx="4" fill="url(#ov)"/><rect x="21" y="40" width="38" height="3" rx="1.5" fill="${C}" opacity=".5"/><ellipse cx="40" cy="37" rx="11" ry="4" fill="#ffc83a"/><rect x="18" y="16.5" width="44" height="2.5" rx="1.2" fill="${L}"/><defs><linearGradient id="ov" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd15a"/><stop offset="1" stop-color="#f2431f" stop-opacity=".2"/></linearGradient></defs>`,
 airfryer:`<ellipse cx="40" cy="61" rx="24" ry="3" fill="#000" opacity=".12"/><path d="M20 14c0-8 8-12 20-12s20 4 20 12v44H20Z" fill="${C}"/><circle cx="40" cy="15" r="7" fill="${L}"/><circle cx="40" cy="15" r="3" fill="#ffc83a"/><rect x="22" y="32" width="36" height="24" rx="4" fill="${L}"/><rect x="34" y="40" width="12" height="5" rx="2.5" fill="${C}"/><path d="M26 30c4-3 6 0 9-2s6 1 10-1 5 1 9 0" stroke="#ff8a1f" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
 optigrill:`<ellipse cx="40" cy="60" rx="32" ry="3" fill="#000" opacity=".12"/><path d="M8 44h64l-4 12H12Z" fill="${C}"/><rect x="12" y="40" width="56" height="6" rx="2" fill="${L}"/><path d="M14 38L60 12l8 6-48 24Z" fill="${C}"/><path d="M18 40l44-24" stroke="${L}" stroke-width="2"/><path d="M22 42l44-24" stroke="${L}" stroke-width="1.4" opacity=".6"/><rect x="56" y="48" width="10" height="4" rx="2" fill="#2b7de1"/><path d="M60 12l12-4 2 3-6 7Z" fill="${L}"/><rect x="24" y="36" width="22" height="5" rx="2.5" fill="#c4742c" transform="rotate(-2 35 38)"/>`,
 mikrowelle:`<ellipse cx="40" cy="58" rx="34" ry="3.5" fill="#000" opacity=".12"/><rect x="4" y="12" width="72" height="44" rx="6" fill="${C}"/><rect x="10" y="18" width="44" height="32" rx="4" fill="${L}"/><rect x="10" y="18" width="44" height="32" rx="4" fill="#ffc83a" opacity=".35"/><ellipse cx="32" cy="42" rx="14" ry="3" fill="${W}" opacity=".7"/><rect x="25" y="33" width="14" height="8" rx="3" fill="#f2431f"/><rect x="60" y="18" width="11" height="8" rx="2" fill="#2b7de1"/><circle cx="65.5" cy="34" r="3" fill="${L}"/><circle cx="65.5" cy="43" r="3" fill="${L}"/>`,
 ohne:`<ellipse cx="40" cy="60" rx="28" ry="3" fill="#000" opacity=".12"/><path d="M8 32h64a32 26 0 0 1-64 0Z" fill="${C}"/><path d="M14 32c2-10 10-14 16-10 2-8 14-10 18-2 6-4 16 0 18 12Z" fill="#7cc96b"/><circle cx="30" cy="28" r="6" fill="#f2431f"/><circle cx="48" cy="27" r="5" fill="#ffc83a"/><path d="M38 20c4-4 8-4 10 0" stroke="#1f8a4c" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="8" y="30" width="64" height="4" rx="2" fill="${L}"/>`
};
const LOCS = [['kuehlschrank','Kühlschrank'],['vorrat','Vorrat'],['tiefkuehler','Tiefkühler'],['gewuerze','Gewürze']];
const EFFORT = {1:'Überleben',2:'Fix & lecker',3:'Mit Liebe',4:'Projekt'};
const EFFORT_C = {1:'#ffd257',2:'#ffb84a',3:'#ff8f5a',4:'#f2431f'};
const AV = {gut_sortiert:'Gut sortierter Markt',spezial:'Spezialladen'};
const DIET = {vegan:'Vegan',veggie:'Vegetarisch',fish:'Fisch',meat:'Fleisch'};
const SAMPLE = ['ei','paprika','zucchini','gouda','feta','reis_gekocht','kartoffeln_gekocht','fruehlingszwiebel','kochschinken','tomaten_dose','sahne'];

/* ---------- Helfer ---------- */
const $ = s=>document.querySelector(s);
const esc = s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm = s=>String(s||'').toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').normalize('NFD').replace(/[̀-ͯ]/g,'');
const ICO = {
 check:'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"/></svg>',
 x:'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
 lock:'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
 unlock:'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.5-2"/></svg>',
 swap:'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h13l-3-3M20 16H7l3 3"/></svg>',
 trash:'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>'
};


/* ---------- Zustand ---------- */
let S=load();
function load(){
 let s=null; try{ s=JSON.parse(localStorage.getItem(KEY)); }catch(e){}
 const d={v:2,dev:{},have:[],basics:null,list:[],f:{effort:[],time:0,miss:2,diet:'',sort:'reste',mode:'reste',meal:'',q:'',av:''},loc:'kuehlschrank',serv:{},sample:false,profiles:null,eaters:null,me:null,plans:{},sel:{week:null},recent:[],cook:null,more:false};
 if(!s){ d.have=SAMPLE.slice(); d.dev={herd:[],airfryer:[]}; d.sample=true; d.onb=1; s={}; }
 const o=Object.assign(d,s,{f:Object.assign(d.f,s.f||{})});
 if(!Array.isArray(o.profiles)||!o.profiles.length){
  const me=newProfile('Ich');
  if(s.p){ Object.assign(me,{diet:s.p.diet||'alles',allergens:s.p.allergens||[],sex:s.p.sex||'',age:s.p.age||'',h:s.p.h||'',w:s.p.w||'',act:s.p.act||'1.55',goal:s.p.goal||'0'}); for(const id of s.p.dislike||[]) me.prefs[id]=-2; }
  o.profiles=[me]; o.eaters=[me.id];
 }
 if(!Array.isArray(o.eaters)) o.eaters=o.profiles.map(p=>p.id);
 if(!o.me||!o.profiles.some(p=>p.id===o.me)) o.me=o.profiles[0].id;
 if(!o.plans||typeof o.plans!=='object'||Array.isArray(o.plans)) o.plans={};
 delete o.p; delete o.week; delete o.ai; delete o.edit; o.v=2;
 return o;
}
let saveT=null;
function save(){ clearTimeout(saveT); saveT=setTimeout(()=>{ try{ localStorage.setItem(KEY,JSON.stringify(S)); }catch(e){} },120); }
window.addEventListener('pagehide',()=>{ try{ localStorage.setItem(KEY,JSON.stringify(S)); }catch(e){} });

/* ---------- Daten ---------- */
let CAT=[], ING={}, GRP={}, RECIPES=[], RBY={}, catById={};
function setData(ingData, recData){
 CAT = ingData.categories||[]; catById = Object.fromEntries(CAT.map(c=>[c.id,c]));
 ING = {}; for(const i of ingData.ingredients||[]){ ING[i.id]=Object.assign({aliases:i.aliases||i.synonyms||[]},i); }
 GRP = Object.fromEntries((ingData.groups||[]).map(g=>[g.id,g]));
 RECIPES = (recData||[]).filter(r=>r&&r.id&&Array.isArray(r.methods)&&r.methods.length);
 RBY = Object.fromEntries(RECIPES.map(r=>[r.id,r]));
 if(!S.basics) S.basics = Object.values(ING).filter(i=>i.basic).map(i=>i.id);
 S.have = S.have.filter(id=>ING[id]);
}
const haveSet = ()=>{ const s=new Set(S.have); for(const id of S.have){ const r=ING[id]?.replaces; if(r) (Array.isArray(r)?r:[r]).forEach(x=>s.add(x)); } return s; }; // TK/Convenience zählt wie frisch
const basicSet = ()=>new Set(S.basics||[]);
const ingName = id=>ING[id]?.name || id.replace(/_/g,' ');

/* ---------- Profile ---------- */
const PDIET=[['alles','Alles'],['flexi','Flexitarisch'],['pesc','Pescetarisch'],['veggie','Vegetarisch'],['vegan','Vegan']];
const ALLERG=[['gluten','Gluten'],['laktose','Laktose'],['ei','Ei'],['nuss','Nüsse'],['erdnuss','Erdnuss'],['fisch','Fisch'],['krebstiere','Krebstiere'],['soja','Soja'],['sellerie','Sellerie'],['senf','Senf'],['sesam','Sesam'],['weichtiere','Weichtiere']];
const DIET_OK={alles:null,flexi:null,pesc:['vegan','veggie','fish'],veggie:['vegan','veggie'],vegan:['vegan']};
const LEVELS=[[-2,'Nie'],[-1,'Wenig'],[0,'Okay'],[1,'Gern'],[2,'Liebe']];
const SPICE=[[0,'Gar nicht'],[1,'Mild'],[2,'Mittel'],[3,'Richtig scharf']];
const HOT=['chili','chiliflocken','sriracha','harissa','gochujang','jalapenos','wasabi'];
const PCOL=['#f2431f','#2b7de1','#1f8a4c','#a05cd6','#ff8a1f','#d6336c','#0f9ea8'];
function newProfile(name){ return {id:'p'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),name,diet:'alles',allergens:[],prefs:{},spice:2,sex:'',age:'',h:'',w:'',act:'1.55',goal:'0'}; }
const pcol=p=>PCOL[S.profiles.indexOf(p)%PCOL.length];
let EOV=null; // Mitesser-Override (z. B. für einen Tag im Wochenplan)
const eaters=()=>EOV?S.profiles.filter(p=>EOV.includes(p.id)):S.profiles.filter(p=>S.eaters.includes(p.id));
const names=ps=>ps.map(p=>p.name).join(' & ');
function allowedId(id){
 const i=ING[id]; if(!i) return true;
 for(const p of eaters()){
  const ok=DIET_OK[p.diet]; if(ok && i.diet && !ok.includes(i.diet)) return false;
  if(p.allergens.length && (i.allergens||[]).some(a=>p.allergens.includes(a))) return false;
 }
 return true;
}
function slotAllowed(it){ const ids=slotIds(it); return ids.length?ids.filter(allowedId):[]; }
function blocked(r){ return r.ingredients.some(it=>!it.opt && slotIds(it).length && !slotAllowed(it).length); }
const lv=(p,id)=>p.prefs[id]||0;
const isHot=id=>ING[id]?.hot||HOT.includes(id);
function recipeSpice(r){ return typeof r.spice==='number'?r.spice:(r.ingredients.some(it=>!it.opt&&slotIds(it).some(isHot))?2:0); }
// Wer verträgt/mag was? cls 0 passt, 1 passt fast, 2 diskutieren
function judge(r){
 const E=eaters(), out={cls:0,why:[],boost:0,notes:{},pick:{}}; if(!E.length) return out;
 const H=haveSet();
 const add=(c,txt)=>{ out.cls=Math.max(out.cls,c); if(!out.why.includes(txt)) out.why.push(txt); };
 const note=(ix,txt)=>{ (out.notes[ix]||(out.notes[ix]=[])).push(txt); };
 r.ingredients.forEach((it,ix)=>{
  const ids=slotAllowed(it); if(!ids.length) return;
  const sc=id=>Math.min(...E.map(p=>lv(p,id)));
  // beste Option: erst die, die niemand ablehnt; bei Gleichstand, was da ist
  let best=null;
  for(const id of ids){ if(best==null || sc(id)>sc(best) || (sc(id)===sc(best) && H.has(id) && !H.has(best))) best=id; }
  out.pick[ix]=best;
  if(it.group){
   for(const id of ids.filter(i=>H.has(i))) for(const p of E) if(lv(p,id)===-2) note(ix,`${p.name} mag ${ingName(id)} nicht, nimm was anderes`);
   return;
  }
  for(const p of E){
   const l=lv(p,best), nm=ingName(best);
   if(l>0) out.boost+=l;
   if(l>=0) continue;
   if(it.opt){ note(ix,l===-2?`weglassen, ${p.name} mag es nicht`:`sparsam, ${p.name} mag es lieber wenig`); continue; }
   if(l===-2){ add(2,`${p.name} mag ${nm} nicht`); note(ix,`${p.name}: mag es nicht`); }
   else { add(1,`${nm} sparsam, für ${p.name}`); note(ix,`${p.name}: lieber wenig`); }
  }
 });
 const rs=recipeSpice(r);
 for(const p of E){ const d=rs-(p.spice??2); if(d===1) add(1,`Für ${p.name} etwas milder würzen`); else if(d>=2) add(2,`Eigentlich zu scharf für ${p.name}`); }
 return out;
}
function kcalNeed(p){
 if(!p) return null; const w=+p.w, h=+p.h, a=+p.age; if(!p.sex||!w||!h||!a) return null;
 const bmr=10*w+6.25*h-5*a+(p.sex==='m'?5:p.sex==='w'?-161:-78);
 const day=Math.round((bmr*(+p.act||1.55)+(+p.goal||0))/10)*10;
 return {day,meal:Math.round(day*0.3/10)*10,prot:Math.round(w*((+p.act>=1.55||+p.goal>0)?1.6:1.0))};
}
let SOV=null; // Portionen-Override aus dem Wochenplan
const defServ=r=>SOV||S.serv[r.id]||S.eaters.length||r.servings||2;

/* ---------- Matching ---------- */
function slotIds(it){ return it.ref?[it.ref]:it.alt?it.alt:it.group?(GRP[it.group]?.members||[]):[]; }
function slotLabel(it){
 if(it.ref) return ingName(it.ref);
 if(it.alt) return it.alt.map(ingName).join(' oder ');
 if(it.group) return GRP[it.group]?.name || it.group;
 return it.name||'';
}
function analyse(r){
 const H=haveSet(), B=basicSet();
 let need=0, ok=0; const miss=[], used=new Set();
 for(const it of r.ingredients){
  const ids=slotAllowed(it);
  const mine=ids.filter(i=>H.has(i)); mine.forEach(i=>used.add(i));
  const avail = mine.length>0 || ids.some(i=>B.has(i)) || (!slotIds(it).length);
  if(it.opt) continue;
  need++; if(avail) ok++; else miss.push(it);
 }
 return {need,ok,miss,used:[...used]};
}
function methodsFor(r){
 const sel=Object.keys(S.dev);
 if(!sel.length) return r.methods;
 return r.methods.filter(m=>{ const subs=S.dev[m.device]; if(!subs) return false; return !subs.length || !m.sub?.length || m.sub.some(s=>subs.includes(s)); });
}
function ranked(opt={}){
 const f=S.f, hasHave=S.have.length>0;
 const out=[];
 for(const r of RECIPES){
  const ms=methodsFor(r); if(!ms.length) continue;
  if(blocked(r)) continue;
  if(f.effort.length && !f.effort.includes(r.effort)) continue;
  if(f.diet==='veggie' && !['veggie','vegan'].includes(r.diet)) continue;
  if(f.diet==='vegan' && r.diet!=='vegan') continue;
  if(f.av==='supermarkt' && r.availability && r.availability!=='supermarkt') continue;
  if(f.av==='gut_sortiert' && r.availability==='spezial') continue;
  if(opt.star && !(r.tags||[]).some(t=>norm(t).includes('sterne'))) continue;
  if(f.meal && Array.isArray(r.meal) && !r.meal.includes(f.meal)) continue;
  if(f.q){ const q=norm(f.q); if(!norm(r.name+' '+(r.desc||'')+' '+(r.cuisine||'')+' '+(r.tags||[]).join(' ')).includes(q)) continue; }
  const t=Math.min(...ms.map(m=>m.time||999));
  if(f.time && t>f.time) continue;
  const a=analyse(r);
  if(f.mode==='reste' && !opt.star){ if(hasHave && !a.used.length) continue; if(f.miss<9 && a.miss.length>f.miss) continue; }
  out.push({r,a,t,ms,j:judge(r)});
 }
 const s=f.mode==='alle'?(f.sort==='reste'?'mix':f.sort):f.sort;
 out.sort((x,y)=>{
  if(x.j.cls!==y.j.cls) return x.j.cls-y.j.cls;
  if(s==='schnell') return x.t-y.t || x.a.miss.length-y.a.miss.length;
  if(s==='einkauf') return x.a.miss.length-y.a.miss.length || y.a.used.length-x.a.used.length || x.t-y.t;
  if(s==='mix') return (x.a.miss.length-y.a.miss.length) || x.r.name.localeCompare(y.r.name,'de');
  const flex=eaters().some(p=>p.diet==='flexi');
  const fl=z=>(flex&&['vegan','veggie'].includes(z.r.diet)?1.5:0)+z.j.boost*0.5;
  const sx=x.a.used.length*2-x.a.miss.length*3+x.a.ok/x.a.need+fl(x), sy=y.a.used.length*2-y.a.miss.length*3+y.a.ok/y.a.need+fl(y);
  return sy-sx || x.t-y.t;
 });
 return out;
}

/* ---------- Mengen ---------- */
const FR={0.25:'¼',0.5:'½',0.75:'¾',0.33:'⅓',0.67:'⅔'};
function fmtQty(q,u){
 if(q==null||q===''||isNaN(q)) return '';
 if(u==='g'&&q>=1000) return fmtQty(q/1000,'kg'); if(u==='ml'&&q>=1000) return fmtQty(q/1000,'l');
 let v;
 if(u==='g'||u==='ml') v = q<20?Math.round(q):q<100?Math.round(q/5)*5:Math.round(q/10)*10;
 else if(u==='kg'||u==='l') v = Math.round(q*10)/10;
 else { v=Math.round(q*4)/4; }
 const w=Math.floor(v), fr=Math.round((v-w)*100)/100, frs=FR[fr]||'';
 let n = (u==='kg'||u==='l')?String(v).replace('.',','): (frs?(w?w+' ':'')+frs:String(w||v).replace('.',','));
 if(v===0) n=FR[0.25];
 return u?`${n} ${u}`:n;
}
/* ---------- Datum ---------- */
const WD=['So','Mo','Di','Mi','Do','Fr','Sa'];
const WDL=['Sonntag','Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag'];
const pad2=n=>String(n).padStart(2,'0');
const dkey=d=>`${d.getFullYear()}-${pad2(d.getMonth()+1)}-${pad2(d.getDate())}`;
const dparse=s=>{ const [y,m,d]=s.split('-').map(Number); return new Date(y,m-1,d); };
const addDays=(s,n)=>{ const d=dparse(s); d.setDate(d.getDate()+n); return dkey(d); };
const today=()=>dkey(new Date());
function monday(s){ const d=dparse(s||today()); const g=(d.getDay()+6)%7; d.setDate(d.getDate()-g); return dkey(d); }
function kw(s){ const d=dparse(s); d.setDate(d.getDate()+3-((d.getDay()+6)%7)); const y=new Date(d.getFullYear(),0,4); return 1+Math.round(((d-y)/864e5-3+((y.getDay()+6)%7))/7); }
const fmtD=s=>{ const d=dparse(s); return `${d.getDate()}.${d.getMonth()+1}.`; };

/* ---------- Einkaufsliste ---------- */
// Reihenfolge wie ein typischer Supermarktgang
const AISLES=[
 ['obstgemuese','Obst & Gemüse',['gemuese','obst','kraeuter']],
 ['brot','Brot & Backwaren',['brot']],
 ['kuehl','Kühlregal: Milch, Käse, Eier',['eier_milch','kaese','feinkost','kuehlregal','reste']],
 ['fleisch','Fleisch, Wurst & Fisch',['fleisch','fisch']],
 ['trocken','Nudeln, Reis & Getreide',['getreide','teigwaren']],
 ['konserven','Konserven & Hülsenfrüchte',['konserven','huelsen']],
 ['saucen','Saucen, Gewürze & Öl',['saucen','gewuerze','oel','asia']],
 ['backen','Backen, Süßes & Nüsse',['backen','nuesse']],
 ['tk','Tiefkühl',['tk','tkgemuese','tkfertig']],
 ['sonst','Sonstiges',[]]
];
const AISLE_OF={}; AISLES.forEach(([id,,cats])=>cats.forEach(c=>AISLE_OF[c]=id));
function aisleFor(o){
 const c=o.cat||(o.id&&ING[o.id]?.cat); if(c&&AISLE_OF[c]) return AISLE_OF[c];
 const loc=catById[c]?.loc; if(loc==='tiefkuehler') return 'tk'; if(loc==='gewuerze') return 'saucen';
 return c==='gemuese'?'obstgemuese':'sonst';
}
function addItem(o){
 const k=(o.id||norm(o.name))+'|'+(o.unit||'');
 const ex=S.list.find(x=>x.k===k&&!x.done);
 if(ex){ if(o.qty!=null) ex.qty=(ex.qty||0)+o.qty; if(o.src&&!ex.src.includes(o.src)) ex.src.push(o.src); }
 else S.list.push({k,id:o.id||null,name:o.name,qty:o.qty??null,unit:o.unit||'',cat:o.cat||(o.id&&ING[o.id]?.cat)||'sonst',done:false,src:o.src?[o.src]:[]});
}
// Fehlende Zutaten eines Rezepts als Einkaufsposten (mit Portionen und Mitessern)
function missingItems(r,serv,ids){
 const fac=serv/(r.servings||serv); const old=EOV; if(ids) EOV=ids;
 const a=analyse(r), J=judge(r); EOV=old;
 return a.miss.map(it=>{
  const ix=r.ingredients.indexOf(it), al=slotAllowed(it), ids2=al.length?al:slotIds(it);
  const id=it.group?null:(J.pick[ix]||ids2[0]);
  const name=it.group?(GRP[it.group]?.name||it.group)+(it.note?` (${it.note})`:''):ingName(id);
  return {id,name,unit:it.unit||(id&&ING[id]?.unit)||'',qty:it.qty!=null?it.qty*fac:null,cat:it.group?'gemuese':undefined,src:r.name};
 });
}

/* ---------- Wochenplaner ---------- */
const SLOTS=[['fruehstueck','Frühstück'],['mittag','Mittag'],['abend','Abend']];
const SMODES=[['off','Aus'],['frisch','Frisch'],['gleich','Jeden Tag gleich'],['prep','Mealprep']];
const SDAYS=[['alle','Alle Tage'],['arbeit','Mo–Fr'],['we','Sa–So']];
const STYLES=[['abwechslung','Abwechslung'],['leicht','Leicht & bewusst'],['lecker','Einfach lecker']];
const PRESETS=[
 ['frisch','Alles frisch',{fruehstueck:['off','alle'],mittag:['off','alle'],abend:['frisch','alle']}],
 ['arbeit','Mealprep fürs Büro, abends frei',{fruehstueck:['off','alle'],mittag:['prep','arbeit'],abend:['frisch','alle']}],
 ['komplett','Komplett Mealprep',{fruehstueck:['off','alle'],mittag:['prep','alle'],abend:['prep','alle']}],
 ['fruehstueck','Ein Frühstück + Rest gemischt',{fruehstueck:['gleich','alle'],mittag:['prep','arbeit'],abend:['frisch','alle']}],
 ['alles','Drei Mahlzeiten frisch',{fruehstueck:['frisch','alle'],mittag:['frisch','alle'],abend:['frisch','alle']}]
];
function newCfg(p='frisch'){ const pr=PRESETS.find(x=>x[0]===p)||PRESETS[0]; return {preset:pr[0],style:'abwechslung',quick:true,prep:-1,slots:JSON.parse(JSON.stringify(Object.fromEntries(Object.entries(pr[2]).map(([k,[m,d]])=>[k,{mode:m,days:d}]))))}; }
function newVariant(start,name,cfg){ return {id:'v'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),name,cfg:cfg||newCfg(),days:Array.from({length:7},(_,i)=>({date:addDays(start,i),eat:null,meals:{}}))}; }
function weekPlan(start,create){
 let w=S.plans[start];
 if(!w&&create){ const v=newVariant(start,'Variante A'); w=S.plans[start]={variants:[v],active:v.id}; }
 return w||null;
}
const activeVar=w=>w&&(w.variants.find(v=>v.id===w.active)||w.variants[0]);
const dayEaters=day=>(day.eat||S.eaters).filter(id=>S.profiles.some(p=>p.id===id));
const isWE=date=>{ const g=dparse(date).getDay(); return g===0||g===6; };
const inScope=(date,days)=>days==='alle'||(days==='arbeit'?!isWE(date):isWE(date));
function mealOk(r,slot){ const m=r.meal; if(!Array.isArray(m)||!m.length) return slot!=='fruehstueck'; return m.includes(slot); }
function mealTarget(ids){ const ks=S.profiles.filter(p=>ids.includes(p.id)).map(kcalNeed).filter(Boolean); return ks.length?Math.min(...ks.map(k=>k.meal)):600; }
function usedIn(v,skip){
 const u={ids:new Set(),cuis:{},eaten:new Set(),ing:{}};
 for(const d of v.days) for(const m of Object.values(d.meals)){
  if(!m||m===skip) continue; const r=RBY[m.rid]; if(!r) continue;
  u.ids.add(r.id); if(r.cuisine) u.cuis[r.cuisine]=(u.cuis[r.cuisine]||0)+1;
  for(const it of r.ingredients){ for(const id of slotIds(it)) if(S.have.includes(id)) u.eaten.add(id); if(it.ref&&!it.opt&&!ING[it.ref]?.basic) u.ing[it.ref]=(u.ing[it.ref]||0)+1; }
 }
 return u;
}
function candidates(v,day,slot,used,o={}){
 const cfg=v.cfg, ids=dayEaters(day); const old=EOV; EOV=ids.length?ids:null;
 const out=[], H=S.have.length, di=v.days.indexOf(day), we=isWE(day.date);
 for(const r of RECIPES){
  if(!mealOk(r,slot)) continue;
  if(o.prep && !r.mealprep?.ok) continue;
  const ms=methodsFor(r); if(!ms.length) continue;
  if(blocked(r)) continue;
  const j=judge(r); if(j.cls===2) continue;
  const t=Math.min(...ms.map(m=>m.time||999)), a=analyse(r), kc=r.nutrition?.kcal||0;
  let s=Math.random()*2.2-j.cls*2+j.boost*0.6-a.miss.length*0.4;
  if(H){ const fresh=a.used.filter(i=>!used.eaten.has(i)).length; s+=Math.min(fresh,3)*(di<3?1.5:0.7)+Math.min(a.used.length-fresh,2)*0.2; }
  if(used.ids.has(r.id)) s-=50;
  for(const it of r.ingredients) if(it.ref&&!it.opt&&used.ing[it.ref]) s-=Math.min(used.ing[it.ref],3)*(cfg.style==='abwechslung'?1.1:0.7);
  if(r.cuisine&&used.cuis[r.cuisine]) s-=used.cuis[r.cuisine]*(cfg.style==='abwechslung'?2.5:0.8);
  if(cfg.quick&&!we&&!o.prep){ if(t>30) s-=6; if(r.effort>2) s-=4; }
  if(we&&r.effort>=3&&cfg.style!=='leicht') s+=1;
  if(cfg.style==='abwechslung'&&r.effort>3) s-=1.5;
  if(cfg.style==='leicht'){ const tg=mealTarget(ids); if(kc){ if(kc>tg*1.1) s-=6; else s+=1; if(r.nutrition.protein>=20) s+=1; } }
  if(cfg.style==='lecker'){ s+=j.boost*0.6; if(r.satiety==='deftig') s+=0.5; }
  if(o.prep){ s+=Math.min(r.mealprep.fridgeDays||2,4)*0.6; if(r.mealprep.freeze) s+=0.4; }
  if(slot==='mittag'&&!we&&t>45&&!o.prep) s-=2;
  out.push({r,s});
 }
 EOV=old;
 return out.sort((x,y)=>y.s-x.s);
}
function planVariant(v){
 const cfg=v.cfg;
 for(const d of v.days) for(const k of Object.keys(d.meals)){ const sc=cfg.slots[k]; if(!d.meals[k]?.lock||!sc||sc.mode==='off') delete d.meals[k]; }
 const slots=SLOTS.map(x=>x[0]).filter(s=>cfg.slots[s]&&cfg.slots[s].mode!=='off');
 // 1) Gleiche Mahlzeit jeden Tag
 for(const sl of slots.filter(s=>cfg.slots[s].mode==='gleich')){
  const days=v.days.filter(d=>inScope(d.date,cfg.slots[sl].days)&&!d.meals[sl]&&dayEaters(d).length); if(!days.length) continue;
  const c=candidates(v,days[0],sl,usedIn(v)).filter(x=>!x.r.mealprep||x.r.mealprep.ok||sl==='fruehstueck');
  if(c[0]) days.forEach(d=>d.meals[sl]={rid:c[0].r.id,lock:false,same:true});
 }
 // 2) Mealprep: wenige haltbare Gerichte, rotierend, gekocht am Kochtag
 const ps=slots.filter(s=>cfg.slots[s].mode==='prep');
 if(ps.length){
  const prepIdx=cfg.prep??-1, cells=[];
  v.days.forEach((d,di)=>{ for(const sl of ps) if(inScope(d.date,cfg.slots[sl].days)&&!d.meals[sl]&&dayEaters(d).length) cells.push([d,di,sl]); });
  const n=Math.max(2,Math.min(4,Math.ceil(cells.length/3)));
  const used=usedIn(v), pool=candidates(v,v.days[Math.max(0,prepIdx)],ps[ps.length-1],used,{prep:true});
  const picks=[];
  for(const x of pool){ if(picks.length>=n) break; if(picks.some(p=>p.cuisine===x.r.cuisine)) continue; picks.push(x.r); }
  for(const x of pool){ if(picks.length>=n) break; if(!picks.includes(x.r)) picks.push(x.r); }
  if(picks.length){
   let k=0;
   for(const [d,di,sl] of cells){
    const off=di-prepIdx, fits=picks.filter(r=>(r.mealprep?.fridgeDays||2)>=off&&mealOk(r,sl)||(r.mealprep?.fridgeDays||2)>=off&&sl!=='fruehstueck');
    const src=fits.length?fits:picks.filter(r=>r.mealprep?.freeze).concat(fits.length?[]:picks);
    const r=src[k++%src.length];
    d.meals[sl]={rid:r.id,lock:false,prep:true,frozen:(r.mealprep?.fridgeDays||2)<off};
   }
  }
 }
 // 3) Frisch kochen
 for(const d of v.days) for(const sl of slots.filter(s=>cfg.slots[s].mode==='frisch')){
  if(d.meals[sl]||!inScope(d.date,cfg.slots[sl].days)||!dayEaters(d).length) continue;
  const c=candidates(v,d,sl,usedIn(v)); if(c[0]) d.meals[sl]={rid:c[0].r.id,lock:false};
 }
}
function swapMeal(v,di,sl){
 const d=v.days[di], m=d.meals[sl];
 const c=candidates(v,d,sl,usedIn(v,m),{prep:!!m?.prep}).filter(x=>x.r.id!==m?.rid&&!(m?.skip||[]).includes(x.r.id));
 if(!c.length) return false;
 const skip=[...(m?.skip||[]),m?.rid].filter(Boolean).slice(-15);
 if(m?.same){ for(const x of v.days) if(x.meals[sl]?.same) x.meals[sl]={rid:c[0].r.id,lock:false,same:true,skip}; }
 else d.meals[sl]={...(m||{}),rid:c[0].r.id,lock:false,skip};
 return true;
}
function weekShopping(v){
 const items={};
 for(const d of v.days) for(const m of Object.values(d.meals)){
  const r=RBY[m?.rid]; if(!r) continue; const ids=dayEaters(d);
  for(const o of missingItems(r,Math.max(1,ids.length),ids)){
   const k=(o.id||norm(o.name))+'|'+o.unit;
   const x=items[k]||(items[k]={...o,qty:null,srcs:new Set()});
   if(o.qty!=null) x.qty=(x.qty||0)+o.qty; x.srcs.add(r.name);
  }
 }
 return Object.values(items);
}
function plannedMeals(date){
 const w=S.plans[monday(date)], v=activeVar(w); if(!v) return [];
 const d=v.days.find(x=>x.date===date); if(!d) return [];
 return SLOTS.filter(([s])=>d.meals[s]&&RBY[d.meals[s].rid]).map(([s])=>({slot:s,rid:d.meals[s].rid,recipe:RBY[d.meals[s].rid],servings:Math.max(1,dayEaters(d).length)}));
}

/* ---------- Übertragen ohne Cloud ---------- */
function b64e(str){ const b=new TextEncoder().encode(str); let s=''; b.forEach(c=>s+=String.fromCharCode(c)); return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''); }
function b64d(s){ s=s.replace(/-/g,'+').replace(/_/g,'/'); const bin=atob(s); return new TextDecoder().decode(Uint8Array.from(bin,c=>c.charCodeAt(0))); }
function exportCode(kind,extra){
 let p;
 if(kind==='recipe') p={k:'r',rid:extra.rid,serv:extra.serv,dev:extra.dev};
 else if(kind==='week'){ const w=S.plans[extra.week]; p={k:'w',week:extra.week,w,profiles:S.profiles.map(({id,name,diet,allergens,prefs,spice})=>({id,name,diet,allergens,prefs,spice}))}; }
 else p={k:'a',s:{profiles:S.profiles,eaters:S.eaters,have:S.have,basics:S.basics,dev:S.dev,list:S.list,plans:S.plans}};
 return 'RV1.'+b64e(JSON.stringify(p));
}
function importCode(code){
 const c=String(code||'').trim().replace(/^.*#import-/,'').replace(/^RV1\./,'');
 const p=JSON.parse(b64d(c));
 if(p.k==='r'){ if(!RBY[p.rid]) throw new Error('Rezept unbekannt'); S.cook={rid:p.rid,serv:p.serv||2,dev:p.dev||null,step:0}; return {kind:'recipe',rid:p.rid}; }
 if(p.k==='w'){ for(const pr of p.profiles||[]) if(!S.profiles.some(x=>x.id===pr.id)) S.profiles.push({...newProfile(pr.name),...pr}); S.plans[p.week]=p.w; S.sel.week=p.week; return {kind:'week',week:p.week}; }
 if(p.k==='a'){ Object.assign(S,p.s); S.sample=false; return {kind:'all'}; }
 throw new Error('Unbekannter Code');
}
