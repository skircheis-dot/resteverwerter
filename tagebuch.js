/* Ernährungstagebuch – Modul für die Resteverwerter-App.
   Läuft komplett lokal (localStorage 'rv-diary'), keine Cloud.
   Produktdaten: Open Food Facts (ODbL). Barcode: nativer BarcodeDetector oder zxing (vendor/zxing-browser.min.js, MIT). */
(()=>{
'use strict';
const RV = window.RV; if(!RV){ console.warn('Tagebuch: window.RV fehlt'); return; }
const KEY = 'rv-diary';
const ZXING_SRC = 'vendor/zxing-browser.min.js';
const OFF = 'https://world.openfoodfacts.org';
const OFF_FIELDS = 'code,product_name,product_name_de,generic_name,brands,nutriments,serving_quantity,serving_size,quantity,product_quantity_unit,image_front_thumb_url';
const esc = RV.esc || (s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])));
const norm = RV.norm || (s=>String(s||'').toLowerCase());
const toast = (...a)=>RV.toast?RV.toast(...a):console.log(a[0]);

/* ---------- Konstanten ---------- */
const MEALS = [['fruehstueck','Frühstück'],['mittag','Mittagessen'],['abend','Abendessen'],['snack','Snacks']];
const MEAL_SHARE = {fruehstueck:.25,mittag:.35,abend:.3,snack:.1};
const GOALS = [['lose','Abnehmen'],['hold','Halten'],['gain','Zunehmen']];
const RATES = {lose:[0.25,0.5,0.75,1],gain:[0.25,0.5]};
const MACROS = {
 balanced:['Ausgewogen',{c:.5,p:.2,f:.3}],
 protein:['Eiweißreich',{c:.4,p:.3,f:.3}],
 sport:['Sportlich',{c:.5,p:.25,f:.25}],
 lowcarb:['Low Carb',{c:.25,p:.3,f:.45}],
 keto:['Keto',{c:.07,p:.23,f:.7}]
};
const MC = {p:'light-dark(#257de0,#338ced)',c:'light-dark(#f47230,#e76624)',f:'light-dark(#00b894,#00a888)'};
const MN = {p:'Eiweiß',c:'Kohlenhydrate',f:'Fett'};
// MET-Werte grob nach Compendium of Physical Activities; Verbrauch netto = (MET-1) × kg × Stunden
const ACTS = [
 ['gehen','Spazieren gehen',3.5],['walk','Zügig gehen / Walking',4.3],['wandern','Wandern',6],['jog','Joggen (ca. 8 km/h)',8.3],['lauf','Laufen schnell (12 km/h)',11.5],
 ['rad','Radfahren gemütlich',4],['rad2','Radfahren zügig',8],['spin','Spinning / Ergometer',7],['schwimm','Schwimmen',6],['kraft','Krafttraining',5],
 ['hiit','HIIT / Zirkeltraining',8],['yoga','Yoga',2.5],['pilates','Pilates',3],['tanz','Tanzen',5],['fussball','Fußball',7],['tennis','Tennis',7.3],
 ['badminton','Badminton',5.5],['volley','Volleyball',4],['klettern','Klettern / Bouldern',7.5],['rudern','Rudern',7],['inline','Inlineskaten',7.5],
 ['ski','Ski alpin',6],['langlauf','Langlauf',9],['garten','Gartenarbeit',4],['putzen','Hausputz',3.3],['treppe','Treppensteigen',8],['arbeit','Körperliche Arbeit',4.5]
];
const BODY = [ // Waagen-/Körperwerte
 ['w','Gewicht','kg',1],['fat','Körperfett','%',1],['muscle','Muskelmasse','kg',1],['water','Körperwasser','%',1],
 ['bone','Knochenmasse','kg',1],['visc','Viszeralfett','',0],['bmr','Grundumsatz (Waage)','kcal',0],['waist','Bauchumfang','cm',1],['bmi','BMI','',1]
];
const WD = ['So','Mo','Di','Mi','Do','Fr','Sa'];
const MON = ['Jan','Feb','Mär','Apr','Mai','Jun','Jul','Aug','Sep','Okt','Nov','Dez'];
const I = (d,extra='')=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${d}</svg>`;
const ICON = {
 heute:I('<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/>'),
 woche:I('<path d="M4 20V10M9.3 20V5M14.6 20v-7M20 20V8"/>'),
 verlauf:I('<path d="M3 17l5-5 4 3 8-8"/><path d="M15 7h5v5"/>'),
 ziele:I('<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".8" fill="currentColor"/>'),
 scan:I('<path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16"/><path d="M8 8v8M11 8v8M14 8v8M17 8v8"/>'),
 plus:I('<path d="M12 5v14M5 12h14"/>','stroke-width="2.6"'),
 x:I('<path d="M6 6l12 12M18 6 6 18"/>','stroke-width="2.4"'),
 left:I('<path d="m15 6-6 6 6 6"/>','stroke-width="2.4"'),
 right:I('<path d="m9 6 6 6-6 6"/>','stroke-width="2.4"'),
 drop:I('<path d="M12 3.5s6 6.5 6 10.5a6 6 0 0 1-12 0c0-4 6-10.5 6-10.5Z"/>'),
 fire:I('<path d="M12 21c4 0 7-2.7 7-6.6 0-3.8-3-6.2-4.4-9.4-.7 2.3-2 3.6-3.4 4.4C10.5 7 10 5 10.6 3 7.2 5 5 8.6 5 13c0 4.6 3 8 7 8Z"/>'),
 scale:I('<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M8.5 9.5a5 5 0 0 1 7 0L13 12"/>'),
 cal:I('<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
 photo:I('<path d="M4 8h3l2-2.5h6L17 8h3v11H4Z"/><circle cx="12" cy="13" r="3.5"/>'),
 edit:I('<path d="M4 20h4L19 9l-4-4L4 16Z"/>')
};

/* ---------- Helfer ---------- */
const pad2 = n=>String(n).padStart(2,'0');
const dkey = d=>`${d.getFullYear()}-${pad2(d.getMonth()+1)}-${pad2(d.getDate())}`;
const dparse = s=>{ const [y,m,d]=s.split('-').map(Number); return new Date(y,m-1,d); };
const addDays = (k,n)=>{ const d=dparse(k); d.setDate(d.getDate()+n); return dkey(d); };
const today = ()=>dkey(new Date());
const r0 = n=>Math.round(+n||0);
const r1 = n=>Math.round((+n||0)*10)/10;
const fmt = n=>r0(n).toLocaleString('de-DE');
const fmt1 = n=>r1(n).toLocaleString('de-DE');
const fmt2 = n=>(+n||0).toLocaleString('de-DE',{maximumFractionDigits:2});
const num = v=>{ if(v==null||v==='') return null; const n=parseFloat(String(v).replace(',','.')); return isFinite(n)?n:null; };
const uid = ()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const dayLabel = k=>{ const t=today(); if(k===t) return 'Heute'; if(k===addDays(t,-1)) return 'Gestern'; if(k===addDays(t,1)) return 'Morgen'; const d=dparse(k); return `${WD[d.getDay()]}, ${d.getDate()}. ${MON[d.getMonth()]}`; };
const monday = k=>{ const d=dparse(k); const g=(d.getDay()+6)%7; d.setDate(d.getDate()-g); return dkey(d); };

/* ---------- Zustand ---------- */
let D = load();
function load(){
 let d=null; try{ d=JSON.parse(localStorage.getItem(KEY)); }catch(e){}
 d = Object.assign({v:1,cur:null,who:null,people:{},foods:[],recent:[],off:{}}, d||{});
 return d;
}
function save(){ try{ localStorage.setItem(KEY,JSON.stringify(D)); }catch(e){ toast('Speichern fehlgeschlagen, Speicher voll?'); } }
function profiles(){ return (RV.state?.profiles)||RV.profiles||[]; }
function person(){
 const ps=profiles(); let p=ps.find(x=>x.id===D.who);
 if(!p){ p=(RV.me&&RV.me())||ps[0]||{id:'ich',name:'Ich'}; }
 return p;
}
function P(){ // Tagebuchdaten der aktuellen Person
 const id=person().id;
 const x=D.people[id]||(D.people[id]={days:{},body:[],plan:{}});
 x.plan=Object.assign({mode:'hold',rate:0.5,target:'',macro:'balanced',water:null,addAct:true,waterOn:true},x.plan);
 return x;
}
function day(k,create){ const p=P(); if(!p.days[k]&&create) p.days[k]={items:[],act:[],water:0,taken:[]}; return p.days[k]||{items:[],act:[],water:0,taken:[]}; }
function cur(){ if(!D.cur) D.cur=today(); return D.cur; }

/* ---------- Berechnungen ---------- */
function bodyAt(k,field='w'){ // letzter Messwert bis Datum k
 const b=P().body.filter(m=>m.date<=k&&m[field]!=null).sort((a,c)=>a.date<c.date?-1:1);
 return b.length?b[b.length-1][field]:null;
}
function weightAt(k){ return bodyAt(k,'w') ?? num(person().w); }
function targets(k=cur()){
 const p=person(), pl=P().plan, w=weightAt(k), h=num(p.h), a=num(p.age);
 let bmr=null, tdee=null, kcal=2000, ok=false;
 if(p.sex&&w&&h&&a){
  bmr=10*w+6.25*h-5*a+(p.sex==='m'?5:p.sex==='w'?-161:-78);
  tdee=bmr*(num(p.act)||1.55);
  const delta=pl.mode==='lose'?-pl.rate*7700/7:pl.mode==='gain'?pl.rate*7700/7:0;
  kcal=tdee+delta; ok=true;
 }
 const floor=p.sex==='m'?1500:1200;
 const low=ok&&kcal<Math.max(floor,bmr||0);
 kcal=Math.round(kcal/10)*10;
 const sp=(MACROS[pl.macro]||MACROS.balanced)[1];
 const water=pl.water??(w?Math.round(w*35/250)*250:2000);
 return {ok,bmr,tdee,kcal,low,w,water,p:kcal*sp.p/4,c:kcal*sp.c/4,f:kcal*sp.f/9};
}
/* ---------- Stille Kopplung mit dem Promillerechner ----------
   Beide Apps liegen auf skircheis-dot.github.io und teilen sich damit localStorage.
   Hier wird nur gelesen: Getränke aus 'promillerechner' erscheinen als Snacks (nicht änderbar, nicht gespeichert).
   Umgekehrt liest der Promillerechner unsere Mahlzeiten aus 'rv-diary'. Fehlt die andere App, passiert nichts. */
// kcal je 100 ml für Katalog-Getränke des Promillerechners (Alkohol + Zucker, grobe Durchschnittswerte)
const PR_K100 = {pils05:42,export05:45,weizen05:48,schwarz05:42,koelsch02:42,mass:52,bock05:62,dbock05:70,radler05:40,cider:45,alkfrei05:25,
 wein02:72,rose02:70,schorle:40,sekt01:80,champ01:75,gluehwein:95,alcopop:65,schnaps2:224,wodka2:224,korn2:180,obstler2:224,tequila2:213,ouzo2:240,
 kraeuter:250,weinbrand2:205,rum4:224,gin4:224,whisky:224,pastis:255,amaretto2:300,eierlikoer:280,cremelik4:330};
// kcal je Glas für Longdrinks/Cocktails (Standardglas des Promillerechners)
const PR_GLAS = {ld_wodka_e:[240,185],ld_cuba:[240,180],ld_gin:[240,165],ld_whisky:[240,180],ld_wodka_o:[240,185],ld_kraeuter:[240,175],ld_mule:[210,170],
 ld_campari:[190,160],ld_pastis:[240,125],aperol:[180,160],hugo:[220,165],ld_glueh:[220,260],c_espresso:[125,230],c_mojito:[180,215],c_caipi:[130,240],
 c_pina:[180,330],c_longisland:[205,280],c_margarita:[110,200],c_daiquiri:[95,180],c_cosmo:[120,200],c_maitai:[130,260],c_sotb:[140,250],
 c_sunrise:[150,220],c_white:[100,300],c_negroni:[110,200],c_oldfash:[80,170],c_martini:[90,180]};
const PR_SP = {wodka:40,rum:40,gin:40,whisky:40,tequila:38,korn:32,weinbrand:36,pastis:45,kraeuter:35,amaretto:28,likoer:20,aperitif:11,campari:25,
 kaffeelikoer:20,orangenlikoer:40,cachaca:40,wermut:15,kokoslikoer:21,sambuca:38,eierlikoer:20};
const PR_SUESS = {kraeuter:25,amaretto:30,likoer:30,aperitif:25,campari:25,kaffeelikoer:40,orangenlikoer:25,kokoslikoer:35,sambuca:35,eierlikoer:30,wermut:15}; // g Zucker je 100 ml
const PR_MISCH = {cola:42,energy:45,tonic:35,limo:40,ginger:35,saft:45,prosecco:80,champagner:75,gluehwein:95,espresso:2,sahne:200}; // kcal je 100 ml
function prDrink(e){ // -> {name, ml, kcal, alc}
 const ml0=Number(e.groesse)||0;
 if(e.id==='mix'){
  const m=e.mix||{}, teile=m.teile||(m.sp?[{sp:m.sp,cl:m.cl||4}]:[]); let ml=0,kc=0,alc=0;
  for(const t of teile){ const v=(+t.cl||0)*10, pct=PR_SP[t.sp]??40, a=v*pct/100*0.789; ml+=v; alc+=a; kc+=a*7+v/100*(PR_SUESS[t.sp]||0)*4; }
  const dazu=(m.mischer&&m.mischer!=='keiner'&&m.mml>0?[{m:m.mischer,ml:m.mml}]:[]).concat(m.extra||[]);
  for(const x of dazu){ ml+=+x.ml||0; kc+=(+x.ml||0)/100*(PR_MISCH[x.m]||0); if(x.m==='prosecco'||x.m==='champagner') alc+=(+x.ml||0)*0.11*0.789; }
  return {name:'Longdrink (selbst gemixt)',ml,kcal:kc,alc};
 }
 if(e.id==='eigen'){ const ml=+e.ml||330, pct=+e.pct||5, alc=ml*pct/100*0.789; return {name:`Getränk ${pct.toString().replace('.',',')} %`,ml,kcal:alc*7+ml*0.15,alc}; }
 if(PR_GLAS[e.id]){ const [g,k]=PR_GLAS[e.id], ml=ml0||g; return {name:PR_NAMES[e.id]||'Cocktail',ml,kcal:k*ml/g,alc:null}; }
 const ml=ml0||PR_STD[e.id]||330; return {name:PR_NAMES[e.id]||'Getränk',ml,kcal:(PR_K100[e.id]||60)*ml/100,alc:null};
}
const PR_STD = {schnaps2:20,wodka2:20,korn2:20,obstler2:20,tequila2:20,ouzo2:20,kraeuter:20,weinbrand2:20,amaretto2:20,eierlikoer:20,pils05:500,export05:500,weizen05:500,schwarz05:500,koelsch02:200,mass:1000,bock05:500,dbock05:500,radler05:500,cider:330,alkfrei05:500,
 wein02:200,rose02:200,schorle:250,sekt01:100,champ01:100,gluehwein:200,alcopop:275,rum4:40,gin4:40,whisky:40,pastis:40,cremelik4:40};
const PR_NAMES = {pils05:'Pils',export05:'Export/Helles',weizen05:'Weizen',schwarz05:'Schwarzbier',koelsch02:'Kölsch',mass:'Festbier/Märzen',bock05:'Bockbier',
 dbock05:'Doppelbock',radler05:'Radler',cider:'Cider',alkfrei05:'Bier alkoholfrei',wein02:'Wein',rose02:'Rosé',schorle:'Weinschorle',sekt01:'Sekt/Prosecco',
 champ01:'Champagner',gluehwein:'Glühwein',alcopop:'Alcopop',schnaps2:'Schnaps',wodka2:'Wodka',korn2:'Korn',obstler2:'Obstler',tequila2:'Tequila',ouzo2:'Ouzo',
 kraeuter:'Kräuterlikör',weinbrand2:'Weinbrand',rum4:'Rum',gin4:'Gin',whisky:'Whisky',pastis:'Pastis',amaretto2:'Amaretto',eierlikoer:'Eierlikör',
 cremelik4:'Sahnelikör',ld_wodka_e:'Wodka-E',ld_cuba:'Cuba Libre',ld_gin:'Gin Tonic',ld_whisky:'Whisky-Cola',ld_wodka_o:'Wodka-O',ld_kraeuter:'Kräuterlikör-E',
 ld_mule:'Moscow Mule',ld_campari:'Campari-O',ld_pastis:'Pastis mit Wasser',aperol:'Aperol Spritz',hugo:'Hugo',ld_glueh:'Glühwein mit Schuss',
 c_espresso:'Espresso Martini',c_mojito:'Mojito',c_caipi:'Caipirinha',c_pina:'Piña Colada',c_longisland:'Long Island Iced Tea',c_margarita:'Margarita',
 c_daiquiri:'Daiquiri',c_cosmo:'Cosmopolitan',c_maitai:'Mai Tai',c_sotb:'Sex on the Beach',c_sunrise:'Tequila Sunrise',c_white:'White Russian',
 c_negroni:'Negroni',c_oldfash:'Old Fashioned',c_martini:'Martini (Dry)'};
const norm1 = s=>String(s||'').trim().toLowerCase();
let prCache=null, prRaw=null;
function prDrinksByDay(){ // {dateKey:[virtuelle Einträge]} für die aktuelle Person
 let raw=null; try{ raw=localStorage.getItem('promillerechner'); }catch(e){}
 const who=person().id;
 if(!raw){ prCache=null; return null; }
 if(raw===prRaw&&prCache&&prCache.who===who) return prCache.map;
 let z=null; try{ z=JSON.parse(raw); }catch(e){ return null; }
 if(!z) return null;
 // Person zuordnen: gleicher Name, sonst ist die aktive Promille-Person „ich“
 const pn=norm1(person().name), me=(RV.me&&RV.me())||profiles()[0];
 let src=null;
 if(z.person&&norm1(z.person.name)===pn) src=z;
 else for(const [id,e] of Object.entries(z.personen||{})) if(id!==z.person?.id&&norm1(e.name)===pn){ src=e.daten; break; }
 if(!src&&(!me||me.id===who)&&!profiles().some(p=>p.id!==who&&norm1(p.name)===norm1(z.person?.name))) src=z;
 const map={};
 if(src){
  const seen=new Set(), all=[];
  for(const a of (src.tagebuch||[])) for(const e of (a.eintraege||[])) all.push(e);
  for(const e of ((src.detail||{}).eintraege||[])) all.push(e);
  for(const e of all){
   if(e.art!=='g'||!e.ts) continue;
   const key=e.ts+':'+e.id; if(seen.has(key)) continue; seen.add(key);
   const d=new Date(e.ts*60000); if(d.getHours()<5) d.setDate(d.getDate()-1); // Nacht zählt zum Abend davor
   const k=dkey(d), x=prDrink(e);
   (map[k]=map[k]||[]).push({id:'pr:'+key,meal:'snack',kind:'promille',name:x.name,brand:'',qty:Math.round(x.ml),unit:'ml',kcal:Math.round(x.kcal),p:0,c:0,f:0,ts:e.ts});
  }
  for(const k in map) map[k].sort((a,b)=>a.ts-b.ts);
 }
 prRaw=raw; prCache={who,map}; return map;
}
function prItems(k){ const m=prDrinksByDay(); return (m&&m[k])||[]; }
function allItems(k){ return day(k).items.concat(prItems(k)); }

function sums(k){
 const d=day(k), its=allItems(k), s={kcal:0,p:0,c:0,f:0,act:0,water:d.water||0,n:its.length};
 for(const it of its){ s.kcal+=it.kcal||0; s.p+=it.p||0; s.c+=it.c||0; s.f+=it.f||0; }
 for(const a of d.act) s.act+=a.kcal||0;
 return s;
}
function budget(k){ const t=targets(k), s=sums(k); return t.kcal+(P().plan.addAct?s.act:0); }
function bmiOf(w){ const h=num(person().h); return w&&h?w/((h/100)**2):null; }

/* Nährwerte eines Eintrags berechnen */
function nutrFor(src,qty,unit){
 if(src.kind==='recipe'){ const n=src.n||{}; return {kcal:(n.kcal||0)*qty,p:(n.protein||0)*qty,c:(n.carbs||0)*qty,f:(n.fat||0)*qty}; }
 const g = unit==='Portion' ? (src.serving||100)*qty : qty; const f=g/100;
 return {kcal:(src.kcal||0)*f,p:(src.p||0)*f,c:(src.c||0)*f,f:(src.f||0)*f};
}
function recipeSrc(r){ return {kind:'recipe',ref:r.id,name:r.name,n:r.nutrition||{},sub:`${r.nutrition?.kcal?fmt(r.nutrition.kcal)+' kcal':'ohne Nährwerte'} pro Portion · Rezept`}; }
function foodSrc(f){ return Object.assign({kind:'food',ref:f.id,sub:`${f.brand?f.brand+' · ':''}${fmt(f.kcal)} kcal / 100 ${f.unit||'g'}`},f); }
function addEntry(k,meal,src,qty,unit){
 const n=nutrFor(src,qty,unit);
 day(k,true).items.push({id:uid(),meal,kind:src.kind,ref:src.ref,name:src.name,brand:src.brand||'',qty,unit,kcal:r1(n.kcal),p:r1(n.p),c:r1(n.c),f:r1(n.f)});
 const key=src.kind+':'+src.ref; D.recent=[{key,ts:Date.now(),unit,qty},...D.recent.filter(x=>x.key!==key)].slice(0,40);
 save();
}

/* ---------- Styles ---------- */
function css(){
 if(document.getElementById('tb-style')) return;
 const s=document.createElement('style'); s.id='tb-style';
 s.textContent=`
.tb{--a:var(--accent,#9ad21f);--ai:var(--accent-ink,#1d2a05);--tbc:var(--card,#fff);--tbl:var(--line,#e8e2d4);--tbm:var(--mute,#6d6257);--tbs:var(--soft,#f6f3ea);--over:light-dark(#d9480f,#ff8a5c);
 font-family:var(--fb,inherit);display:grid;gap:14px;padding-bottom:16px}
.tb h2,.tb h3,.tb-modal h3{font-family:var(--fh,inherit)}
.tb-card{background:var(--tbc);border:1px solid var(--tbl);border-radius:20px;padding:16px}
.tb-row{display:flex;align-items:center;gap:10px}
.tb-sp{flex:1}
.tb-mute{color:var(--tbm)}.tb-small{font-size:13px}
.tb-ib{display:inline-grid;place-items:center;width:40px;height:40px;border-radius:12px;border:1px solid var(--tbl);background:var(--tbc);cursor:pointer;flex:none}
.tb-ib svg{width:20px;height:20px}
.tb-ib.acc{background:var(--a);color:var(--ai);border-color:transparent}
.tb-btn{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:0 16px;border-radius:999px;border:1px solid var(--tbl);background:var(--tbc);font-weight:700;cursor:pointer}
.tb-btn svg{width:18px;height:18px}
.tb-btn.pri{background:var(--a);color:var(--ai);border-color:transparent}
.tb-btn.sm{min-height:36px;padding:0 12px;font-size:14px;white-space:nowrap}
.tb-btn.full{width:100%}
.tb-chips{display:flex;flex-wrap:wrap;gap:8px}
.tb-chip{min-height:36px;padding:0 14px;border-radius:999px;border:1px solid var(--tbl);background:var(--tbc);font-weight:600;cursor:pointer;font-size:14px}
.tb-chip[aria-pressed=true]{background:var(--ink,#1d1712);color:var(--bg,#fff);border-color:transparent}
.tb-date{display:flex;align-items:center;gap:8px}
.tb-date b{font-family:var(--fh,inherit);font-size:22px;flex:1;text-align:center}
.tb-hero{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:8px;text-align:center}
.tb-hero .tb-big{font-size:22px;font-weight:800;display:block;line-height:1.1}
.tb-ring{width:150px;height:150px;position:relative}
.tb-ring svg{width:100%;height:100%;transform:rotate(-90deg)}
.tb-ring div{position:absolute;inset:0;display:grid;place-content:center;text-align:center}
.tb-ring b{font-family:var(--fh,inherit);font-size:32px;line-height:1}
.tb-macros{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:14px}
.tb-bar{height:8px;border-radius:99px;background:var(--tbs);overflow:hidden;margin:6px 0 2px}
.tb-bar i{display:block;height:100%;border-radius:99px}
.tb-meal h3{font-size:18px}
.tb-item{display:flex;align-items:center;gap:10px;padding:10px 0;border-top:1px solid var(--tbl)}
.tb-item:first-of-type{border-top:0}
.tb-item button.tb-it{flex:1;text-align:left;background:none;border:0;padding:0;cursor:pointer;color:inherit}
.tb-item b{display:block;font-weight:700}
.tb-del{background:none;border:0;color:var(--tbm);width:36px;height:36px;display:grid;place-items:center;cursor:pointer;flex:none}
.tb-del svg{width:16px;height:16px}
.tb-plan{border:2px dashed var(--a)}
.tb-glass{width:34px;height:42px;border-radius:6px 6px 10px 10px;border:2px solid var(--tbl);background:none;cursor:pointer;position:relative;overflow:hidden;padding:0}
.tb-glass.on{border-color:light-dark(#257de0,#338ced)}
.tb-glass.on::after{content:"";position:absolute;inset:30% 0 0;background:light-dark(#9dc8f7,#1757ac)}
.tb-grid2{display:grid;gap:14px}
@media (min-width:900px){.tb-grid2{grid-template-columns:1fr 1fr;align-items:start}.tb-span{grid-column:1/-1}}
.tb-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px}
.tb-stat{background:var(--tbs);border-radius:16px;padding:12px}
.tb-stat b{display:block;font-size:22px;font-family:var(--fh,inherit)}
.tb-chart{position:relative;margin-top:10px}
.tb-chart svg{display:block;width:100%;height:auto;overflow:visible}
.tb-chart text{font-size:11px;fill:var(--tbm);font-family:var(--fb,inherit)}
.tb-tip{position:absolute;pointer-events:none;background:var(--ink,#1d1712);color:var(--bg,#fff);padding:6px 10px;border-radius:10px;font-size:13px;white-space:nowrap;transform:translate(-50%,-110%);z-index:2}
.tb-legend{display:flex;flex-wrap:wrap;gap:14px;font-size:13px;margin-top:6px}
.tb-legend i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:6px;vertical-align:-1px}
.tb-table{width:100%;border-collapse:collapse;font-size:14px}
.tb-table th,.tb-table td{text-align:right;padding:6px 8px;border-bottom:1px solid var(--tbl);white-space:nowrap}
.tb-table th:first-child,.tb-table td:first-child{text-align:left}
.tb-scroll{overflow-x:auto}
.tb-field{display:grid;gap:4px;font-size:13px;font-weight:600;color:var(--tbm)}
.tb-field input,.tb-field select,.tb-in{box-sizing:border-box;min-width:0;font:inherit;font-size:16px;color:var(--ink,#1d1712);min-height:44px;padding:0 12px;border-radius:12px;border:1px solid var(--tbl);background:var(--tbc);width:100%}
.tb-form{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:10px}
.tb-wday{display:grid;grid-template-columns:52px 1fr auto;gap:10px;align-items:center;padding:10px 0;border-top:1px solid var(--tbl);background:none;border-left:0;border-right:0;border-bottom:0;width:100%;text-align:left;cursor:pointer;color:inherit;font:inherit}
.tb-home{display:flex;align-items:center;gap:14px}
.tb-home .tb-ring{width:64px;height:64px}
.tb-home .tb-ring b{font-size:14px}
.tb-modal{position:fixed;inset:0;z-index:80;background:rgba(15,12,8,.5);display:flex;align-items:flex-end;justify-content:center}
.tb-panel{background:var(--bg,#fff);color:var(--ink,#1d1712);width:100%;max-width:640px;max-height:92vh;overflow:auto;border-radius:24px 24px 0 0;padding:18px 18px calc(18px + env(safe-area-inset-bottom,0px));display:grid;gap:14px;font-family:var(--fb,inherit)}
@media (min-width:700px){.tb-modal{align-items:center}.tb-panel{border-radius:24px}}
.tb-res{display:flex;align-items:center;gap:12px;width:100%;text-align:left;padding:10px 4px;border:0;border-top:1px solid var(--tbl);background:none;cursor:pointer;color:inherit;font:inherit}
.tb-res img{width:40px;height:40px;object-fit:cover;border-radius:8px;flex:none;background:var(--tbs)}
.tb-res b{display:block}
.tb-sec{font-size:12px;text-transform:uppercase;letter-spacing:.08em;color:var(--tbm);font-weight:800;margin-top:6px}
.tb-video{position:relative;border-radius:18px;overflow:hidden;background:#000;aspect-ratio:4/3}
.tb-video video{width:100%;height:100%;object-fit:cover;display:block}
.tb-video .tb-frame{position:absolute;left:12%;right:12%;top:32%;bottom:32%;border:3px solid var(--a);border-radius:14px;box-shadow:0 0 0 999px rgba(0,0,0,.35)}
.tb-video .tb-line{position:absolute;left:14%;right:14%;top:50%;height:2px;background:#ff4d3a;animation:tbscan 1.6s ease-in-out infinite alternate}
@keyframes tbscan{from{transform:translateY(-30px)}to{transform:translateY(30px)}}
.tb-nut{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;text-align:center}
.tb-nut div{background:var(--tbs);border-radius:12px;padding:8px 4px}
.tb-nut b{display:block;font-size:18px}
.tb-note{font-size:12px;color:var(--tbm)}
.tb-note a{color:inherit}
.tb-warn{background:light-dark(#fff1e6,#3a2416);border-radius:14px;padding:10px 12px;font-size:14px}
`;
 document.head.appendChild(s);
}

/* ---------- Diagramme (SVG, ohne Library) ---------- */
const CHARTS = new Map(); let chartN=0;
// opts: {kind:'line'|'bar', labels:[...], series:[{name,color,vals:[...]}], ref:{val,label}|[vals], unit, h, yMin0, barColor(i,v)}
function chart(o){
 const id='tbc'+(++chartN); CHARTS.set(id,o);
 const W=640, H=o.h||220, L=40, R=12, T=12, B=26, iw=W-L-R, ih=H-T-B;
 const all=o.series.flatMap(s=>s.vals).filter(v=>v!=null);
 const refs=Array.isArray(o.ref)?o.ref.filter(v=>v!=null):o.ref?[o.ref.val]:[];
 if(!all.length) return `<p class="tb-mute tb-small" style="padding:24px 0;text-align:center">${esc(o.empty||'Noch keine Daten in diesem Zeitraum.')}</p>`;
 let lo=Math.min(...all,...refs), hi=Math.max(...all,...refs);
 if(o.kind==='bar'||o.yMin0) lo=0; else { const pd=(hi-lo)*.15||1; lo-=pd; hi+=pd; }
 if(hi===lo) hi=lo+1;
 const step=niceStep((hi-lo)/4); lo=Math.floor(lo/step)*step; hi=Math.ceil(hi/step)*step;
 const n=o.labels.length, x=i=>L+(n<=1?iw/2:(o.kind==='bar'?(i+.5)*iw/n:i*iw/(n-1))), y=v=>T+ih-(v-lo)/(hi-lo)*ih;
 o._g={L,T,iw,ih,W,H,n,x,y};
 let g='';
 for(let v=lo; v<=hi+1e-9; v+=step) g+=`<line x1="${L}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}" stroke="var(--tbl)" stroke-width="1"/><text x="${L-6}" y="${y(v)+4}" text-anchor="end">${fmtAxis(v)}</text>`;
 const every=Math.ceil(n/(o.maxTicks||8));
 o.labels.forEach((l,i)=>{ if(i%every===0||i===n-1&&(n-1)%every>=every/2) g+=`<text x="${x(i)}" y="${H-6}" text-anchor="middle">${esc(l)}</text>`; });
 if(o.kind==='bar'){
  const bw=Math.max(3,Math.min(34,iw/n*.62));
  o.series[0].vals.forEach((v,i)=>{ if(v==null||v<=0) return; const yy=y(v), hh=T+ih-yy, rr=Math.min(4,bw/2,hh);
   g+=`<path d="M${x(i)-bw/2},${T+ih}V${yy+rr}q0,-${rr} ${rr},-${rr}h${bw-2*rr}q${rr},0 ${rr},${rr}V${T+ih}Z" fill="${o.barColor?o.barColor(i,v):o.series[0].color}"/>`; });
 }
 if(Array.isArray(o.ref)){ // Ziel je Tag als Stufenlinie
  let d=''; o.ref.forEach((v,i)=>{ if(v==null) return; const bw=iw/n; d+=`${d&&o.ref[i-1]!=null?'L':'M'}${x(i)-bw/2},${y(v)}h${bw}`; });
  g+=`<path d="${d}" stroke="var(--ink,#1d1712)" stroke-width="2" stroke-dasharray="4 4" fill="none" opacity=".55"/>`;
 } else if(o.ref){ g+=`<line x1="${L}" x2="${W-R}" y1="${y(o.ref.val)}" y2="${y(o.ref.val)}" stroke="var(--ink,#1d1712)" stroke-width="2" stroke-dasharray="4 4" opacity=".55"/><text x="${W-R}" y="${y(o.ref.val)-6}" text-anchor="end" style="fill:var(--ink,#1d1712)">${esc(o.ref.label)}</text>`; }
 if(o.kind==='line') for(const s of o.series){
  let d='', pts='';
  s.vals.forEach((v,i)=>{ if(v==null) return; d+=(d?'L':'M')+x(i)+','+y(v); pts+=`<circle cx="${x(i)}" cy="${y(v)}" r="${n>40?2.5:4}" fill="${s.color}" stroke="var(--tbc)" stroke-width="2"/>`; });
  g+=`<path d="${d}" stroke="${s.color}" stroke-width="2" fill="none" stroke-linejoin="round" stroke-linecap="round"/>${pts}`;
 }
 g+=`<line class="tb-cross" x1="0" x2="0" y1="${T}" y2="${T+ih}" stroke="var(--tbm)" stroke-width="1" opacity="0"/>`;
 const leg=o.series.length>1?`<div class="tb-legend">${o.series.map(s=>`<span><i style="background:${s.color}"></i>${esc(s.name)}</span>`).join('')}${o.ref&&Array.isArray(o.ref)?'<span>- - Ziel</span>':''}</div>`:'';
 return `<div class="tb-chart" data-chart="${id}"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.title||'Diagramm')}">${g}</svg><div class="tb-tip" hidden></div></div>${leg}`;
}
function niceStep(r){ const p=10**Math.floor(Math.log10(r||1)), m=r/p; return (m<=1?1:m<=2?2:m<=2.5?2.5:m<=5?5:10)*p; }
function fmtAxis(v){ return Math.abs(v)>=1000?(v/1000).toLocaleString('de-DE',{maximumFractionDigits:1})+'k':(Math.round(v*10)/10).toLocaleString('de-DE'); }
function bindCharts(root){
 root.querySelectorAll('.tb-chart').forEach(el=>{
  const o=CHARTS.get(el.dataset.chart); if(!o||!o._g) return;
  const svg=el.querySelector('svg'), tip=el.querySelector('.tb-tip'), cross=el.querySelector('.tb-cross');
  const move=e=>{
   const r=svg.getBoundingClientRect(), sx=(e.clientX-r.left)/r.width*o._g.W, {L,iw,n,x}=o._g;
   let i=o.kind==='bar'?Math.floor((sx-L)/iw*n):Math.round((sx-L)/iw*(n-1)); i=Math.max(0,Math.min(n-1,i));
   const vals=o.series.map(s=>[s,s.vals[i]]).filter(([,v])=>v!=null);
   if(!vals.length){ tip.hidden=true; cross.setAttribute('opacity',0); return; }
   const ref=Array.isArray(o.ref)?o.ref[i]:null;
   tip.innerHTML=`<b>${esc(o.full?o.full[i]:o.labels[i])}</b><br>${vals.map(([s,v])=>`${o.series.length>1?esc(s.name)+': ':''}${fmtV(v,o)}`).join('<br>')}${ref!=null?`<br>Ziel ${fmtV(ref,o)}`:''}`;
   tip.hidden=false; const px=x(i)/o._g.W*r.width; tip.style.left=Math.max(60,Math.min(r.width-60,px))+'px'; tip.style.top=(o._g.y(Math.max(...vals.map(v=>v[1])))/o._g.H*r.height)+'px';
   cross.setAttribute('x1',x(i)); cross.setAttribute('x2',x(i)); cross.setAttribute('opacity',o.kind==='line'?.6:0);
  };
  svg.onpointermove=move; svg.onpointerdown=move; svg.onpointerleave=()=>{ tip.hidden=true; cross.setAttribute('opacity',0); };
 });
}
const fmtV=(v,o)=>`${o.dec?fmt1(v):fmt(v)}${o.unit?' '+o.unit:''}`;
function ring(val,max,size=150,stroke=14){
 const r=(size-stroke)/2, c=2*Math.PI*r, f=max?Math.min(1,val/max):0, over=max&&val>max;
 return `<svg viewBox="0 0 ${size} ${size}"><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="var(--tbs)" stroke-width="${stroke}"/><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${over?'var(--over)':'var(--a)'}" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${c*f} ${c}" opacity="${f>0?1:0}"/></svg>`;
}

/* ---------- Ansicht: Heute ---------- */
function vHeute(el){
 const k=cur(), d=day(k), t=targets(k), s=sums(k), bud=budget(k), left=bud-s.kcal, pl=P().plan;
 const ps=profiles();
 let h=`<div class="tb-date"><button class="tb-ib" data-nav="-1" aria-label="Tag zurück">${ICON.left}</button><b>${esc(dayLabel(k))}</b><button class="tb-ib" data-nav="1" aria-label="Tag vor">${ICON.right}</button>${k!==today()?`<button class="tb-btn sm" data-nav="0">Heute</button>`:''}</div>`;
 if(ps.length>1) h+=`<div class="tb-chips" aria-label="Tagebuch von">${ps.map(p=>`<button class="tb-chip" data-who="${esc(p.id)}" aria-pressed="${p.id===person().id}">${esc(p.name)}</button>`).join('')}</div>`;
 h+=`<div class="tb-grid2"><div class="tb-card tb-span">
  <div class="tb-hero">
   <div><span class="tb-big">${fmt(s.kcal)}</span><span class="tb-small tb-mute">gegessen</span></div>
   <div class="tb-ring">${ring(s.kcal,bud)}<div><b>${fmt(Math.abs(left))}</b><span class="tb-small tb-mute">${left>=0?'kcal übrig':'kcal drüber'}</span></div></div>
   <div><span class="tb-big">${fmt(s.act)}</span><span class="tb-small tb-mute">verbrannt</span></div>
  </div>
  <div class="tb-macros">${['c','p','f'].map(m=>`<div><div class="tb-small"><b>${MN[m]}</b></div><div class="tb-bar"><i style="width:${Math.min(100,s[m]/t[m]*100)}%;background:${MC[m]}"></i></div><div class="tb-small tb-mute">${fmt(s[m])} / ${fmt(t[m])} g</div></div>`).join('')}</div>
  ${t.ok?'':`<p class="tb-warn" style="margin-top:12px">Ziel ist ein Platzhalter (2.000 kcal). Trag bei deinem Profil Geschlecht, Alter, Größe und Gewicht ein, dann rechne ich dein echtes Ziel aus.</p>`}
 </div>`;
 // Wochenplan-Übernahme
 const planned=planFor(k).filter(x=>!d.taken.includes(x.slot+':'+x.rid));
 if(planned.length) h+=`<div class="tb-card tb-plan tb-span"><div class="tb-row"><h3 style="font-size:18px">Aus deinem Wochenplan</h3><span class="tb-sp"></span>${planned.length>1?`<button class="tb-btn sm pri" data-takeall="1">Alle übernehmen</button>`:''}</div>
  ${planned.map(x=>`<div class="tb-item"><span class="tb-it" style="flex:1"><b>${esc(x.recipe.name)}</b><span class="tb-small tb-mute">${esc(mealName(x.meal))} · 1 Portion${x.recipe.nutrition?.kcal?` · ${fmt(x.recipe.nutrition.kcal)} kcal`:''}</span></span><button class="tb-btn sm" data-take="${esc(x.slot+':'+x.rid)}">Gegessen</button></div>`).join('')}</div>`;
 // Mahlzeiten
 for(const [m,mn] of MEALS){
  const its=allItems(k).filter(i=>i.meal===m), sk=its.reduce((a,i)=>a+i.kcal,0);
  h+=`<div class="tb-card tb-meal"><div class="tb-row"><div class="tb-sp"><h3>${mn}</h3><span class="tb-small tb-mute">${fmt(sk)} von ~${fmt(t.kcal*MEAL_SHARE[m])} kcal</span></div>
   <button class="tb-ib" data-scan="${m}" aria-label="${mn}: Barcode scannen">${ICON.scan}</button><button class="tb-ib acc" data-add="${m}" aria-label="${mn}: Eintrag hinzufügen">${ICON.plus}</button></div>
   ${its.length?`<div style="margin-top:8px">${its.map(i=>i.kind==='promille'?`<div class="tb-item"><span class="tb-it" style="flex:1"><b>${esc(i.name)}</b><span class="tb-small tb-mute">${fmt(i.qty)} ml · aus dem Promillerechner</span></span><span style="font-weight:700">${fmt(i.kcal)}</span></div>`:`<div class="tb-item"><button class="tb-it" data-edit="${i.id}"><b>${esc(i.name)}</b><span class="tb-small tb-mute">${esc(qtyText(i))}${i.brand?' · '+esc(i.brand):''} · ${fmt(i.p)} E / ${fmt(i.c)} K / ${fmt(i.f)} F</span></button><span style="font-weight:700">${fmt(i.kcal)}</span><button class="tb-del" data-del="${i.id}" aria-label="${esc(i.name)} löschen">${ICON.x}</button></div>`).join('')}</div>`:''}
  </div>`;
 }
 // Aktivitäten
 h+=`<div class="tb-card"><div class="tb-row"><div class="tb-sp"><h3 style="font-size:18px">Aktivitäten</h3><span class="tb-small tb-mute">${fmt(s.act)} kcal${pl.addAct?' werden deinem Ziel gutgeschrieben':' (nicht aufs Ziel angerechnet)'}</span></div><button class="tb-ib acc" data-act="1" aria-label="Aktivität hinzufügen">${ICON.plus}</button></div>
  ${d.act.map(a=>`<div class="tb-item"><span style="flex:1"><b>${esc(a.name)}</b><span class="tb-small tb-mute">${a.min?a.min+' Min':''}${a.steps?fmt(a.steps)+' Schritte':''}</span></span><span style="font-weight:700">${fmt(a.kcal)}</span><button class="tb-del" data-delact="${a.id}" aria-label="${esc(a.name)} löschen">${ICON.x}</button></div>`).join('')}</div>`;
 // Wasser + Gewicht
 if(pl.waterOn){
  const gl=Math.max(8,Math.ceil(t.water/250)), on=Math.round((d.water||0)/250);
  h+=`<div class="tb-card"><div class="tb-row"><div class="tb-sp"><h3 style="font-size:18px">Wasser</h3><span class="tb-small tb-mute">${fmt1((d.water||0)/1000)} von ${fmt1(t.water/1000)} l</span></div><button class="tb-ib" data-water="-250" aria-label="Glas weniger">−</button><button class="tb-ib acc" data-water="250" aria-label="Glas mehr">${ICON.plus}</button></div>
  <div class="tb-chips" style="margin-top:10px">${Array.from({length:Math.min(gl,Math.max(gl,on+1))},(_,i)=>`<button class="tb-glass${i<on?' on':''}" data-glass="${i}" aria-label="${i+1} Gläser"></button>`).join('')}</div></div>`;
 }
 const bw=P().body.find(b=>b.date===k);
 h+=`<div class="tb-card"><div class="tb-row"><div class="tb-sp"><h3 style="font-size:18px">Körper</h3><span class="tb-small tb-mute">${bw?.w?`${fmt1(bw.w)} kg gewogen`:weightAt(k)?`zuletzt ${fmt1(weightAt(k))} kg`:'Noch kein Gewicht'}${bw?.fat?` · ${fmt1(bw.fat)} % Fett`:''}</span></div><button class="tb-btn sm" data-body="${k}">${ICON.scale}${bw?'Ändern':'Wiegen'}</button></div></div>`;
 h+=`</div>`;
 el.innerHTML=`<div class="tb">${h}</div>`;
}
const mealName=m=>(MEALS.find(x=>x[0]===m)||[,'Snacks'])[1];
function qtyText(i){ return i.unit==='Portion'?`${fmt1(i.qty)} ${i.qty==1?'Portion':'Portionen'}`:`${fmt(i.qty)} ${i.unit}`; }
function planFor(k){
 let list=[]; try{ list=RV.plannedMeals?RV.plannedMeals(k)||[]:[]; }catch(e){}
 return list.map(x=>{ const r=x.recipe||RV.recipe?.(x.rid); if(!r) return null; const sl=String(x.slot||'');
  const meal=MEALS.some(m=>m[0]===sl)?sl:/fr/.test(sl)?'fruehstueck':/mit/.test(sl)?'mittag':/abend/.test(sl)?'abend':'snack';
  return {slot:sl,rid:r.id,recipe:r,meal}; }).filter(Boolean);
}

/* ---------- Ansicht: Woche ---------- */
function vWoche(el){
 const mon=monday(D.wk||cur()), ks=Array.from({length:7},(_,i)=>addDays(mon,i));
 const S=ks.map(k=>({k,s:sums(k),b:budget(k),t:targets(k)}));
 const withData=S.filter(x=>x.s.n);
 const avg=f=>withData.length?withData.reduce((a,x)=>a+f(x),0)/withData.length:0;
 const inGoal=withData.filter(x=>x.s.kcal<=x.b*1.05&&x.s.kcal>=x.b*.8).length;
 const d0=dparse(mon), d6=dparse(ks[6]);
 const wv=P().body.filter(m=>m.date>=ks[0]&&m.date<=ks[6]&&m.w!=null).sort((a,b)=>a.date<b.date?-1:1).map(m=>m.w);
 let h=`<div class="tb-date"><button class="tb-ib" data-wk="-7" aria-label="Woche zurück">${ICON.left}</button><b>${d0.getDate()}. ${MON[d0.getMonth()]} – ${d6.getDate()}. ${MON[d6.getMonth()]}</b><button class="tb-ib" data-wk="7" aria-label="Woche vor">${ICON.right}</button></div>
 <div class="tb-grid2"><div class="tb-card tb-span"><h3 style="font-size:18px">Kalorien pro Tag</h3><span class="tb-small tb-mute">Gestrichelt: dein Tagesziel inkl. Sport</span>
 ${chart({kind:'bar',title:'Kalorien pro Tag dieser Woche',labels:ks.map(k=>WD[dparse(k).getDay()]),full:ks.map(dayLabel),series:[{name:'Gegessen',color:'var(--a)',vals:S.map(x=>x.s.n?x.s.kcal:null)}],ref:S.map(x=>x.b),unit:'kcal',barColor:(i,v)=>v>S[i].b*1.05?'var(--over)':'var(--a)',empty:'Diese Woche ist noch nichts eingetragen.'})}
 <div class="tb-legend"><span><i style="background:var(--a)"></i>im Rahmen</span><span><i style="background:var(--over)"></i>über dem Ziel</span><span>- - Ziel</span></div></div>
 <div class="tb-card tb-span"><div class="tb-stats">
  <div class="tb-stat"><b>${fmt(avg(x=>x.s.kcal))}</b><span class="tb-small tb-mute">Ø kcal pro Tag</span></div>
  <div class="tb-stat"><b>${inGoal}/${withData.length||0}</b><span class="tb-small tb-mute">Tage im Ziel</span></div>
  <div class="tb-stat"><b>${fmt(S.reduce((a,x)=>a+x.s.act,0))}</b><span class="tb-small tb-mute">kcal durch Sport</span></div>
  <div class="tb-stat"><b>${wv.length>1?(wv[wv.length-1]-wv[0]>0?'+':'')+fmt1(wv[wv.length-1]-wv[0]):wv.length?fmt1(wv[0]):'–'}</b><span class="tb-small tb-mute">${wv.length>1?'kg Veränderung':'kg Gewicht'}</span></div>
 </div>
 <h3 style="font-size:16px;margin-top:16px">Ø Makros</h3>
 <div class="tb-macros">${['c','p','f'].map(m=>{ const v=avg(x=>x.s[m]), tg=avg(x=>x.t[m])||S[0].t[m]; return `<div><div class="tb-small"><b>${MN[m]}</b></div><div class="tb-bar"><i style="width:${Math.min(100,v/tg*100)}%;background:${MC[m]}"></i></div><div class="tb-small tb-mute">${fmt(v)} / ${fmt(tg)} g</div></div>`; }).join('')}</div></div>
 <div class="tb-card tb-span">${S.map(x=>{ const dd=dparse(x.k); return `<button class="tb-wday" data-goday="${x.k}"><span><b>${WD[dd.getDay()]}</b><br><span class="tb-small tb-mute">${dd.getDate()}.${dd.getMonth()+1}.</span></span><span><div class="tb-bar" style="margin:0"><i style="width:${Math.min(100,x.s.kcal/x.b*100)}%;background:${x.s.kcal>x.b*1.05?'var(--over)':'var(--a)'}"></i></div><span class="tb-small tb-mute">${x.s.n?`${x.s.n} Einträge${x.s.act?` · ${fmt(x.s.act)} kcal Sport`:''}`:'nichts eingetragen'}</span></span><span style="font-weight:700">${x.s.n?fmt(x.s.kcal):'–'}<span class="tb-small tb-mute"> / ${fmt(x.b)}</span></span></button>`; }).join('')}</div></div>`;
 el.innerHTML=`<div class="tb">${h}</div>`; bindCharts(el);
}

/* ---------- Ansicht: Verlauf ---------- */
function vVerlauf(el){
 const n=D.range||30, end=today(), ks=Array.from({length:n},(_,i)=>addDays(end,i-n+1));
 const lab=ks.map(k=>{ const d=dparse(k); return `${d.getDate()}.${d.getMonth()+1}.`; }), full=ks.map(dayLabel);
 const S=ks.map(k=>({s:sums(k),b:budget(k)}));
 const body=P().body.slice().sort((a,b)=>a.date<b.date?-1:1);
 const bm=D.bm||'fat'; const bmDef=BODY.find(b=>b[0]===bm);
 const bval=(k,f)=>{ const m=body.find(x=>x.date===k); if(!m) return null; if(f==='bmi') return m.bmi??(m.w?bmiOf(m.w):null); return m[f]??null; };
 const tgW=num(P().plan.target);
 const metrics=BODY.filter(b=>b[0]!=='w'&&body.some(m=>bval(m.date,b[0])!=null));
 let h=`<div class="tb-row"><div class="tb-chips">${[[7,'7 Tage'],[30,'30 Tage'],[90,'3 Monate'],[365,'1 Jahr']].map(([v,l])=>`<button class="tb-chip" data-range="${v}" aria-pressed="${n===v}">${l}</button>`).join('')}</div><span class="tb-sp"></span><button class="tb-btn sm pri" data-body="${today()}">${ICON.scale}Messung</button></div>
 <div class="tb-grid2">
 <div class="tb-card"><h3 style="font-size:18px">Gewicht</h3>${chart({kind:'line',title:'Gewichtsverlauf',labels:lab,full,series:[{name:'Gewicht',color:'light-dark(#257de0,#338ced)',vals:ks.map(k=>bval(k,'w'))}],ref:tgW?{val:tgW,label:'Ziel '+fmt1(tgW)+' kg'}:null,unit:'kg',dec:1,empty:'Noch keine Wiegung in diesem Zeitraum. Tipp auf „Messung“.'})}</div>
 <div class="tb-card"><h3 style="font-size:18px">Kalorien</h3>${chart({kind:'bar',title:'Kalorien pro Tag',labels:lab,full,series:[{name:'Gegessen',color:'var(--a)',vals:S.map(x=>x.s.n?x.s.kcal:null)}],ref:S.map(x=>x.b),unit:'kcal',barColor:(i,v)=>v>S[i].b*1.05?'var(--over)':'var(--a)'})}</div>
 <div class="tb-card"><h3 style="font-size:18px">Makros in Gramm</h3>${chart({kind:'line',title:'Makronährstoffe pro Tag',labels:lab,full,series:['p','c','f'].map(m=>({name:MN[m],color:MC[m],vals:S.map(x=>x.s.n?x.s[m]:null)})),unit:'g',yMin0:true})}</div>
 <div class="tb-card"><h3 style="font-size:18px">Körperwerte</h3>${metrics.length?`<div class="tb-chips" style="margin-top:8px">${metrics.map(b=>`<button class="tb-chip" data-bm="${b[0]}" aria-pressed="${bm===b[0]}">${b[1]}</button>`).join('')}</div>
  ${chart({kind:'line',title:bmDef[1],labels:lab,full,series:[{name:bmDef[1],color:'light-dark(#f47230,#e76624)',vals:ks.map(k=>bval(k,metrics.some(x=>x[0]===bm)?bm:metrics[0][0]))}],unit:(metrics.find(x=>x[0]===bm)||metrics[0])[2],dec:1})}`:'<p class="tb-mute tb-small" style="padding:16px 0">Körperfett, Muskelmasse, Wasser, BMI usw. erscheinen hier, sobald du sie bei einer Messung einträgst.</p>'}</div>
 ${body.length?`<div class="tb-card tb-span"><h3 style="font-size:18px">Alle Messungen</h3><div class="tb-scroll"><table class="tb-table"><thead><tr><th>Datum</th>${BODY.map(b=>`<th>${b[1]}${b[2]?` (${b[2]})`:''}</th>`).join('')}<th></th></tr></thead><tbody>${body.slice().reverse().slice(0,60).map(m=>`<tr><td>${esc(dayLabel(m.date))}</td>${BODY.map(b=>{ const v=bval(m.date,b[0]); return `<td>${v==null?'–':b[3]?fmt1(v):fmt(v)}</td>`; }).join('')}<td><button class="tb-del" data-body="${m.date}" aria-label="Messung bearbeiten">${ICON.edit}</button></td></tr>`).join('')}</tbody></table></div></div>`:''}
 </div>`;
 el.innerHTML=`<div class="tb">${h}</div>`; bindCharts(el);
}

/* ---------- Ansicht: Ziele / Kalorienplaner ---------- */
function vZiele(el){
 const p=person(), pl=P().plan, t=targets(today()), w=t.w;
 const tgW=num(pl.target);
 let prog='';
 if(t.ok&&tgW&&w&&pl.mode!=='hold'&&Math.sign(tgW-w)===(pl.mode==='gain'?1:-1)){ const wk=Math.abs(tgW-w)/pl.rate; const dd=new Date(); dd.setDate(dd.getDate()+Math.round(wk*7)); prog=`Bei ${fmt2(pl.rate)} kg pro Woche erreichst du ${fmt1(tgW)} kg etwa am <b>${dd.getDate()}. ${MON[dd.getMonth()]} ${dd.getFullYear()}</b>.`; }
 let h=`<div class="tb-grid2">
 <div class="tb-card tb-span"><h3 style="font-size:20px">Dein Tagesziel</h3>
  <div class="tb-stats" style="margin-top:12px">
   <div class="tb-stat"><b>${t.bmr?fmt(t.bmr):'–'}</b><span class="tb-small tb-mute">Grundumsatz (Mifflin-St Jeor)</span></div>
   <div class="tb-stat"><b>${t.tdee?fmt(t.tdee):'–'}</b><span class="tb-small tb-mute">Gesamtumsatz mit Alltag × ${esc(String(p.act||'1.55').replace('.',','))}</span></div>
   <div class="tb-stat"><b>${pl.mode==='hold'?'±0':(pl.mode==='lose'?'−':'+')+fmt(pl.rate*7700/7)}</b><span class="tb-small tb-mute">kcal für dein Ziel</span></div>
   <div class="tb-stat" style="background:var(--a);color:var(--ai)"><b>${fmt(t.kcal)}</b><span class="tb-small">kcal am Tag</span></div>
  </div>
  ${t.ok?'':`<p class="tb-warn" style="margin-top:12px">Für ${esc(p.name)} fehlen noch Geschlecht, Alter, Größe oder Gewicht im Profil („Wer isst“). Bis dahin rechne ich mit 2.000 kcal.</p>`}
  ${t.low?`<p class="tb-warn" style="margin-top:12px">Das Ziel liegt unter deinem Grundumsatz bzw. unter ${p.sex==='m'?'1.500':'1.200'} kcal. Lieber ein langsameres Tempo wählen.</p>`:''}
  <p class="tb-note" style="margin-top:10px">Gewicht kommt aus deiner letzten Messung${w?` (${fmt1(w)} kg)`:''}, der Rest aus dem Profil von ${esc(p.name)}. Alles grob geschätzt, kein medizinischer Rat.</p>
 </div>
 <div class="tb-card"><h3 style="font-size:18px">Ziel</h3>
  <div class="tb-chips" style="margin-top:10px">${GOALS.map(([v,l])=>`<button class="tb-chip" data-goal="${v}" aria-pressed="${pl.mode===v}">${l}</button>`).join('')}</div>
  ${pl.mode!=='hold'?`<p class="tb-small tb-mute" style="margin-top:12px">Tempo pro Woche</p><div class="tb-chips">${RATES[pl.mode].map(r=>`<button class="tb-chip" data-rate="${r}" aria-pressed="${pl.rate===r}">${fmt2(r)} kg</button>`).join('')}</div>`:''}
  <div class="tb-form" style="margin-top:12px"><label class="tb-field">Zielgewicht (kg)<input data-plan="target" type="number" inputmode="decimal" step="0.1" value="${esc(pl.target??'')}" placeholder="z. B. 75"></label>
  <label class="tb-field">Wasser pro Tag (ml)<input data-plan="water" type="number" inputmode="numeric" step="250" value="${esc(pl.water??'')}" placeholder="${fmt(t.water)}"></label></div>
  ${prog?`<p class="tb-small" style="margin-top:10px">${prog}</p>`:''}
 </div>
 <div class="tb-card"><h3 style="font-size:18px">Makro-Verteilung</h3>
  <div class="tb-chips" style="margin-top:10px">${Object.entries(MACROS).map(([v,[l]])=>`<button class="tb-chip" data-macro="${v}" aria-pressed="${pl.macro===v}">${l}</button>`).join('')}</div>
  <div class="tb-macros">${['c','p','f'].map(m=>`<div><b style="font-size:20px">${fmt(t[m])} g</b><div class="tb-bar"><i style="width:${(MACROS[pl.macro]||MACROS.balanced)[1][m]*100}%;background:${MC[m]}"></i></div><span class="tb-small tb-mute">${MN[m]} · ${r0((MACROS[pl.macro]||MACROS.balanced)[1][m]*100)} %</span></div>`).join('')}</div>
 </div>
 <div class="tb-card"><h3 style="font-size:18px">Einstellungen</h3>
  <div class="tb-chips" style="margin-top:10px"><button class="tb-chip" data-tog="addAct" aria-pressed="${pl.addAct}">Sport-kcal aufs Ziel anrechnen</button><button class="tb-chip" data-tog="waterOn" aria-pressed="${pl.waterOn}">Wasser zählen</button></div>
  <p class="tb-note" style="margin-top:10px">Sport wird netto gerechnet (MET minus Ruheumsatz). Wenn dein Alltagsfaktor im Profil schon viel Sport enthält, lass das Anrechnen lieber aus.</p>
 </div>
 <div class="tb-card"><h3 style="font-size:18px">Eigene Lebensmittel</h3>
  ${D.foods.length?D.foods.map(f=>`<div class="tb-item"><span style="flex:1"><b>${esc(f.name)}</b><span class="tb-small tb-mute">${f.brand?esc(f.brand)+' · ':''}${fmt(f.kcal)} kcal / 100 ${f.unit||'g'}${f.ean?' · EAN '+esc(f.ean):''}</span></span><button class="tb-del" data-food="${f.id}" aria-label="${esc(f.name)} bearbeiten">${ICON.edit}</button></div>`).join(''):'<p class="tb-small tb-mute" style="margin-top:8px">Noch keine. Gescannte Produkte merkt sich die App automatisch.</p>'}
  <button class="tb-btn sm" data-food="" style="margin-top:10px">${ICON.plus}Lebensmittel anlegen</button>
 </div>
 <div class="tb-card tb-span"><h3 style="font-size:18px">Deine Daten</h3>
  <p class="tb-small tb-mute" style="margin-top:6px">Alles bleibt auf diesem Gerät, keine Cloud. Sicher dir ab und zu eine Datei, z. B. in iCloud Drive, um aufs iPad umzuziehen.</p>
  <div class="tb-chips" style="margin-top:10px"><button class="tb-btn sm" data-export="1">Sichern (Datei)</button><label class="tb-btn sm">Wiederherstellen<input type="file" accept="application/json,.json" data-import="1" hidden></label></div>
  <p class="tb-note" style="margin-top:12px">Produktdaten aus <a href="https://world.openfoodfacts.org" target="_blank" rel="noopener">Open Food Facts</a>, verfügbar unter der <a href="https://opendatacommons.org/licenses/odbl/1-0/" target="_blank" rel="noopener">Open Database License (ODbL)</a>. Angaben ohne Gewähr. Barcode-Erkennung: ZXing (MIT).</p>
 </div></div>`;
 el.innerHTML=`<div class="tb">${h}</div>`;
}

/* ---------- Modale Fenster ---------- */
let modal=null, scanStop=null, lastFocus=null;
function openModal(html){
 closeModal(true); lastFocus=document.activeElement;
 modal=document.createElement('div'); modal.className='tb-modal';
 modal.innerHTML=`<div class="tb-panel tb" role="dialog" aria-modal="true">${html}</div>`;
 document.body.appendChild(modal); document.body.style.overflow='hidden';
 modal.addEventListener('click',e=>{ if(e.target===modal) closeModal(); });
 const f=modal.querySelector('[autofocus]'); if(f&&matchMedia('(hover:hover)').matches) f.focus();
 return modal.firstElementChild;
}
function closeModal(silent){ stopScan(); if(modal){ modal.remove(); modal=null; document.body.style.overflow=''; if(!silent) lastFocus?.focus?.(); } }
document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&modal) closeModal(); });
const mhead=(t,back)=>`<div class="tb-row">${back?`<button class="tb-ib" data-mback="${back}" aria-label="Zurück">${ICON.left}</button>`:''}<h3 style="font-size:22px;flex:1">${esc(t)}</h3><button class="tb-ib" data-mclose="1" aria-label="Schließen">${ICON.x}</button></div>`;

/* Hinzufügen: Suche */
let addCtx={meal:'snack',k:null};
function openAdd(meal,q=''){
 addCtx={meal,k:cur()};
 const p=openModal(`${mhead(mealName(meal)+' hinzufügen')}
  <input class="tb-in" id="tbQ" type="search" placeholder="Rezept, Lebensmittel oder Marke" autocomplete="off" value="${esc(q)}" autofocus aria-label="Suchen">
  <div class="tb-chips"><button class="tb-btn sm" data-scan="${meal}">${ICON.scan}Barcode</button><button class="tb-btn sm" data-food="" data-formeal="1">${ICON.plus}Eigenes</button><button class="tb-btn sm" data-quick="1">Nur kcal</button></div>
  <div id="tbRes"></div>`);
 const run=()=>searchLocal(p.querySelector('#tbQ').value);
 p.querySelector('#tbQ').oninput=run; run();
 bindModal(p);
}
function searchLocal(q){
 const box=modal?.querySelector('#tbRes'); if(!box) return;
 const nq=norm(q.trim()), words=nq.split(/\s+/).filter(Boolean);
 const hit=s=>words.every(w=>s.includes(w));
 let h='';
 if(!words.length){
  const rec=D.recent.map(r=>srcByKey(r.key)).filter(Boolean).slice(0,12);
  h+=rec.length?`<p class="tb-sec">Zuletzt</p>${rec.map(resRow).join('')}`:`<p class="tb-small tb-mute" style="padding:12px 0">Such nach einem Rezept aus der App, einem eigenen Lebensmittel oder online bei Open Food Facts. Oder scann den Barcode.</p>`;
 } else {
  const foods=D.foods.filter(f=>hit(norm(f.name+' '+(f.brand||'')))).slice(0,12).map(foodSrc);
  const recs=(RV.recipes||[]).filter(r=>hit(norm(r.name))).slice(0,20).map(recipeSrc);
  if(foods.length) h+=`<p class="tb-sec">Meine Lebensmittel</p>${foods.map(resRow).join('')}`;
  if(recs.length) h+=`<p class="tb-sec">Rezepte</p>${recs.map(resRow).join('')}`;
  if(!foods.length&&!recs.length) h+=`<p class="tb-small tb-mute" style="padding:12px 0">Lokal nichts gefunden.</p>`;
  if(nq.length>=3) h+=`<button class="tb-btn full" data-online="1" style="margin-top:10px">„${esc(q.trim())}“ bei Open Food Facts suchen</button><div id="tbOnline"></div>`;
 }
 box.innerHTML=h;
}
let SRC={}; // Ergebnis-Objekte für Klicks
function resRow(s){ const k=s.kind+':'+s.ref; SRC[k]=s; return `<button class="tb-res" data-pick="${esc(k)}">${s.img?`<img src="${esc(s.img)}" alt="" loading="lazy">`:''}<span style="flex:1"><b>${esc(s.name)}</b><span class="tb-small tb-mute">${esc(s.sub||'')}</span></span>${ICON.right.replace('<svg','<svg width="18" height="18"')}</button>`; }
function srcByKey(key){
 if(SRC[key]) return SRC[key];
 const [kind,ref]=[key.slice(0,key.indexOf(':')),key.slice(key.indexOf(':')+1)];
 if(kind==='recipe'){ const r=RV.recipe?.(ref); return r?recipeSrc(r):null; }
 if(kind==='food'){ const f=D.foods.find(x=>x.id===ref)||D.off[ref]; return f?foodSrc(f):null; }
 return null;
}

/* Online-Suche Open Food Facts */
async function searchOnline(q){
 const box=modal?.querySelector('#tbOnline'); if(!box) return;
 box.innerHTML=`<p class="tb-small tb-mute" style="padding:12px 0">Suche bei Open Food Facts …</p>`;
 try{
  const u=`${OFF}/cgi/search.pl?search_terms=${encodeURIComponent(q)}&search_simple=1&action=process&json=1&page_size=24&sort_by=unique_scans_n&tagtype_0=countries&tag_contains_0=contains&tag_0=germany&fields=${OFF_FIELDS}`;
  const j=await getJSON(u);
  const list=(j.products||[]).map(offToFood).filter(f=>f&&f.kcal!=null);
  box.innerHTML=list.length?`<p class="tb-sec">Open Food Facts</p>${list.map(f=>{ D.off[f.id]=f; return resRow(foodSrc(f)); }).join('')}`:`<p class="tb-small tb-mute" style="padding:12px 0">Online nichts mit Nährwerten gefunden.</p>`;
 }catch(e){ box.innerHTML=`<p class="tb-warn" style="margin-top:10px">${esc(netMsg(e))}</p>`; }
}
function netMsg(e){ return navigator.onLine===false?'Du bist offline. Online-Suche und Barcode-Abfrage gehen erst wieder mit Internet; eigene Lebensmittel und Rezepte klappen weiter.':'Open Food Facts ist gerade nicht erreichbar'+(location.hostname.includes('claude')?' (in der Claude-Vorschau sind externe Abfragen gesperrt, auf GitHub Pages geht es)':'')+'. Du kannst das Produkt als eigenes Lebensmittel anlegen.'; }
async function getJSON(u){
 const ac=new AbortController(), t=setTimeout(()=>ac.abort(),9000);
 try{ const r=await fetch(u,{signal:ac.signal,headers:{Accept:'application/json'}}); if(!r.ok) throw new Error('HTTP '+r.status); return await r.json(); } finally{ clearTimeout(t); }
}
function offToFood(pr){
 if(!pr) return null; const n=pr.nutriments||{};
 let kcal=n['energy-kcal_100g']; if(kcal==null&&n.energy_100g!=null) kcal=n.energy_100g/4.184;
 const name=(pr.product_name_de||pr.product_name||pr.generic_name||'').trim(); if(!name) return null;
 const ml=/ml|cl|(^|\s)l$/i.test(pr.product_quantity_unit||pr.quantity||'');
 const sq=num(pr.serving_quantity);
 return {id:'off'+pr.code,ean:pr.code,name,brand:(pr.brands||'').split(',')[0].trim(),unit:ml?'ml':'g',kcal:kcal!=null?r1(kcal):null,p:r1(n.proteins_100g),c:r1(n.carbohydrates_100g),f:r1(n.fat_100g),sugar:n.sugars_100g!=null?r1(n.sugars_100g):null,fiber:n.fiber_100g!=null?r1(n.fiber_100g):null,salt:n.salt_100g!=null?r1(n.salt_100g):null,serving:sq&&sq>0?sq:null,servName:pr.serving_size||'',img:pr.image_front_thumb_url||'',src:'off'};
}
async function lookupEAN(ean){
 ean=String(ean).replace(/\D/g,'');
 if(ean.length<8) return toast('Die Nummer ist zu kurz für einen Barcode');
 const own=D.foods.find(f=>f.ean===ean); if(own) return openAmount(foodSrc(own));
 if(D.off['off'+ean]) return openAmount(foodSrc(D.off['off'+ean]));
 const p=openModal(`${mhead('Produkt suchen')}<p class="tb-mute">Frage Open Food Facts nach ${esc(ean)} …</p>`); bindModal(p);
 try{
  const j=await getJSON(`${OFF}/api/v2/product/${ean}.json?fields=${OFF_FIELDS}`);
  const f=j&&j.status===1?offToFood(Object.assign({code:ean},j.product)):null;
  if(!modal) return;
  if(f&&f.kcal!=null){ D.off[f.id]=f; save(); return openAmount(foodSrc(f)); }
  const p2=openModal(`${mhead('Nicht gefunden')}<p>${f?`„${esc(f.name)}“ ist bei Open Food Facts, aber ohne Nährwerte.`:`Den Barcode ${esc(ean)} kennt Open Food Facts noch nicht.`} Leg es einfach selbst an, die Werte stehen hinten auf der Packung. Beim nächsten Scan kennt die App es dann.</p>
   <button class="tb-btn pri full" data-food="" data-ean="${esc(ean)}" data-fname="${esc(f?.name||'')}" data-fbrand="${esc(f?.brand||'')}" data-formeal="1">Selbst anlegen</button><button class="tb-btn full" data-scan="${addCtx.meal}">Nochmal scannen</button>`);
  bindModal(p2);
 }catch(e){
  if(!modal) return;
  const p2=openModal(`${mhead('Keine Verbindung')}<p class="tb-warn">${esc(netMsg(e))}</p><button class="tb-btn pri full" data-food="" data-ean="${esc(ean)}" data-formeal="1">Selbst anlegen</button>`); bindModal(p2);
 }
}

/* Menge wählen */
let amt=null;
function openAmount(src,item,st){
 amt={src,item,meal:item?.meal||addCtx.meal,unit:item?.unit||(src.kind==='recipe'?'Portion':(src.serving?'Portion':(src.unit||'g'))),qty:item?.qty??(src.kind==='recipe'?1:(src.serving?1:100))};
 const rec=D.recent.find(r=>r.key===src.kind+':'+src.ref); if(rec&&!item&&!st&&src.kind!=='recipe'&&(rec.unit!=='Portion'||src.serving)){ amt.unit=rec.unit; amt.qty=rec.qty; }
 if(st) Object.assign(amt,st);
 const units=src.kind==='recipe'?['Portion']:[src.unit||'g'].concat(src.serving?['Portion']:[]);
 const p=openModal(`${mhead(item?'Eintrag ändern':src.name,item?null:'add')}
  ${item?`<p style="font-weight:700">${esc(src.name)}</p>`:''}${src.brand?`<p class="tb-small tb-mute" style="margin-top:-8px">${esc(src.brand)}</p>`:''}
  <div class="tb-row" style="align-items:flex-end"><label class="tb-field" style="flex:1">Menge<input class="tb-in" id="tbQty" type="number" inputmode="decimal" step="any" min="0" value="${amt.qty}"></label>
  ${units.length>1?`<div class="tb-chips">${units.map(u=>`<button class="tb-chip" data-unit="${u}" aria-pressed="${amt.unit===u}">${u==='Portion'?(src.servName?'Portion ('+esc(src.servName)+')':'Portion'):u}</button>`).join('')}</div>`:`<span class="tb-mute" style="padding-bottom:12px">${units[0]==='Portion'?'Portion(en)':units[0]}</span>`}</div>
  <div class="tb-chips">${(amt.unit==='Portion'?[0.5,1,1.5,2]:[50,100,150,200,250]).map(v=>`<button class="tb-chip" data-q="${v}">${String(v).replace('.',',')}</button>`).join('')}</div>
  <div class="tb-nut" id="tbNut"></div>
  <div class="tb-chips">${MEALS.map(([m,n])=>`<button class="tb-chip" data-meal="${m}" aria-pressed="${amt.meal===m}">${n}</button>`).join('')}</div>
  <button class="tb-btn pri full" data-save="1">${item?'Speichern':'Eintragen'}</button>
  ${src.kind==='recipe'&&RV.openRecipe?`<button class="tb-btn full" data-recipe="${esc(src.ref)}">Rezept ansehen</button>`:''}
  ${src.src==='off'?`<p class="tb-note">Daten: Open Food Facts (ODbL), ohne Gewähr${src.ean?' · EAN '+esc(src.ean):''}.</p>`:''}`);
 const upd=()=>{ amt.qty=num(p.querySelector('#tbQty').value)||0; const n=nutrFor(src,amt.qty,amt.unit); p.querySelector('#tbNut').innerHTML=`<div><b>${fmt(n.kcal)}</b><span class="tb-small tb-mute">kcal</span></div>${['p','c','f'].map(m=>`<div><b>${fmt1(n[m])}</b><span class="tb-small tb-mute">${m==='p'?'Eiweiß':m==='c'?'KH':'Fett'} g</span></div>`).join('')}`; };
 p.querySelector('#tbQty').oninput=upd; upd(); bindModal(p);
}

/* Schnell-Eintrag nur kcal */
function openQuick(){
 const p=openModal(`${mhead('Schnell eintragen','add')}
  <div class="tb-form"><label class="tb-field">Bezeichnung<input class="tb-in" id="qN" placeholder="z. B. Kuchen bei Oma"></label><label class="tb-field">kcal<input class="tb-in" id="qK" type="number" inputmode="numeric" autofocus></label>
  <label class="tb-field">Eiweiß g<input class="tb-in" id="qP" type="number" inputmode="decimal"></label><label class="tb-field">Kohlenhydrate g<input class="tb-in" id="qC" type="number" inputmode="decimal"></label><label class="tb-field">Fett g<input class="tb-in" id="qF" type="number" inputmode="decimal"></label></div>
  <button class="tb-btn pri full" data-qsave="1">Eintragen</button>`);
 bindModal(p);
}

/* Eigenes Lebensmittel */
function openFood(id,pre={}){
 const f=D.foods.find(x=>x.id===id)||Object.assign({unit:'g'},pre);
 const fld=(k,l,t='number')=>`<label class="tb-field">${l}<input class="tb-in" data-ff="${k}" type="${t}" ${t==='number'?'inputmode="decimal" step="any"':''} value="${esc(f[k]??'')}"></label>`;
 const p=openModal(`${mhead(id?'Lebensmittel bearbeiten':'Lebensmittel anlegen',pre.formeal?'add':null)}
  <div class="tb-form">${fld('name','Name','text')}${fld('brand','Marke (optional)','text')}${fld('ean','Barcode (optional)','text')}
  <label class="tb-field">Angaben pro<select class="tb-in" data-ff="unit"><option value="g"${f.unit!=='ml'?' selected':''}>100 g</option><option value="ml"${f.unit==='ml'?' selected':''}>100 ml</option></select></label></div>
  <p class="tb-sec">Nährwerte pro 100</p>
  <div class="tb-form">${fld('kcal','kcal')}${fld('p','Eiweiß g')}${fld('c','Kohlenhydrate g')}${fld('f','Fett g')}${fld('sugar','davon Zucker g')}${fld('fiber','Ballaststoffe g')}${fld('salt','Salz g')}</div>
  <p class="tb-sec">Portion (optional)</p>
  <div class="tb-form">${fld('serving','Portion in g/ml')}${fld('servName','Bezeichnung','text')}</div>
  <button class="tb-btn pri full" data-fsave="${esc(id||'')}" data-formeal="${pre.formeal?1:''}">${pre.formeal?'Speichern und eintragen':'Speichern'}</button>
  ${id?`<button class="tb-btn full" data-fdel="${esc(id)}">Löschen</button>`:''}`);
 bindModal(p);
}

/* Aktivität */
function openAct(){
 const w=weightAt(cur())||75; let sel=D.lastAct||'walk', min=30;
 const p=openModal(`${mhead('Aktivität eintragen')}
  <label class="tb-field">Was hast du gemacht?<select class="tb-in" id="aT">${ACTS.map(a=>`<option value="${a[0]}"${a[0]===sel?' selected':''}>${a[1]}</option>`).join('')}<option value="_steps">Schritte (Schrittzähler)</option><option value="_own">Eigene, mit kcal von der Uhr</option></select></label>
  <div id="aBox"></div>
  <p class="tb-note">Berechnet mit deinem Gewicht (${fmt1(w)} kg) über MET-Werte, netto ohne Ruheumsatz. Grobe Schätzung.</p>
  <button class="tb-btn pri full" data-asave="1">Eintragen</button>`);
 const draw=()=>{
  const t=p.querySelector('#aT').value, box=p.querySelector('#aBox');
  if(t==='_steps') box.innerHTML=`<label class="tb-field">Schritte<input class="tb-in" id="aS" type="number" inputmode="numeric" placeholder="z. B. 8000"></label><p class="tb-small" id="aK"></p>`;
  else if(t==='_own') box.innerHTML=`<div class="tb-form"><label class="tb-field">Name<input class="tb-in" id="aN" placeholder="z. B. Spinning-Kurs"></label><label class="tb-field">Minuten<input class="tb-in" id="aM" type="number" inputmode="numeric"></label><label class="tb-field">kcal<input class="tb-in" id="aC" type="number" inputmode="numeric"></label></div>`;
  else box.innerHTML=`<label class="tb-field">Dauer in Minuten<input class="tb-in" id="aM" type="number" inputmode="numeric" value="${min}"></label><div class="tb-chips" style="margin-top:8px">${[15,30,45,60,90].map(v=>`<button class="tb-chip" data-amin="${v}">${v}</button>`).join('')}</div><p class="tb-small" id="aK" style="margin-top:8px"></p>`;
  calc();
 };
 const calc=()=>{
  const t=p.querySelector('#aT').value, k=p.querySelector('#aK'); if(!k) return;
  if(t==='_steps'){ const s=num(p.querySelector('#aS').value)||0; k.innerHTML=`≈ <b>${fmt(s*w*0.0005)}</b> kcal`; return; }
  const a=ACTS.find(x=>x[0]===t), m=num(p.querySelector('#aM').value)||0; k.innerHTML=`≈ <b>${fmt((a[2]-1)*w*m/60)}</b> kcal`;
 };
 p.querySelector('#aT').onchange=draw; p.oninput=calc; draw(); bindModal(p);
 p._actW=w;
}

/* Körper / Waage */
function openBody(k){
 const m=P().body.find(b=>b.date===k)||{date:k};
 const p=openModal(`${mhead('Messung')}
  <label class="tb-field">Datum<input class="tb-in" id="bD" type="date" value="${esc(k)}" max="${today()}"></label>
  <div class="tb-form">${BODY.filter(b=>b[0]!=='bmi').map(([f,l,u])=>`<label class="tb-field">${l}${u?` (${u})`:''}<input class="tb-in" data-bf="${f}" type="number" inputmode="decimal" step="any" value="${esc(m[f]??'')}"></label>`).join('')}
  <label class="tb-field">BMI<input class="tb-in" data-bf="bmi" type="number" inputmode="decimal" step="any" value="${esc(m.bmi??'')}" placeholder="wird berechnet"></label></div>
  <p class="tb-note">Trag ein, was deine Waage anzeigt, alles außer Gewicht ist optional. BMI rechne ich aus Gewicht und Größe, wenn du ihn leer lässt.</p>
  <button class="tb-btn pri full" data-bsave="1">Speichern</button>${Object.keys(m).length>1?`<button class="tb-btn full" data-bdel="${esc(k)}">Messung löschen</button>`:''}`);
 p._bk=Object.keys(m).length>1?k:null; bindModal(p);
}

/* Barcode-Scanner */
function openScan(meal){
 addCtx={meal,k:cur()};
 const p=openModal(`${mhead('Barcode scannen')}
  <div class="tb-video" id="tbVid"><video playsinline muted autoplay></video><div class="tb-frame"></div><div class="tb-line"></div></div>
  <p class="tb-small tb-mute" id="tbScanMsg">Halte den Strichcode in den Rahmen.</p>
  <div class="tb-row"><input class="tb-in" id="tbEan" inputmode="numeric" pattern="[0-9]*" placeholder="Oder Nummer eintippen" aria-label="EAN-Nummer"><button class="tb-btn pri" data-ean-go="1">Los</button></div>
  <label class="tb-btn full">${ICON.photo}Foto vom Barcode<input type="file" accept="image/*" capture="environment" id="tbPhoto" hidden></label>
  <p class="tb-note">Produktdaten: Open Food Facts (ODbL).</p>`);
 bindModal(p);
 p.querySelector('#tbPhoto').onchange=e=>{ const f=e.target.files[0]; if(f) decodePhoto(f); };
 p.querySelector('#tbEan').onkeydown=e=>{ if(e.key==='Enter') lookupEAN(e.target.value); };
 startScan(p.querySelector('video'));
}
const scanMsg=t=>{ const m=modal?.querySelector('#tbScanMsg'); if(m) m.innerHTML=t; };
const FORMATS=['ean_13','ean_8','upc_a','upc_e'];
async function nativeDetector(){
 if(!('BarcodeDetector' in window)) return null;
 try{ const ok=await BarcodeDetector.getSupportedFormats(); const f=FORMATS.filter(x=>ok.includes(x)); return f.length?new BarcodeDetector({formats:f}):null; }catch(e){ return null; }
}
let zxP=null;
function loadZXing(){
 if(window.ZXingBrowser) return Promise.resolve(window.ZXingBrowser);
 return zxP||(zxP=new Promise((res,rej)=>{ const s=document.createElement('script'); s.src=ZXING_SRC; s.onload=()=>window.ZXingBrowser?res(window.ZXingBrowser):rej(new Error('zxing')); s.onerror=()=>{ zxP=null; rej(new Error('zxing')); }; document.head.appendChild(s); }));
}
function zxReader(ZX){ const hints=new Map(); try{ hints.set(2,[ZX.BarcodeFormat.EAN_13,ZX.BarcodeFormat.EAN_8,ZX.BarcodeFormat.UPC_A,ZX.BarcodeFormat.UPC_E]); }catch(e){} return new ZX.BrowserMultiFormatOneDReader(hints,{delayBetweenScanAttempts:120}); }
async function startScan(video){
 let done=false; const hit=code=>{ if(done) return; done=true; navigator.vibrate?.(60); stopScan(); lookupEAN(code); };
 if(!navigator.mediaDevices?.getUserMedia){ return scanMsg('Kamera ist hier nicht verfügbar'+(location.protocol!=='https:'?' (braucht https)':'')+'. Mach ein Foto oder tipp die Nummer ein.'); }
 try{
  const det=await nativeDetector();
  if(det){
   const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1280}},audio:false});
   if(!modal){ stream.getTracks().forEach(t=>t.stop()); return; }
   video.srcObject=stream; await video.play().catch(()=>{});
   let raf=0, busy=false;
   const tick=async()=>{ if(done) return; if(!busy&&video.readyState>=2){ busy=true; try{ const r=await det.detect(video); if(r[0]) hit(r[0].rawValue); }catch(e){} busy=false; } raf=requestAnimationFrame(tick); };
   tick(); scanStop=()=>{ cancelAnimationFrame(raf); stream.getTracks().forEach(t=>t.stop()); };
   return;
  }
  scanMsg('Scanner wird geladen …');
  const ZX=await loadZXing(); if(!modal) return;
  const ctl=await zxReader(ZX).decodeFromConstraints({video:{facingMode:{ideal:'environment'},width:{ideal:1280}},audio:false},video,(res)=>{ if(res) hit(res.getText()); });
  if(!modal||done){ ctl.stop(); return; }
  scanStop=()=>ctl.stop(); scanMsg('Halte den Strichcode in den Rahmen.');
 }catch(e){
  const v=modal?.querySelector('#tbVid'); if(v) v.hidden=true;
  scanMsg(e&&e.name==='NotAllowedError'?'Kamera-Zugriff wurde nicht erlaubt (Einstellungen › Safari › Kamera). Foto oder Nummer gehen auch.':e?.message==='zxing'?'Scanner konnte nicht geladen werden. Foto oder Nummer gehen auch.':'Kamera nicht verfügbar'+(location.hostname.includes('claude')?' (in der Claude-Vorschau gesperrt, auf GitHub Pages geht es)':'')+'. Mach ein Foto oder tipp die Nummer ein.');
 }
}
function stopScan(){ if(scanStop){ try{ scanStop(); }catch(e){} scanStop=null; } }
async function decodePhoto(file){
 stopScan(); scanMsg('Lese Foto …'); const url=URL.createObjectURL(file);
 try{
  const det=await nativeDetector();
  if(det){ const img=await createImageBitmap(file); const r=await det.detect(img); if(r[0]) return lookupEAN(r[0].rawValue); }
  const ZX=await loadZXing(); const res=await zxReader(ZX).decodeFromImageUrl(url); return lookupEAN(res.getText());
 }catch(e){ scanMsg('Kein Barcode erkannt. Probier ein schärferes Foto, näher dran, oder tipp die Nummer ein.'); }
 finally{ URL.revokeObjectURL(url); }
}

/* Klicks in Modalen */
function bindModal(p){
 p.onclick=e=>{
  const b=e.target.closest('button'); if(!b) return; const ds=b.dataset, k=addCtx.k||cur();
  if(ds.mclose) return closeModal();
  if(ds.mback==='add') return openAdd(addCtx.meal);
  if(ds.scan!=null) return openScan(ds.scan||addCtx.meal);
  if(ds.quick) return openQuick();
  if(ds.online) return searchOnline(p.querySelector('#tbQ').value.trim());
  if(ds.pick){ const s=SRC[ds.pick]||srcByKey(ds.pick); if(s) openAmount(s); return; }
  if(ds.food!=null) return openFood(ds.food||null,{formeal:!!ds.formeal,ean:ds.ean||'',name:ds.fname||'',brand:ds.fbrand||''});
  if(ds.unit){ const sv=amt.src.serving; let q=amt.qty; if(ds.unit!==amt.unit&&sv) q=ds.unit==='Portion'?(r1(q/sv)||1):r0(q*sv); return openAmount(amt.src,amt.item,{unit:ds.unit,qty:q,meal:amt.meal}); }
  if(ds.q){ p.querySelector('#tbQty').value=ds.q; p.querySelector('#tbQty').dispatchEvent(new Event('input')); return; }
  if(ds.meal){ amt.meal=ds.meal; p.querySelectorAll('[data-meal]').forEach(x=>x.setAttribute('aria-pressed',x===b)); return; }
  if(ds.recipe){ const id=ds.recipe; closeModal(); try{ RV.openRecipe(id); }catch(err){ RV.openRecipe(RV.recipe(id)); } return; }
  if(ds.save){
   if(!amt.qty) return toast('Gib eine Menge ein');
   if(amt.item){ const d=day(k,true), i=d.items.findIndex(x=>x.id===amt.item.id); const n=nutrFor(amt.src,amt.qty,amt.unit); if(i>=0) Object.assign(d.items[i],{qty:amt.qty,unit:amt.unit,meal:amt.meal,kcal:r1(n.kcal),p:r1(n.p),c:r1(n.c),f:r1(n.f)}); save(); }
   else addEntry(k,amt.meal,amt.src,amt.qty,amt.unit);
   closeModal(); refresh(); toast(`${amt.src.name} eingetragen`); return;
  }
  if(ds.qsave){ const kc=num(p.querySelector('#qK').value); if(!kc) return toast('Wie viele kcal?'); day(k,true).items.push({id:uid(),meal:addCtx.meal,kind:'quick',ref:'',name:p.querySelector('#qN').value.trim()||'Schnelleintrag',qty:1,unit:'Portion',kcal:kc,p:num(p.querySelector('#qP').value)||0,c:num(p.querySelector('#qC').value)||0,f:num(p.querySelector('#qF').value)||0}); save(); closeModal(); refresh(); return; }
  if(ds.fsave!=null){
   const o={}; p.querySelectorAll('[data-ff]').forEach(i=>{ const f=i.dataset.ff; o[f]=['name','brand','ean','unit','servName'].includes(f)?i.value.trim():num(i.value); });
   if(!o.name) return toast('Gib einen Namen ein'); if(o.kcal==null) return toast('Die kcal pro 100 brauche ich mindestens');
   o.ean=(o.ean||'').replace(/\D/g,''); ['p','c','f'].forEach(m=>{ if(o[m]==null) o[m]=0; });
   let f=D.foods.find(x=>x.id===ds.fsave); if(f) Object.assign(f,o); else { f=Object.assign({id:'f'+uid()},o); D.foods.push(f); }
   save();
   if(ds.formeal) return openAmount(foodSrc(f));
   closeModal(); refresh(); toast('Gespeichert'); return;
  }
  if(ds.fdel){ D.foods=D.foods.filter(x=>x.id!==ds.fdel); save(); closeModal(); refresh(); return; }
  if(ds.amin){ p.querySelector('#aM').value=ds.amin; p.querySelector('#aM').dispatchEvent(new Event('input',{bubbles:true})); return; }
  if(ds.asave){
   const t=p.querySelector('#aT').value, w=p._actW; let a;
   if(t==='_steps'){ const s=num(p.querySelector('#aS').value); if(!s) return toast('Wie viele Schritte?'); a={name:'Schritte',steps:s,kcal:r0(s*w*0.0005)}; }
   else if(t==='_own'){ const c=num(p.querySelector('#aC').value); if(!c) return toast('Wie viele kcal?'); a={name:p.querySelector('#aN').value.trim()||'Aktivität',min:num(p.querySelector('#aM').value)||0,kcal:r0(c)}; }
   else { const x=ACTS.find(y=>y[0]===t), m=num(p.querySelector('#aM').value); if(!m) return toast('Wie lange?'); a={type:t,name:x[1],min:m,kcal:r0((x[2]-1)*w*m/60)}; D.lastAct=t; }
   a.id=uid(); day(k,true).act.push(a); save(); closeModal(); refresh(); return;
  }
  if(ds.bsave){
   const nd=p.querySelector('#bD').value||k, o={date:nd}; p.querySelectorAll('[data-bf]').forEach(i=>{ const v=num(i.value); if(v!=null) o[i.dataset.bf]=v; });
   if(Object.keys(o).length<2) return toast('Trag mindestens einen Wert ein');
   const bk=p._bk; let b=P().body; if(bk&&bk!==nd) b=P().body=b.filter(x=>x.date!==bk);
   const i=b.findIndex(x=>x.date===nd); if(i>=0) b[i]=o; else b.push(o);
   save(); closeModal(); refresh(); toast('Messung gespeichert'); return;
  }
  if(ds.bdel){ const b=P().body; P().body=b.filter(x=>x.date!==ds.bdel); save(); closeModal(); refresh(); return; }
  if(ds.eanGo!=null) return lookupEAN(p.querySelector('#tbEan').value);
 };
}

/* ---------- Klicks in den Ansichten ---------- */
let curTab='heute', curEl=null;
function refresh(){ if(curEl&&curEl.isConnected) render(curTab,curEl); }
function onClick(e){
 const b=e.target.closest('button'); if(!b) return; const ds=b.dataset; const k=cur();
 if(ds.nav!=null){ D.cur=ds.nav==='0'?today():addDays(k,+ds.nav); }
 else if(ds.who){ D.who=ds.who; }
 else if(ds.add) return openAdd(ds.add);
 else if(ds.scan) return openScan(ds.scan);
 else if(ds.act) return openAct();
 else if(ds.body) return openBody(ds.body);
 else if(ds.edit){ const it=day(k).items.find(x=>x.id===ds.edit); if(!it) return; addCtx={meal:it.meal,k};
  if(it.kind==='quick') return toast('Schnelleinträge kannst du löschen und neu anlegen');
  const s=srcByKey(it.kind+':'+it.ref)||{kind:it.kind,ref:it.ref,name:it.name,...(it.kind==='recipe'?{n:{kcal:it.kcal/it.qty,protein:it.p/it.qty,carbs:it.c/it.qty,fat:it.f/it.qty}}:{unit:it.unit==='Portion'?'g':it.unit,kcal:it.kcal/(it.qty/100),p:it.p/(it.qty/100),c:it.c/(it.qty/100),f:it.f/(it.qty/100)})};
  return openAmount(s,it); }
 else if(ds.del){ const d=day(k,true), i=d.items.findIndex(x=>x.id===ds.del); if(i<0) return; const [it]=d.items.splice(i,1); save(); refresh(); toast(`${it.name} gelöscht`,'Rückgängig',()=>{ d.items.splice(i,0,it); save(); refresh(); }); return; }
 else if(ds.delact){ const d=day(k,true); d.act=d.act.filter(a=>a.id!==ds.delact); }
 else if(ds.water){ const d=day(k,true); d.water=Math.max(0,(d.water||0)+(+ds.water)); }
 else if(ds.glass!=null){ const d=day(k,true), n=+ds.glass+1; d.water=Math.round((d.water||0)/250)===n?(n-1)*250:n*250; }
 else if(ds.take||ds.takeall){
  const d=day(k,true); const list=planFor(k).filter(x=>!d.taken.includes(x.slot+':'+x.rid)&&(ds.takeall||x.slot+':'+x.rid===ds.take));
  for(const x of list){ addEntry(k,x.meal,recipeSrc(x.recipe),1,'Portion'); day(k,true).taken.push(x.slot+':'+x.rid); }
  toast(list.length>1?`${list.length} Gerichte übernommen`:`${list[0]?.recipe.name} übernommen`);
 }
 else if(ds.wk){ D.wk=addDays(monday(D.wk||k),+ds.wk); }
 else if(ds.goday){ D.cur=ds.goday; save(); if(RV.go) return RV.go('tagebuch-heute'); curTab='heute'; }
 else if(ds.range){ D.range=+ds.range; }
 else if(ds.bm){ D.bm=ds.bm; }
 else if(ds.goal){ const pl=P().plan; pl.mode=ds.goal; if(RATES[pl.mode]&&!RATES[pl.mode].includes(pl.rate)) pl.rate=RATES[pl.mode][1]||RATES[pl.mode][0]; }
 else if(ds.rate){ P().plan.rate=+ds.rate; }
 else if(ds.macro){ P().plan.macro=ds.macro; }
 else if(ds.tog){ const pl=P().plan; pl[ds.tog]=!pl[ds.tog]; }
 else if(ds.food!=null) return openFood(ds.food||null);
 else if(ds.export){ exportData(); return; }
 else return;
 save(); refresh();
}
function onChange(e){
 const t=e.target;
 if(t.dataset.plan){ const v=num(t.value); P().plan[t.dataset.plan]=v; save(); refresh(); }
 if(t.dataset.import){ const f=t.files[0]; if(!f) return; f.text().then(txt=>{ const o=JSON.parse(txt); if(!o||!o.people) throw 0; const old=JSON.stringify(D); D=Object.assign(load(),o); save(); refresh(); toast('Daten wiederhergestellt','Rückgängig',()=>{ D=JSON.parse(old); save(); refresh(); }); }).catch(()=>toast('Die Datei passt nicht')); }
}
function exportData(){
 const blob=new Blob([JSON.stringify(D)],{type:'application/json'}), a=document.createElement('a');
 a.href=URL.createObjectURL(blob); a.download=`tagebuch-${today()}.json`; document.body.appendChild(a); a.click(); setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); },500);
}

/* ---------- Registrierung ---------- */
function render(tabId,el){
 css(); curTab=tabId||'heute'; curEl=el; CHARTS.clear();
 el.onclick=onClick; el.onchange=onChange;
 if(curTab==='woche') vWoche(el); else if(curTab==='verlauf') vVerlauf(el); else if(curTab==='ziele') vZiele(el); else vHeute(el);
}
function home(el){
 css(); const k=today(), s=sums(k), b=budget(k), left=b-s.kcal;
 el.innerHTML=`<div class="tb"><div class="tb-home"><div class="tb-ring">${ring(s.kcal,b,64,8)}<div><b>${Math.min(999,r0(s.kcal/b*100))}%</b></div></div><div><b style="font-size:18px">${fmt(Math.abs(left))} kcal ${left>=0?'übrig':'drüber'}</b><br><span class="tb-small tb-mute">${fmt(s.kcal)} von ${fmt(b)} kcal heute${s.act?` · ${fmt(s.act)} kcal Sport`:''}</span></div></div></div>`;
}
RV.register('tagebuch',{
 tabs:[{id:'heute',label:'Heute',icon:ICON.heute},{id:'woche',label:'Woche',icon:ICON.woche},{id:'verlauf',label:'Verlauf',icon:ICON.verlauf},{id:'ziele',label:'Ziele',icon:ICON.ziele}],
 render(tabId,el){ render(tabId,el); },
 home,
 homeLine(){ const k=today(), s=sums(k), left=budget(k)-s.kcal; return s.n?`${fmt(Math.abs(left))} kcal ${left>=0?'übrig':'drüber'} heute`:'Kalorien, Sport und Gewicht'; }
});
window.addEventListener('pagehide',stopScan);
})();
