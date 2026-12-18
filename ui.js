/* Resteverwerter v2 – Oberfläche. Startseite mit drei Bereichen, je Bereich eine Tab-Leiste. */
const I={
 back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m15 5-7 7 7 7"/></svg>',
 go:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>',
 gear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/></svg>',
 share:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="13" height="16" rx="2"/><path d="M19 8v12M16 20h5"/><path d="M7 15h5"/></svg>',
 dice:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8" cy="8" r="1.3" fill="currentColor"/><circle cx="16" cy="16" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="16" cy="8" r="1.3" fill="currentColor"/><circle cx="8" cy="16" r="1.3" fill="currentColor"/></svg>',
 pot:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4Z"/><path d="M2 10h20M9 6c0-1.5 1-1.5 1-3M14 6c0-1.5 1-1.5 1-3"/></svg>',
 fridge:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2.5" width="14" height="19" rx="2.5"/><path d="M5 10h14M8.5 6v1.5M8.5 13v3"/></svg>',
 oven:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><rect x="7" y="10" width="10" height="6" rx="1.5"/><path d="M7 7h.01M11 7h.01"/></svg>',
 chef:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 14a4 4 0 0 1-.8-7.9A5 5 0 0 1 16 5a4 4 0 1 1 1 9v6H7Z"/><path d="M7 17h10"/></svg>',
 cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4M7.5 14h2M11 14h2M14.5 14h2M7.5 17.5h2"/></svg>',
 cart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2l2.4 11h11l2-8H6.2"/><circle cx="9" cy="19.5" r="1.5"/><circle cx="17" cy="19.5" r="1.5"/></svg>',
 people:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.8 3.4-5.5 6.5-5.5s5.7 1.7 6.5 5.5"/><circle cx="17" cy="9" r="2.6"/><path d="M17 14.5c2.4 0 4 1.4 4.6 4"/></svg>',
 book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3Z"/><path d="M5 17a3 3 0 0 1 3-3h11"/></svg>',
 play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7Z"/></svg>',
 timer:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/></svg>',
 list:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/></svg>',
 sun:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
 plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
 search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
 close:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>'
};
const AREAS={
 kochen:{name:'Kochen',tabs:[['geraete','1 Geräte',I.oven],['reste','2 Reste',I.fridge],['rezepte','3 Rezepte',I.pot],['einkauf','4 Einkauf',I.cart],['kochmodus','Kochmodus',I.chef]]},
 planen:{name:'Planen',tabs:[['woche','Woche',I.cal],['einkauf','Einkauf',I.cart],['personen','Personen',I.people]]},
 tagebuch:{name:'Tagebuch',tabs:[['heute','Heute',I.book]]}
};
const MODULES={};
let area='home', tab='', lastFocus=null;
const main=()=>$('#main');

/* ---------- Router ---------- */
function route(){
 const h=location.hash.slice(1)||'start';
 let [a,...rest]=h.split('-'); let t=rest.join('-');
 if(a==='import'){ askImport(h.slice(7)); history.replaceState(null,'','#start'); a='start'; }
 if(!AREAS[a] && a!=='mehr') a='start';
 if(AREAS[a]){ const tabs=AREAS[a].tabs.map(x=>x[0]); if(!tabs.includes(t)) t=(S.lastTab||{})[a]&&tabs.includes(S.lastTab[a])?S.lastTab[a]:tabs[0]; (S.lastTab||(S.lastTab={}))[a]=t; save(); }
 area=a==='start'?'home':a; tab=t;
 document.body.dataset.area=area==='mehr'?'home2':area;
 closeSheet(true);
 render(); $('#scroller')?.scrollTo(0,0); window.scrollTo(0,0);
}
function go(h){ if(location.hash==='#'+h) route(); else location.hash=h; }
function render(){
 if(!CAT.length) return;
 const A=AREAS[area];
 $('#tabbar').innerHTML=A?A.tabs.map(([id,n,ic])=>`<a href="#${area}-${id}"${id===tab?' aria-current="page"':''}>${ic}${esc(n)}${badgeFor(area,id)}</a>`).join(''):'';
 $('#title').textContent=A?A.name:(area==='mehr'?'Einstellungen':'');
 $('#acts').innerHTML='';
 document.querySelector('meta[name=theme-color]').content=getComputedStyle(document.documentElement).getPropertyValue('--hg').trim()||'#f2f2f7';
 if(area==='home') return renderHome();
 if(area==='mehr') return renderMehr();
 const fn={rezepte:renderRezepte,reste:renderReste,geraete:renderGeraete,kochmodus:renderKochTab,woche:renderWoche,einkauf:renderEinkauf,personen:renderPersonen}[tab];
 if(area==='tagebuch'){ const m=MODULES.tagebuch; if(m){ main().innerHTML='<div class="wrap" id="tb"></div>'; try{ m.render(tab,$('#tb')); }catch(e){ console.error(e); $('#tb').innerHTML='<div class="empty"><h3>Tagebuch hat einen Fehler</h3><p class="mute">Lade die Seite neu.</p></div>'; } } else main().innerHTML='<div class="wrap lead"><h2>Tagebuch</h2><p class="mute">Kalorien, Gewicht, Aktivitäten und Barcodescanner kommen hier rein.</p></div>'; return; }
 fn&&fn();
}
function badgeFor(a,t){
 if(a==='kochen'&&t==='reste') return `<span class="badge">${S.have.length||''}</span>`;
 if((a==='planen'||a==='kochen')&&t==='einkauf') return `<span class="badge">${S.list.filter(x=>!x.done).length||''}</span>`;
 return '';
}
function acts(html){ $('#acts').innerHTML=html; }
window.addEventListener('hashchange',route);

/* ---------- Toast & Dialog ---------- */
let tt=null;
function toast(msg,act,fn){
 const t=$('#toast'); t.innerHTML=`<span>${esc(msg)}</span>${act?`<button>${esc(act)}</button>`:''}`; t.hidden=false;
 if(act) t.querySelector('button').onclick=()=>{ fn(); t.hidden=true; };
 clearTimeout(tt); tt=setTimeout(()=>t.hidden=true,4500);
}
function dialog(html,onClick){
 const d=$('#dlg'); d.innerHTML=`<div role="dialog" aria-modal="true">${html}</div>`; d.hidden=false;
 d.onclick=e=>{ if(e.target===d||e.target.closest('[data-close]')) return closeDlg(); onClick&&onClick(e); };
 d.querySelector('button,input,textarea')?.focus();
}
function closeDlg(){ $('#dlg').hidden=true; $('#dlg').innerHTML=''; }
document.addEventListener('keydown',e=>{ if(e.key!=='Escape') return; if(!$('#dlg').hidden) return closeDlg(); if(!$('#cook').hidden) return closeCook(); if(!$('#sheet').hidden) return closeSheet(); });

/* ---------- Start ---------- */
function greet(){ const h=new Date().getHours(); return h<11?'Guten Morgen':h<17?'Hallo':'Guten Abend'; }
function renderHome(){
 const me=S.profiles.find(p=>p.id===S.me);
 const nowOk=quickCount();
 const pm=plannedMeals(today());
 const slotNow=new Date().getHours()<11?'fruehstueck':new Date().getHours()<15?'mittag':'abend';
 const next=pm.find(x=>x.slot===slotNow)||pm.find(x=>SLOTS.findIndex(s=>s[0]===x.slot)>=SLOTS.findIndex(s=>s[0]===slotNow))||pm[0];
 const tbLine=MODULES.tagebuch?.homeLine?.()||'Kalorien, Gewicht und Bewegung im Blick';
 const cook=S.cook&&RBY[S.cook.rid];
 const open=S.list.filter(x=>!x.done).length;
 main().innerHTML=`<div class="wrap">
  <div class="hello"><div class="row"><div><h1>${greet()}${me&&me.name!=='Ich'?', '+esc(me.name):''}</h1><p>${WDL[new Date().getDay()]}, ${new Date().getDate()}. ${new Date().toLocaleString('de-DE',{month:'long'})}</p></div><a class="ib" href="#mehr" aria-label="Einstellungen">${I.gear}</a></div></div>
  <div class="tiles">
   <a class="tile k" href="#kochen-geraete"><svg class="deco" viewBox="0 0 150 150" aria-hidden="true"><circle cx="80" cy="70" r="52" fill="rgba(255,255,255,.18)"/><circle cx="80" cy="70" r="36" fill="rgba(255,255,255,.22)"/><circle cx="86" cy="64" r="13" fill="#ffd257"/><rect x="118" y="62" width="40" height="12" rx="6" fill="rgba(255,255,255,.18)"/></svg><div><h2>Kochen</h2><p class="sub">${S.have.length?`${S.have.length} Reste · ${nowOk} Rezepte gehen sofort`:'Sag, was da ist, wir finden das Rezept'}</p></div><span class="go">${I.go}</span></a>
   <a class="tile p" href="#planen"><svg class="deco" viewBox="0 0 150 150" aria-hidden="true">${[0,1,2,3].map(r=>[0,1,2,3].map(c=>`<rect x="${30+c*26}" y="${22+r*26}" width="20" height="20" rx="6" fill="rgba(255,255,255,${(r*4+c)%5===2?.55:.18})"/>`).join('')).join('')}</svg><div><h2>Planen</h2><p class="sub">${next?`${SLOTS.find(s=>s[0]===next.slot)[1]} heute: ${esc(next.recipe.name)}`:'Woche auf Knopfdruck, Mealprep, Einkauf'}</p></div><span class="go">${I.go}</span></a>
   <a class="tile t" href="#tagebuch"><svg class="deco" viewBox="0 0 150 150" aria-hidden="true"><circle cx="82" cy="70" r="44" fill="none" stroke="rgba(16,20,10,.13)" stroke-width="16"/><path d="M82 26a44 44 0 0 1 38 66" fill="none" stroke="rgba(16,20,10,.45)" stroke-width="16" stroke-linecap="round"/></svg><div><h2>Tagebuch</h2><p class="sub">${esc(tbLine)}</p></div><span class="go">${I.go}</span></a>
  </div>
  ${MODULES.tagebuch?.home?'<a class="tbhome" href="#tagebuch-heute" aria-label="Tagebuch heute"></a>':''}
  <div class="quick">
   ${cook?`<button class="qa" data-q="cook"><i style="background:var(--k)">${I.chef}</i><span>Weiter kochen<small>${esc(cook.name)}, Schritt ${S.cook.step+1}</small></span></button>`:''}
   <button class="qa" data-q="dice"><i style="background:var(--k)">${I.dice}</i><span>Neu würfeln<small>6 Ideen aus deinen Resten</small></span></button>
   ${next?`<button class="qa" data-q="today"><i style="background:var(--p)">${I.cal}</i><span>Heute geplant<small>${esc(next.recipe.name)}</small></span></button>`:`<button class="qa" data-q="plan"><i style="background:var(--p)">${I.cal}</i><span>Woche planen<small>Ein Tipp, alle Mahlzeiten</small></span></button>`}
   <a class="qa" href="#planen-einkauf"><i style="background:var(--p)">${I.cart}</i><span>Einkaufsliste<small>${open?`${open} offen`:'Alles erledigt'}</small></span></a>
  </div>
 </div>`;
 const th=main().querySelector('.tbhome'); if(th){ try{ MODULES.tagebuch.home(th); }catch(e){ th.remove(); } }
 main().onclick=e=>{
  const b=e.target.closest('[data-q]'); if(!b) return;
  const q=b.dataset.q;
  if(q==='cook') openCook();
  if(q==='dice'){ S.rmode='dich'; roll(); go('kochen-rezepte'); }
  if(q==='plan') go('planen-woche');
  if(q==='today'&&next){ EOV=null; openRecipe(next.recipe.id,{serv:next.servings}); }
 };
}
function quickCount(){ const old=S.f; S.f={...old,miss:0,mode:'reste',effort:[],time:0,meal:'',q:'',av:''}; const n=ranked().length; S.f=old; return n; }

/* ---------- Kochen: Geräte ---------- */
function renderGeraete(){
 main().innerHTML=`<div class="wrap"><div class="lead"><p class="step">Schritt 1 von 3</p><h2>Womit kochst du?</h2><p class="mute">Mehrere gehen. Nichts gewählt heißt: alles.</p></div><div class="devs">${DEVICES.map(d=>{
  const on=!!S.dev[d.id], subs=S.dev[d.id]||[];
  return `<div class="dev${on?' on':''}"><button class="main" data-dev="${d.id}" aria-pressed="${on}"><svg class="ill" viewBox="0 0 80 64" aria-hidden="true">${ILL[d.id]}</svg><span><h3>${d.name}</h3><span class="small mute">${d.hint}</span></span><span class="chk">${ICO.check}</span></button>
   <div class="subs">${d.subs.map(([s,n])=>`<button class="chip" data-dev="${d.id}" data-sub="${s}" aria-pressed="${subs.includes(s)}">${n}</button>`).join('')}<span class="small mute" style="align-self:center">${subs.length?'':'Alle Varianten'}</span></div></div>`;}).join('')}</div>
  <div class="dice"><a class="btn primary big" href="#kochen-reste">Weiter: Reste</a></div></div>`;
 main().onclick=e=>{
  const b=e.target.closest('[data-dev]'); if(!b) return;
  const d=b.dataset.dev, s=b.dataset.sub;
  if(!s){ if(S.dev[d]) delete S.dev[d]; else S.dev[d]=[]; }
  else { const a=S.dev[d]||(S.dev[d]=[]); const i=a.indexOf(s); i<0?a.push(s):a.splice(i,1); }
  S.dice=null; save(); renderGeraete();
 };
}

/* ---------- Kochen: Reste ---------- */
let basicMode=false, ingQ='';
function renderReste(){
 const H=new Set(S.have), B=basicSet();
 const q=norm(ingQ.trim()), all=Object.values(ING);
 let groups;
 if(q){ const items=all.filter(i=>norm(i.name).includes(q)||i.aliases.some(a=>norm(a).includes(q))); groups=[{name:items.length?`Treffer für „${esc(ingQ.trim())}“`:'Nichts gefunden. Probier ein anderes Wort.',items}]; }
 else groups=CAT.filter(c=>c.loc===S.loc).map(c=>({name:esc(c.name),items:all.filter(i=>i.cat===c.id)})).filter(g=>g.items.length);
 const keepFocus=document.activeElement?.id==='q';
 main().innerHTML=`<div class="tray"><div class="wrap">
   <div class="row" style="justify-content:space-between;margin-bottom:8px;flex-wrap:nowrap"><b><span class="step">Schritt 2 von 3</span>${S.have.length} Reste${S.sample?' <span class="small mute">(Beispiel)</span>':''}</b><span class="row"><button class="btn ghost sm" data-a="clear"${S.have.length?'':' disabled'}>Alle weg</button><a class="btn primary sm" href="#kochen-rezepte">Rezepte ›</a></span></div>
   <div class="scrollx">${S.have.length?S.have.map(id=>`<button class="chip" data-rm="${esc(id)}" aria-label="${esc(ingName(id))} entfernen">${esc(ingName(id))}${ICO.x}</button>`).join(''):'<span class="small mute">Tipp unten an, was weg muss.</span>'}</div>
   ${q?'':`<div class="seg locs" role="tablist">${LOCS.map(([id,n])=>{ const c=S.have.filter(h=>catById[ING[h]?.cat]?.loc===id).length; return `<button data-loc="${id}" aria-pressed="${S.loc===id}">${n}${c?` · ${c}`:''}</button>`; }).join('')}</div>`}
  </div></div>
  <div class="wrap">
   <label class="search" style="margin-top:14px">${I.search}<input class="in" id="q" type="search" placeholder="Zutat suchen, z. B. Zucchini" autocomplete="off" value="${esc(ingQ)}"></label>
   ${q||S.loc==='vorrat'||S.loc==='gewuerze'?`<div class="row" style="margin-top:12px"><button class="chip" data-a="basic" aria-pressed="${basicMode}">Basisvorrat bearbeiten</button><span class="small mute">${basicMode?'Tipp an, was immer im Haus ist.':`${S.basics.length} Sachen gelten als immer da.`}</span></div>`:''}
   ${groups.map(g=>`<div class="cat"><h4>${g.name}</h4><div class="chips">${g.items.map(i=>{ const isB=B.has(i.id); return basicMode?`<button class="chip${isB?' basic':''}" data-basic="${esc(i.id)}" aria-pressed="${isB}">${esc(i.name)}</button>`:`<button class="chip${isB?' basic':''}" data-ing="${esc(i.id)}" aria-pressed="${H.has(i.id)}">${esc(i.name)}</button>`; }).join('')}</div></div>`).join('')}
   ${basicMode?'':'<div class="dice"><a class="btn primary big" href="#kochen-rezepte">Weiter: Rezepte</a></div>'}
  </div>`;
 if(keepFocus){ const el=$('#q'); el.focus(); el.setSelectionRange(el.value.length,el.value.length); }
 $('#q').oninput=e=>{ ingQ=e.target.value; renderReste(); };
 main().onclick=e=>{
  const b=e.target.closest('button'); if(!b) return;
  if(b.dataset.ing||b.dataset.rm){ const id=b.dataset.ing||b.dataset.rm; S.sample=false; const i=S.have.indexOf(id); i<0?S.have.push(id):S.have.splice(i,1); S.dice=null; save(); renderReste(); render.badges?.(); return; }
  if(b.dataset.basic){ const id=b.dataset.basic, i=S.basics.indexOf(id); i<0?S.basics.push(id):S.basics.splice(i,1); save(); renderReste(); return; }
  if(b.dataset.loc){ S.loc=b.dataset.loc; save(); renderReste(); return; }
  if(b.dataset.a==='basic'){ basicMode=!basicMode; renderReste(); return; }
  if(b.dataset.a==='clear'){ const old=S.have.slice(); S.have=[]; S.sample=false; S.dice=null; save(); render(); toast(`${old.length} Reste entfernt`,'Rückgängig',()=>{ S.have=old; save(); render(); }); }
 };
}

/* ---------- Kochen: Rezepte ---------- */
const FILTERS=[
 ['Aufwand','effort',[[1,EFFORT[1]],[2,EFFORT[2]],[3,EFFORT[3]],[4,EFFORT[4]]],true],
 ['Zeit','time',[[0,'Egal'],[15,'bis 15 Min'],[30,'bis 30 Min'],[45,'bis 45 Min'],[60,'bis 1 Std']]],
 ['Fehlt max.','miss',[[0,'Nichts'],[1,'1 Zutat'],[2,'2 Zutaten'],[3,'3 Zutaten'],[9,'Egal']]],
 ['Mahlzeit','meal',[['','Egal'],['fruehstueck','Frühstück'],['mittag','Mittag'],['abend','Abend'],['snack','Snack'],['dessert','Süßes']]],
 ['Ernährung','diet',[['','Alles'],['veggie','Vegetarisch'],['vegan','Vegan']]],
 ['Einkaufen','av',[['','Egal'],['supermarkt','Normaler Supermarkt'],['gut_sortiert','Auch gut sortiert']]],
 ['Sortierung','sort',[['reste','Meiste Reste'],['einkauf','Wenig einkaufen'],['schnell','Am schnellsten']]]
];
let limit=36;
const wide=()=>matchMedia('(min-width:1000px)').matches;
function roll(){
 const res=ranked(); const pool=res.filter(x=>x.j.cls<2).slice(0,60);
 const pick=[]; const w=pool.map((x,i)=>1/(1+i*0.08));
 while(pick.length<6&&pool.length){ let t=w.reduce((a,b)=>a+b,0)*Math.random(), i=0; while(t>w[i]&&i<w.length-1){ t-=w[i]; i++; } pick.push(pool[i].r.id); pool.splice(i,1); w.splice(i,1); }
 S.dice=pick; save(); return pick;
}
function renderRezepte(){
 const f=S.f, mode=S.rmode||'dich', E=eaters();
 const devTxt=Object.keys(S.dev).length?Object.keys(S.dev).map(d=>DEV[d]?.name).join(', '):'Alle Geräte';
 let res, body='';
 if(mode==='stern'){ res=ranked({star:true}); }
 else if(mode==='dich'){ if(!S.dice||!S.dice.every(id=>RBY[id])) roll(); const all=ranked(); const by=Object.fromEntries(all.map(x=>[x.r.id,x])); res=S.dice.map(id=>by[id]).filter(Boolean); if(res.length<S.dice.length){ roll(); const by2=by; res=S.dice.map(id=>by2[id]).filter(Boolean); } }
 else res=ranked();
 if(!S.selR||!RBY[S.selR]) S.selR=res[0]?.r.id||null;
 const fl=FILTERS.filter(x=>!(mode!=='alle'&&['miss','sort'].includes(x[1]))).filter((x,i)=>S.more||i<2);
 const filt=`<div class="filters">${fl.map(([lab,key,opts,multi])=>`<div class="frow"><b>${lab}</b>${opts.map(([v,n])=>`<button class="chip" data-f="${key}" data-v="${v}" aria-pressed="${multi?f[key].includes(v):f[key]===v}">${n}</button>`).join('')}</div>`).join('')}<button class="btn ghost sm" data-a="more" style="justify-self:start">${S.more?'Weniger Filter':'Mehr Filter'}</button></div>`;
 const CLS=['Passt für alle','Passt fast','Kann man drüber diskutieren'];
 if(!res.length) body=`<div class="empty"><h3>Hier ist gerade nichts dabei</h3><p class="mute">${mode==='stern'?'Sterneküche-Rezepte kommen mit dem nächsten Daten-Update.':'Lockere die Filter, nimm ein Gerät dazu oder tipp ein paar Reste an.'}</p>${mode==='stern'?'':'<div class="dice"><button class="btn" data-a="reset">Filter zurücksetzen</button></div>'}</div>`;
 else if(mode==='alle'&&E.length&&(E.length>1||res.some(x=>x.j.cls))){ const shown=res.slice(0,limit); body=`<div class="cards">${[0,1,2].map(c=>{ const g=shown.filter(x=>x.j.cls===c); return g.length?`<h3 class="lh">${CLS[c]} <span class="cnt">${res.filter(x=>x.j.cls===c).length}</span></h3>`+g.map(card).join(''):''; }).join('')}</div>${res.length>limit?`<div class="dice"><button class="btn ghost" data-a="page">Mehr zeigen (${res.length-limit} übrig)</button></div>`:''}`; }
 else { const shown=mode==='alle'?res.slice(0,limit):res; body=`<div class="cards">${shown.map(card).join('')}</div>${mode==='alle'&&res.length>limit?`<div class="dice"><button class="btn ghost" data-a="page">Mehr zeigen (${res.length-limit} übrig)</button></div>`:''}`; }
 const dice=mode==='dich'?`<div class="dice"><button class="btn primary big" data-a="roll">${I.dice}Neu würfeln</button></div>`:'';
 const left=`<div class="ctx"><a href="#kochen-geraete">${I.oven.replace('<svg','<svg width="18" height="18"')}${esc(devTxt)}</a><a href="#kochen-reste"><b>${S.have.length}</b> Reste</a>${S.profiles.length>1?S.profiles.map(p=>`<a href="#" data-eat="${p.id}" style="${S.eaters.includes(p.id)?'':'opacity:.45'}"><i style="width:10px;height:10px;border-radius:50%;background:${pcol(p)}"></i>${esc(p.name)}</a>`).join(''):''}</div>
  <div class="seg" style="margin-top:12px">${[['dich','Für dich'],['alle','Alle'],['stern','Sterneküche']].map(([v,n])=>`<button data-m="${v}" aria-pressed="${mode===v}">${n}</button>`).join('')}</div>
  ${mode==='alle'?`<label class="search" style="margin-top:12px">${I.search}<input class="in" id="rq" type="search" placeholder="Rezept suchen, z. B. Curry" autocomplete="off" value="${esc(f.q||'')}"></label>`:''}
  ${mode==='stern'?'<p class="small mute" style="margin-top:10px">Große Küche zum Nachkochen. Dauert, lohnt sich.</p>':filt}
  ${mode==='dich'?dice:''}${body}${mode==='dich'&&res.length>2?dice:''}`;
 const keep=document.activeElement?.id==='rq';
 main().innerHTML=`<div class="wrap" style="padding-top:10px">${wide()?`<div class="split"><div>${left}</div><div class="detailpane" id="pane"></div></div>`:left}</div>`;
 if(keep){ const el=$('#rq'); el.focus(); el.setSelectionRange(el.value.length,el.value.length); }
 if($('#rq')) $('#rq').oninput=e=>{ S.f.q=e.target.value; limit=36; save(); renderRezepte(); };
 if(wide()&&S.selR) drawDetail($('#pane'),RBY[S.selR],{pane:true});
 main().onclick=e=>{
  const b=e.target.closest('button,a[data-eat]'); if(!b) return;
  if(b.dataset.eat){ e.preventDefault(); const i=S.eaters.indexOf(b.dataset.eat); i<0?S.eaters.push(b.dataset.eat):S.eaters.splice(i,1); save(); return renderRezepte(); }
  if(b.dataset.r){ if(wide()){ S.selR=b.dataset.r; save(); renderRezepte(); } else openRecipe(b.dataset.r); return; }
  if(b.dataset.m){ S.rmode=b.dataset.m; limit=36; save(); return renderRezepte(); }
  if(b.dataset.f){ const k=b.dataset.f; let v=b.dataset.v; if(!['diet','sort','meal','av'].includes(k)) v=Number(v); if(k==='effort'){ const i=S.f.effort.indexOf(v); i<0?S.f.effort.push(v):S.f.effort.splice(i,1); } else S.f[k]=v; limit=36; if(S.rmode!=='alle') roll(); save(); return renderRezepte(); }
  const a=b.dataset.a;
  if(a==='more'){ S.more=!S.more; save(); renderRezepte(); }
  if(a==='roll'){ roll(); S.selR=S.dice[0]; renderRezepte(); }
  if(a==='page'){ limit+=36; renderRezepte(); }
  if(a==='reset'){ Object.assign(S.f,{effort:[],time:0,miss:9,diet:'',meal:'',q:'',av:''}); roll(); save(); renderRezepte(); }
 };
}
function card(x){
 const {r,a,t,ms,j}=x;
 const used=a.used.slice(0,3).map(ingName).join(', ')+(a.used.length>3?` +${a.used.length-3}`:'');
 const dev=[...new Set(ms.map(m=>DEV[m.device]?.name))].join(' · ');
 return `<button class="rc" data-r="${esc(r.id)}"${wide()&&S.selR===r.id?' aria-current="true"':''}>
  <span class="top"><span class="t">${t}<small>Min</small></span><span><h3>${esc(r.name)}</h3>${r.inspiredBy?`<span class="tiny mute">nach ${esc(r.inspiredBy)}</span>`:''}</span></span>
  <span class="d">${esc(r.desc)}</span>
  <span class="meter" aria-label="${a.ok} von ${a.need} Zutaten da">${Array.from({length:a.need},(_,i)=>`<i class="${i<a.ok?'h':'m'}"></i>`).join('')}</span>
  ${a.used.length?`<span class="uses">Nutzt <b>${esc(used)}</b></span>`:''}
  ${j.why.length?`<span class="why c${j.cls}">${esc(j.why.slice(0,2).join(' · '))}</span>`:''}
  <span class="tags"><span class="tag">${EFFORT[r.effort]||''}</span>${a.miss.length?`<span class="tag miss">${a.miss.length} fehlt</span>`:'<span class="tag ok">Alles da</span>'}<span class="tag">${esc(dev)}</span>${r.nutrition?.kcal?`<span class="tag">${Math.round(r.nutrition.kcal)} kcal</span>`:''}${AV[r.availability]?`<span class="tag">${AV[r.availability]}</span>`:''}</span>
 </button>`;
}

/* ---------- Rezeptdetail ---------- */
let curR=null, curMK=null, curOpt={};
const mkey=m=>m.device+'|'+(m.sub||[]).join(',');
function openRecipe(id,opt={}){
 const r=typeof id==='string'?RBY[id]:id; if(!r) return;
 curR=r; curOpt=opt; curMK=null; lastFocus=document.activeElement;
 if(opt.eat) EOV=opt.eat; SOV=opt.serv||null;
 S.recent=[r.id,...(S.recent||[]).filter(x=>x!==r.id)].slice(0,12); save();
 const el=$('#sheet'); el.hidden=false; document.body.style.overflow='hidden';
 drawDetail(el,r,{}); el.scrollTop=0; el.querySelector('.x')?.focus();
}
function closeSheet(silent){ const el=$('#sheet'); if(el.hidden) return; el.hidden=true; el.innerHTML=''; document.body.style.overflow=''; EOV=null; SOV=null; curOpt={}; if(!silent) lastFocus?.focus?.(); }
function drawDetail(el,r,o){
 if(!r){ el.innerHTML='<div class="empty"><h3>Such dir links ein Rezept aus</h3></div>'; return; }
 const a=analyse(r), J=judge(r);
 const pref=methodsFor(r), other=r.methods.filter(m=>!pref.includes(m)), all=[...pref,...other];
 const k=o.pane?(S.paneMK&&S.paneMK[r.id]):curMK;
 const m=all.find(x=>mkey(x)===k)||all[0];
 const n=defServ(r), fac=n/(r.servings||n);
 const H=haveSet(), B=basicSet();
 const rows=r.ingredients.map((it,ix)=>{
  const ids=slotAllowed(it), mine=ids.filter(i=>H.has(i));
  if(slotIds(it).length&&!ids.length) return `<li><span class="dot o"></span><span style="text-decoration:line-through;color:var(--mute)">${esc(slotLabel(it))}<small style="text-decoration:none">lässt du weg (Profil)</small></span><span></span></li>`;
  const it2=(it.alt&&ids.length<it.alt.length)?{...it,alt:ids}:it;
  const st=mine.length?'h':ids.some(i=>B.has(i))?'b':it.opt?'o':'m';
  let sub='';
  if(it.group&&mine.length) sub=`Du hast: ${mine.map(ingName).join(', ')}`;
  else if(it.alt&&mine.length) sub=`Du nimmst: ${ingName(mine[0])}`;
  else if(it.alt&&J.pick[ix]&&J.pick[ix]!==it.alt[0]) sub=`Am besten: ${ingName(J.pick[ix])}`;
  const notes=[sub,it.note,it.opt?'optional':'',st==='b'?'Basisvorrat':'',...(J.notes[ix]||[])].filter(Boolean).join(' · ');
  return `<li><span class="dot ${st}"></span><span>${esc(slotLabel(it2))}${notes?`<small>${esc(notes)}</small>`:''}</span><span class="q">${esc(fmtQty(it.qty!=null?it.qty*fac:null,it.unit))}</span></li>`;
 }).join('');
 const steps=[...(r.prep||[]),...(m.steps||[]),...(r.finish||[])];
 const nu=r.nutrition;
 el.innerHTML=`<div class="dh"><div class="${o.pane?'':'wrap'}">
   ${o.pane?'':`<button class="x" data-d="close">${I.back}Zurück</button>`}
   <h2 id="dTitle">${esc(r.name)}</h2>${r.inspiredBy?`<p class="small">Inspiriert von ${esc(r.inspiredBy)}</p>`:''}<p>${esc(r.desc)}</p>
   <div class="tags"><span class="tag">${EFFORT[r.effort]||''}</span><span class="tag">${m.time||'?'} Min</span>${r.diet?`<span class="tag">${DIET[r.diet]||esc(r.diet)}</span>`:''}${r.cuisine?`<span class="tag">${esc(r.cuisine)}</span>`:''}${AV[r.availability]?`<span class="tag">${AV[r.availability]}</span>`:''}</div>
  </div></div>
  <div class="db"><div class="${o.pane?'':'wrap'}">
   <div class="dact" style="margin-top:0"><button class="btn primary big" data-d="cook">${I.play}Kochmodus</button><button class="btn ghost" data-d="plan">${I.cal}Einplanen</button><button class="btn ghost" data-d="share">${I.share}Aufs iPad</button></div>
   ${eaters().length?`<div class="fit c${J.cls}" style="margin-top:14px"><b>${['Passt für alle','Passt fast','Kann man drüber diskutieren'][J.cls]}</b><span>${esc(J.why.length?J.why.join(' · '):names(eaters()))}</span></div>`:''}
   <div class="dtabs">${all.map(x=>`<button class="chip" data-mk="${esc(mkey(x))}" aria-pressed="${x===m}"${other.includes(x)?' style="opacity:.6"':''}>${esc(DEV[x.device]?.name||x.device)}${x.sub?.length?' · '+esc(x.sub.map(s=>subName(x.device,s)).join(' / ')):''}</button>`).join('')}</div>
   <div class="setting"><span>${esc(m.setting||'')}</span>${m.also?.length?`<span class="small mute">zusätzlich: ${esc(m.also.map(d=>DEV[d]?.name||d).join(', '))}</span>`:''}<span class="serv"><button data-d="minus" aria-label="Weniger Portionen">−</button><span>${n} ${n===1?'Portion':'Portionen'}</span><button data-d="plus" aria-label="Mehr Portionen">+</button></span></div>
   <h3>Zutaten</h3><ul class="ings">${rows}</ul>
   <div class="dact">${a.miss.length?`<button class="btn" data-d="list">${I.cart}${a.miss.length} fehlende auf die Liste</button>`:'<span class="tag ok" style="font-size:14px;padding:9px 13px">Alles da, los geht\'s</span>'}</div>
   ${nu?.kcal?`<h3>Pro Portion</h3><div class="stats"><div class="stat hi"><b>${Math.round(nu.kcal)}</b><span>kcal</span></div>${[['protein','Eiweiß'],['carbs','Kohlenhydrate'],['fat','Fett']].filter(([q])=>nu[q]!=null).map(([q,l])=>`<div class="stat"><b>${Math.round(nu[q])} g</b><span>${l}</span></div>`).join('')}</div>`:''}
   <h3>So geht's</h3><ol class="steps">${steps.map(s=>`<li><span>${esc(s)}</span></li>`).join('')}</ol>
   ${r.tip?`<div class="tip"><b>Tipp</b>${esc(r.tip)}</div>`:''}
  </div></div>`;
 el.onclick=e=>{
  const b=e.target.closest('button'); if(!b) return;
  const d=b.dataset.d;
  if(b.dataset.mk){ if(o.pane){ (S.paneMK||(S.paneMK={}))[r.id]=b.dataset.mk; } else curMK=b.dataset.mk; return drawDetail(el,r,o); }
  if(d==='close') return closeSheet();
  if(d==='minus'||d==='plus'){ const v=defServ(r)+(d==='plus'?1:-1); if(v<1||v>24) return; if(SOV) SOV=v; else S.serv[r.id]=v; save(); return drawDetail(el,r,o); }
  if(d==='list'){ const before=JSON.stringify(S.list), its=missingItems(r,defServ(r)); its.forEach(addItem); save(); drawDetail(el,r,o); toast(`${its.length} auf der Einkaufsliste`,'Rückgängig',()=>{ S.list=JSON.parse(before); save(); render(); }); }
  if(d==='cook'){ const start=()=>{ S.cook={rid:r.id,mk:mkey(m),step:0,serv:defServ(r),eat:EOV}; save(); openCook(); }; const its=missingItems(r,defServ(r)); its.length?shopStep(r,its,start):start(); }
  if(d==='plan') planDialog(r);
  if(d==='share') shareDialog('recipe',{rid:r.id,serv:defServ(r),dev:mkey(m)});
 };
}
function planDialog(r){
 const days=Array.from({length:10},(_,i)=>addDays(today(),i));
 let sel={d:today(),s:new Date().getHours()<15?'mittag':'abend'};
 const draw=()=>dialog(`<h3>„${esc(r.name)}“ einplanen</h3>
  <div class="scrollx">${days.map(d=>`<button class="chip" data-pd="${d}" aria-pressed="${sel.d===d}">${WD[dparse(d).getDay()]} ${fmtD(d)}</button>`).join('')}</div>
  <div class="seg">${SLOTS.map(([s,n])=>`<button data-ps="${s}" aria-pressed="${sel.s===s}">${n}</button>`).join('')}</div>
  <div class="row"><button class="btn primary" data-ok="1">Einplanen</button><button class="btn ghost" data-close>Abbrechen</button></div>`,e=>{
   const b=e.target.closest('button'); if(!b) return;
   if(b.dataset.pd){ sel.d=b.dataset.pd; draw(); }
   if(b.dataset.ps){ sel.s=b.dataset.ps; draw(); }
   if(b.dataset.ok){ const wk=monday(sel.d), w=weekPlan(wk,true), v=activeVar(w), day=v.days.find(x=>x.date===sel.d); day.meals[sel.s]={rid:r.id,lock:true}; save(); closeDlg(); toast(`Eingeplant: ${WD[dparse(sel.d).getDay()]} ${SLOTS.find(x=>x[0]===sel.s)[1]}`); }
  });
 draw();
}

/* ---------- Übertragen (iPhone → iPad) ---------- */
let qrLib=null;
function loadQR(){ return qrLib||(qrLib=new Promise((ok,no)=>{ const s=document.createElement('script'); s.src='https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js'; s.onload=()=>ok(window.qrcode); s.onerror=no; document.head.appendChild(s); })); }
function shareDialog(kind,extra){
 const code=exportCode(kind,extra);
 const standalone=location.protocol==='https:'&&window.top===window&&!/claude/.test(location.host);
 const link=standalone?location.origin+location.pathname+'#import-'+code.slice(4):'';
 dialog(`<h3>${kind==='recipe'?'Rezept aufs iPad':kind==='week'?'Woche teilen':'Alles übertragen'}</h3>
  <p class="mute small">${standalone?'Scann den Code mit der Kamera des anderen Geräts, oder kopier den Text und füg ihn dort unter Einstellungen ein.':'Kopier den Code und füg ihn auf dem anderen Gerät unter Einstellungen → Code einfügen ein (z. B. per AirDrop, Notizen oder Nachricht). Alles bleibt bei euch, keine Cloud.'}</p>
  ${standalone?'<div class="qr" id="qrbox"><span class="small mute">QR-Code lädt…</span></div>':''}
  <label class="field">Code<textarea readonly id="codeTxt">${esc(link||code)}</textarea></label>
  <div class="row"><button class="btn primary" data-copy="1">Kopieren</button><button class="btn ghost" data-close>Fertig</button></div>`,async e=>{
   if(e.target.closest('[data-copy]')){ try{ await navigator.clipboard.writeText(link||code); toast('Kopiert'); }catch(_){ $('#codeTxt').select(); toast('Markiert, jetzt kopieren'); } }
  });
 if(standalone) loadQR().then(qr=>{ const q=qr(0,'L'); q.addData(link); q.make(); $('#qrbox').innerHTML=q.createImgTag(6,8); }).catch(()=>{ $('#qrbox').remove(); });
}
function askImport(code){
 setTimeout(()=>dialog(`<h3>Übernehmen?</h3><p class="mute">Auf diesem Gerät wurde ein geteilter Plan oder ein Rezept geöffnet.</p><div class="row"><button class="btn primary" data-ok="1">Übernehmen</button><button class="btn ghost" data-close>Nein</button></div>`,e=>{ if(e.target.closest('[data-ok]')) doImport(code); }),300);
}
function doImport(code){
 try{ const r=importCode(code); save(); closeDlg();
  if(r.kind==='recipe'){ toast('Rezept übernommen'); openCook(); }
  else if(r.kind==='week'){ toast('Woche übernommen'); go('planen-woche'); }
  else { toast('Alles übernommen'); go('start'); }
 }catch(e){ toast('Der Code passt nicht. Komplett kopiert?'); }
}

/* ---------- Kochmodus ---------- */
let wake=null, timers=[], tick=null, actx=null;
async function lockScreen(){
 try{ if('wakeLock' in navigator){ wake=await navigator.wakeLock.request('screen'); wake.addEventListener('release',()=>{ wake=null; updWake(); }); } }catch(e){ wake=null; }
 updWake();
}
function updWake(){ const el=$('#wl'); if(el) el.textContent=wake?'Display bleibt an':'Tipp: Auto-Sperre beim Kochen ausschalten'; }
document.addEventListener('visibilitychange',()=>{ if(document.visibilityState==='visible'&&!$('#cook').hidden&&!wake) lockScreen(); });
function openCook(){
 const c=S.cook, r=c&&RBY[c.rid]; if(!r) return go('kochen-kochmodus');
 closeSheet(true); $('#cook').hidden=false; document.body.style.overflow='hidden';
 lockScreen(); drawCook();
}
function closeCook(){ $('#cook').hidden=true; document.body.style.overflow=''; try{ wake?.release(); }catch(e){} wake=null; if(area==='kochen'&&tab==='kochmodus') render(); }
function cookSteps(r,m){ return [...(r.prep||[]),...(m.steps||[]),...(r.finish||[])]; }
function stepTimers(txt){
 const out=[]; const re=/(\d+)(?:\s*(?:bis|–|-)\s*(\d+))?\s*(Min|Minuten|Std|Stunden|Sek|Sekunden)\b/gi; let x;
 while((x=re.exec(txt))){ const n=+(x[2]||x[1]), u=x[3].toLowerCase(); const s=u.startsWith('s')&&u.startsWith('se')?n:u.startsWith('st')?n*3600:n*60; if(s>0&&s<=6*3600&&!out.some(o=>o.s===s)) out.push({s,label:x[0]}); }
 return out.slice(0,3);
}
const mmss=s=>s>=3600?`${Math.floor(s/3600)}:${pad2(Math.floor(s%3600/60))}:${pad2(s%60)}`:`${Math.floor(s/60)}:${pad2(s%60)}`;
function drawCook(){
 const c=S.cook, r=RBY[c.rid], ms=r.methods, m=ms.find(x=>mkey(x)===c.mk)||ms[0];
 const steps=cookSteps(r,m); c.step=Math.max(0,Math.min(c.step,steps.length-1));
 const fac=(c.serv||r.servings||2)/(r.servings||2);
 const old=EOV; EOV=c.eat||null; const H=haveSet(), B=basicSet(); EOV=old;
 const ings=`<ul class="ings">${r.ingredients.map(it=>{ const ids=slotIds(it), st=ids.some(i=>H.has(i))?'h':ids.some(i=>B.has(i))?'b':it.opt?'o':'m'; return `<li><span class="dot ${st}"></span><span>${esc(slotLabel(it))}${it.note?`<small>${esc(it.note)}</small>`:''}</span><span class="q">${esc(fmtQty(it.qty!=null?it.qty*fac:null,it.unit))}</span></li>`; }).join('')}</ul>`;
 const tm=stepTimers(steps[c.step]);
 $('#cook').innerHTML=`<div class="ct"><button class="ib" data-c="close" aria-label="Kochmodus schließen">${I.close}</button><h3>${esc(r.name)}</h3><button class="ib ingbtn${cookIng?' on':''}" data-c="ing" aria-label="Zutaten">${I.list}</button></div>
  <div class="prog">${steps.map((_,i)=>`<i class="${i<=c.step?'d':''}"></i>`).join('')}</div>
  <div class="stage" id="stage">
   <span class="num">Schritt ${c.step+1} von ${steps.length} · ${esc(DEV[m.device]?.name||'')}${m.setting?' · '+esc(m.setting):''}</span>
   <p class="txt">${esc(steps[c.step])}</p>
   <div class="timers">${tm.map(t=>{ const run=timers.find(x=>x.s===t.s&&x.step===c.step&&x.rid===r.id); return `<button class="tbtn${run?(run.left<=0?' done':' run'):''}" data-t="${t.s}" data-tid="${run?run.id:''}">${I.timer}${run?(run.left<=0?'Fertig!':mmss(run.left)):`${esc(t.label)} Timer`}</button>`; }).join('')}${timers.filter(x=>!(x.step===c.step&&x.rid===r.id)).map(x=>`<button class="tbtn${x.left<=0?' done':' run'}" data-tid="${x.id}">${I.timer}${x.left<=0?'Fertig: ':''}${esc(x.name)} ${x.left>0?mmss(x.left):''}</button>`).join('')}</div>
   <span class="wl" id="wl"></span>
   ${cookIng?`<div class="ingdrawer"><h4 style="margin-bottom:6px">Zutaten für ${c.serv} ${c.serv===1?'Portion':'Portionen'}</h4>${ings}</div>`:''}
  </div>
  <div class="side"><h4>Zutaten · ${c.serv} ${c.serv===1?'Portion':'Portionen'}</h4>${ings}${r.tip?`<p class="small" style="margin-top:14px;color:#a19d95"><b style="color:#f6f3ec">Tipp:</b> ${esc(r.tip)}</p>`:''}</div>
  <div class="nav"><button data-c="prev"${c.step?'':' disabled'}>Zurück</button><button class="next" data-c="next">${c.step<steps.length-1?'Weiter':'Fertig, guten Appetit'}</button></div>`;
 updWake(); save();
}
let cookIng=false, sx=null;
$('#cook').addEventListener('click',e=>{
 const b=e.target.closest('button'); if(!b) return; const c=S.cook;
 if(!actx){ try{ actx=new (window.AudioContext||window.webkitAudioContext)(); }catch(_){} }
 if(b.dataset.c==='close') return closeCook();
 if(b.dataset.c==='ing'){ cookIng=!cookIng; return drawCook(); }
 if(b.dataset.c==='prev'){ c.step--; cookIng=false; return drawCook(); }
 if(b.dataset.c==='next'){ const r=RBY[c.rid], m=r.methods.find(x=>mkey(x)===c.mk)||r.methods[0]; if(c.step>=cookSteps(r,m).length-1){ S.cook=null; save(); closeCook(); toast('Guten Appetit!'); return; } c.step++; cookIng=false; return drawCook(); }
 if(b.dataset.tid){ const t=timers.find(x=>x.id===b.dataset.tid); if(t){ timers=timers.filter(x=>x!==t); return drawCook(); } }
 if(b.dataset.t){ const r=RBY[c.rid]; timers.push({id:'t'+Date.now(),rid:r.id,step:c.step,s:+b.dataset.t,end:Date.now()+b.dataset.t*1000,left:+b.dataset.t,name:`Schritt ${c.step+1}`}); startTick(); drawCook(); }
});
$('#cook').addEventListener('pointerdown',e=>{ if(e.target.closest('.side,.ingdrawer,button')) return; sx=e.clientX; });
$('#cook').addEventListener('pointerup',e=>{ if(sx==null) return; const dx=e.clientX-sx; sx=null; if(Math.abs(dx)>70){ const btn=$(`#cook [data-c=${dx<0?'next':'prev'}]`); if(btn&&!btn.disabled) btn.click(); } });
document.addEventListener('keydown',e=>{ if($('#cook').hidden) return; if(e.key==='ArrowRight'||e.key===' '){ e.preventDefault(); $('#cook [data-c=next]')?.click(); } if(e.key==='ArrowLeft'){ const b=$('#cook [data-c=prev]'); if(b&&!b.disabled) b.click(); } });
function startTick(){
 if(tick) return;
 tick=setInterval(()=>{
  let ring=false;
  for(const t of timers){ const l=Math.round((t.end-Date.now())/1000); if(l<=0&&t.left>0) ring=true; t.left=l; }
  if(ring){ try{ navigator.vibrate?.([300,150,300,150,300]); }catch(_){} beep(); if($('#cook').hidden) toast('Timer fertig!'); }
  if(!timers.length){ clearInterval(tick); tick=null; }
  if(!$('#cook').hidden){ document.querySelectorAll('#cook .tbtn').forEach(b=>{ const t=timers.find(x=>x.id===b.dataset.tid); if(t){ b.lastChild.textContent=t.left>0?mmss(t.left):'Fertig!'; b.classList.toggle('done',t.left<=0); b.classList.toggle('run',t.left>0); } }); }
 },1000);
}
function beep(){ if(!actx) return; try{ for(let i=0;i<3;i++){ const o=actx.createOscillator(), g=actx.createGain(); o.frequency.value=880; g.gain.setValueAtTime(0.25,actx.currentTime+i*0.4); g.gain.exponentialRampToValueAtTime(0.001,actx.currentTime+i*0.4+0.3); o.connect(g).connect(actx.destination); o.start(actx.currentTime+i*0.4); o.stop(actx.currentTime+i*0.4+0.32); } }catch(_){} }
function renderKochTab(){
 const c=S.cook&&RBY[S.cook.rid], pm=plannedMeals(today()), rec=(S.recent||[]).map(id=>RBY[id]).filter(Boolean).slice(0,8);
 main().innerHTML=`<div class="wrap"><div class="lead"><h2>Kochmodus</h2><p class="mute">Große Schritte, Timer, das Display bleibt an. Ideal fürs iPad neben dem Herd.</p></div>
  ${c?`<div class="card sec" style="display:grid;gap:12px"><div><span class="small mute">Gerade dabei</span><h3>${esc(c.name)}</h3><p class="small mute">Schritt ${S.cook.step+1}</p></div><button class="btn primary big" data-k="go">${I.play}Weiter kochen</button></div>`:''}
  ${pm.length?`<div class="sec"><h3>Heute geplant</h3>${pm.map(x=>`<button class="list-row" style="width:100%;text-align:left" data-k="r" data-id="${x.rid}" data-serv="${x.servings}"><span style="flex:1"><b>${esc(x.recipe.name)}</b><br><span class="small mute">${SLOTS.find(s=>s[0]===x.slot)[1]} · ${x.servings} ${x.servings===1?'Portion':'Portionen'}</span></span>${I.play.replace('<svg','<svg width="22" height="22" style="color:var(--accent)"')}</button>`).join('')}</div>`:''}
  ${rec.length?`<div class="sec"><h3>Zuletzt angeschaut</h3>${rec.map(r=>`<button class="list-row" style="width:100%;text-align:left" data-k="r" data-id="${r.id}"><span style="flex:1"><b>${esc(r.name)}</b><br><span class="small mute">${Math.min(...r.methods.map(m=>m.time||999))} Min · ${EFFORT[r.effort]||''}</span></span>${I.play.replace('<svg','<svg width="22" height="22" style="color:var(--accent)"')}</button>`).join('')}</div>`:''}
  <div class="sec card"><h3>Vom iPhone übernehmen</h3><p class="small mute" style="margin:6px 0 12px">Auf dem iPhone im Rezept „Aufs iPad“ tippen, Code kopieren und hier einfügen.</p><div class="row" style="flex-wrap:nowrap"><input class="in" id="impCode" placeholder="Code einfügen" autocomplete="off" style="background:var(--bg)"><button class="btn" data-k="imp">Öffnen</button></div></div>
  ${!c&&!pm.length&&!rec.length?`<div class="dice"><a class="btn primary big" href="#kochen-rezepte">Rezept aussuchen</a></div>`:''}
 </div>`;
 main().onclick=e=>{ const b=e.target.closest('[data-k]'); if(!b) return;
  if(b.dataset.k==='go') openCook();
  if(b.dataset.k==='r'){ const r=RBY[b.dataset.id]; S.cook={rid:r.id,mk:mkey(methodsFor(r)[0]||r.methods[0]),step:0,serv:+b.dataset.serv||defServ(r)}; save(); openCook(); }
  if(b.dataset.k==='imp'){ const v=$('#impCode').value.trim(); if(v) doImport(v); }
 };
}

/* ---------- Planen: Woche ---------- */
function selWeek(){ if(!S.sel.week) S.sel.week=monday(); return S.sel.week; }
function renderWoche(){
 const wk=selWeek(), w=weekPlan(wk,false), v=activeVar(w);
 const planned=v&&v.days.some(d=>Object.keys(d.meals).length);
 const cfg=v?v.cfg:(S.cfgDraft||(S.cfgDraft=newCfg('frisch')));
 const open=!planned||S.cfgOpen;
 acts(`<button class="ib" data-w="share" aria-label="Woche teilen">${I.share}</button>`);
 const isPrep=Object.values(cfg.slots).some(s=>s.mode==='prep');
 const cfgHtml=`<div class="card cfg">
   <div><b class="small mute">Schnellwahl</b><div class="chips" style="margin-top:8px">${PRESETS.map(([id,n])=>`<button class="chip" data-pre="${id}" aria-pressed="${cfg.preset===id}">${n}</button>`).join('')}</div></div>
   ${SLOTS.map(([s,n])=>{ const sc=cfg.slots[s]; return `<div class="srow"><b>${n}</b><div class="opts"><div class="seg">${SMODES.map(([m,mn])=>`<button data-sm="${s}|${m}" aria-pressed="${sc.mode===m}">${mn}</button>`).join('')}</div>${sc.mode!=='off'?`<div class="seg">${SDAYS.map(([d,dn])=>`<button data-sd="${s}|${d}" aria-pressed="${sc.days===d}">${dn}</button>`).join('')}</div>`:''}</div></div>`; }).join('')}
   <div class="srow"><b>Stil</b><div class="opts"><div class="seg">${STYLES.map(([s,n])=>`<button data-st="${s}" aria-pressed="${cfg.style===s}">${n}</button>`).join('')}</div><button class="chip" data-q="1" aria-pressed="${!!cfg.quick}">Mo–Fr schnell</button></div></div>
   ${isPrep?`<div class="srow"><b>Kochtag</b><div class="opts"><div class="seg">${[[-1,`So ${fmtD(addDays(wk,-1))} vorher`],[0,'Mo'],[2,'Mi'],[5,'Sa']].map(([i,n])=>`<button data-pp="${i}" aria-pressed="${(cfg.prep??-1)===i}">${n}</button>`).join('')}</div></div></div>`:''}
  </div>`;
 let h=`<div class="wrap" style="padding-top:8px">
  <div class="wk"><button class="ib" data-w="prev" aria-label="Woche zurück">${I.back}</button><h3>KW ${kw(wk)}<small>${fmtD(wk)} – ${fmtD(addDays(wk,6))}${wk===monday()?' · diese Woche':''}</small></h3><button class="ib" data-w="next" aria-label="Woche vor">${I.back.replace('m15 5-7 7 7 7','m9 5 7 7-7 7')}</button></div>
  ${w?`<div class="scrollx vars">${w.variants.map(x=>`<button class="chip" data-var="${x.id}" aria-pressed="${x.id===w.active}">${esc(x.name)}</button>`).join('')}<button class="chip" data-w="addvar">${I.plus.replace('<svg','<svg width="18" height="18"')}Variante</button>${w.variants.length>1?'<button class="chip" data-w="delvar">Variante löschen</button>':''}</div>`:''}
  ${planned?`<div class="row" style="margin-top:12px"><button class="chip" data-w="cfg" aria-pressed="${!!S.cfgOpen}">So wird geplant</button></div>`:'<div class="lead"><h2>Woche auf Knopfdruck</h2><p class="mute">Wähl eine Schnellwahl oder stell jede Mahlzeit selbst ein. Reste kommen zuerst dran, Ernährung und Vorlieben aller Mitesser gelten.</p></div>'}
  ${open?cfgHtml:''}
  <div class="dice"><button class="btn primary big" data-w="plan">${planned?'Neu planen':'Woche planen'}</button></div>`;
 if(planned){
  const sh=weekShopping(v); let meals=0; const used=new Set();
  for(const d of v.days) for(const m of Object.values(d.meals)){ const r=RBY[m?.rid]; if(!r) continue; meals++; EOV=dayEaters(d); analyse(r).used.forEach(i=>used.add(i)); EOV=null; }
  h+=`<div class="stats"><div class="stat hi"><b>${meals}</b><span>Mahlzeiten</span></div><div class="stat"><b>${used.size}</b><span>Reste verplant</span></div><div class="stat"><b>${sh.length}</b><span>Sachen einkaufen</span></div></div>
   ${sh.length?`<div class="dice"><button class="btn" data-w="shop">${I.cart}Fehlendes auf die Einkaufsliste</button></div>`:''}`;
  const prepIdx=v.cfg.prep??-1, preps=[...new Set(v.days.flatMap(d=>Object.values(d.meals).filter(m=>m?.prep).map(m=>m.rid)))];
  h+=`<div class="days">${preps.length&&prepIdx<0?`<div class="day"><div class="dayh"><h4>Kochtag <span>So ${fmtD(addDays(wk,-1))}</span></h4></div><div class="prepbox">${preps.map(id=>`<b>${esc(RBY[id]?.name||'')}</b>`).join('<br>')}<br><span class="small mute">Vorkochen, portionieren, kalt stellen.</span></div></div>`:''}${v.days.map((d,di)=>{
   const dt=dparse(d.date), ids=dayEaters(d);
   return `<div class="day${d.date===today()?' today':''}"><div class="dayh"><h4>${WDL[dt.getDay()]}<span>${fmtD(d.date)}</span></h4>${S.profiles.length>1?`<span class="row" style="gap:4px">${S.profiles.map(p=>`<button class="pm${ids.includes(p.id)?' on':''}" style="--c:${pcol(p)}" data-de="${di}|${p.id}" aria-pressed="${ids.includes(p.id)}" aria-label="${esc(p.name)}">${esc(p.name.slice(0,1).toUpperCase())}</button>`).join('')}</span>`:''}</div>
    ${prepIdx===di&&preps.length?`<div class="prepbox"><b>Kochtag:</b> ${esc(preps.map(id=>RBY[id]?.name).join(', '))}</div>`:''}
    ${SLOTS.filter(([s])=>v.cfg.slots[s]?.mode!=='off'||d.meals[s]).map(([s,sn])=>{
     const m=d.meals[s], r=m&&RBY[m.rid];
     if(!ids.length) return `<div class="meal empty"><span class="sl">${sn}</span><span class="small mute">Niemand isst mit</span></div>`;
     if(!r) return `<div class="meal empty"><span class="sl">${sn}</span><button class="btn ghost sm" data-sw="${di}|${s}" style="justify-self:start">Vorschlag</button></div>`;
     EOV=ids; const j=judge(r), a=analyse(r); EOV=null;
     const t=Math.min(...r.methods.map(x=>x.time||999));
     return `<div class="meal"><span class="sl">${sn}</span><button class="mr" data-open="${di}|${s}"><b>${esc(r.name)}</b><span class="tiny mute">${m.prep?(m.frozen?'Vorgekocht, aufgetaut':'Vorgekocht')+' · ':m.same?'Jeden Tag · ':''}${t} Min${r.nutrition?.kcal?` · ${Math.round(r.nutrition.kcal)} kcal`:''}${a.miss.length?` · ${a.miss.length} fehlt`:''}</span>${j.cls?`<span class="why c${j.cls}">${esc(j.why[0]||'')}</span>`:''}</button><span class="acts"><button class="ib${m.lock?' on':''}" data-lk="${di}|${s}" aria-pressed="${!!m.lock}" aria-label="Fixieren">${m.lock?ICO.lock:ICO.unlock}</button><button class="ib" data-sw="${di}|${s}" aria-label="Anderes Gericht">${ICO.swap}</button></span></div>`;
    }).join('')}</div>`; }).join('')}</div>`;
 }
 h+='</div>';
 main().innerHTML=h;
 main().onclick=e=>{
  const b=e.target.closest('button'); if(!b) return;
  const wk=selWeek(); let w=weekPlan(wk,false), v=activeVar(w);
  const c=v?v.cfg:S.cfgDraft;
  if(b.dataset.w==='prev'||b.dataset.w==='next'){ S.sel.week=addDays(wk,b.dataset.w==='next'?7:-7); }
  else if(b.dataset.w==='share'){ if(!w) return toast('Plane erst die Woche'); return shareDialog('week',{week:wk}); }
  else if(b.dataset.w==='cfg'){ S.cfgOpen=!S.cfgOpen; }
  else if(b.dataset.var){ w.active=b.dataset.var; }
  else if(b.dataset.w==='addvar'){ const nv=newVariant(wk,'Variante '+String.fromCharCode(65+w.variants.length),JSON.parse(JSON.stringify(v.cfg))); nv.days.forEach((d,i)=>d.eat=v.days[i].eat); w.variants.push(nv); w.active=nv.id; planVariant(nv); toast(`${nv.name} geplant`); }
  else if(b.dataset.w==='delvar'){ const old=JSON.stringify(w); w.variants=w.variants.filter(x=>x.id!==w.active); w.active=w.variants[0].id; toast('Variante gelöscht','Rückgängig',()=>{ S.plans[wk]=JSON.parse(old); save(); render(); }); }
  else if(b.dataset.pre){ const n=newCfg(b.dataset.pre); n.style=c.style; n.quick=c.quick; n.prep=c.prep; Object.assign(c,n); }
  else if(b.dataset.sm){ const [s,m]=b.dataset.sm.split('|'); c.slots[s].mode=m; c.preset=''; }
  else if(b.dataset.sd){ const [s,d]=b.dataset.sd.split('|'); c.slots[s].days=d; c.preset=''; }
  else if(b.dataset.st){ c.style=b.dataset.st; }
  else if(b.dataset.q){ c.quick=!c.quick; }
  else if(b.dataset.pp!=null){ c.prep=+b.dataset.pp; }
  else if(b.dataset.w==='plan'){ if(!w){ w=weekPlan(wk,true); v=activeVar(w); v.cfg=JSON.parse(JSON.stringify(S.cfgDraft||newCfg())); } planVariant(v); S.cfgOpen=false; toast('Deine Woche steht'); }
  else if(b.dataset.w==='shop'){ const before=JSON.stringify(S.list), its=weekShopping(v); its.forEach(o=>addItem({...o,src:`KW ${kw(wk)}`})); toast(`${its.length} Sachen auf der Einkaufsliste`,'Rückgängig',()=>{ S.list=JSON.parse(before); save(); render(); }); }
  else if(b.dataset.de){ const [di,pid]=b.dataset.de.split('|'); const d=v.days[+di]; const ids=dayEaters(d).slice(); const i=ids.indexOf(pid); i<0?ids.push(pid):ids.splice(i,1); d.eat=ids; }
  else if(b.dataset.lk){ const [di,s]=b.dataset.lk.split('|'); const m=v.days[+di].meals[s]; if(m) m.lock=!m.lock; }
  else if(b.dataset.sw){ const [di,s]=b.dataset.sw.split('|'); if(!swapMeal(v,+di,s)) toast('Keine weitere passende Alternative'); }
  else if(b.dataset.open){ const [di,s]=b.dataset.open.split('|'); const d=v.days[+di], r=RBY[d.meals[s].rid], ids=dayEaters(d); return openRecipe(r,{eat:ids,serv:Math.max(1,ids.length)}); }
  else return;
  save(); render();
 };
}

/* ---------- Planen: Einkauf ---------- */
function renderEinkauf(){
 const by={}; S.list.forEach((x,i)=>{ const a=aisleFor(x); (by[a]||(by[a]=[])).push([x,i]); });
 const open=S.list.filter(x=>!x.done).length;
 acts(`<button class="ib" data-e="copy" aria-label="Liste kopieren">${I.share}</button>`);
 main().innerHTML=`<div class="wrap"><div class="lead"><h2>Einkaufsliste</h2><p class="mute">${open?`${open} offen, sortiert nach Gang im Supermarkt.`:'Nichts offen.'}</p></div>
  <form class="row" id="addF" style="flex-wrap:nowrap"><input class="in" id="addIn" placeholder="Etwas ergänzen, z. B. Zitronen" autocomplete="off"><button class="btn" type="submit">Dazu</button></form>
  ${S.list.length?AISLES.filter(([id])=>by[id]).map(([id,n])=>`<div class="aisle"><h4><span>${n}</span><span>${by[id].filter(([x])=>!x.done).length||''}</span></h4>${by[id].sort((a,b)=>a[0].done-b[0].done).map(([x,i])=>`<div class="si${x.done?' done':''}"><button class="ck" data-ck="${i}" aria-pressed="${x.done}" aria-label="${esc(x.name)} abhaken">${ICO.check}</button><span class="nm">${esc(x.name)}${x.src.length?`<small>${esc(x.src.join(', '))}</small>`:''}</span><span class="q">${esc(fmtQty(x.qty,x.unit))}</span><button class="ib" data-del="${i}" aria-label="${esc(x.name)} löschen">${ICO.trash}</button></div>`).join('')}</div>`).join(''):`<div class="empty" style="margin-top:18px"><h3>Alles da</h3><p class="mute">Plan eine Woche oder tipp im Rezept auf „fehlende auf die Liste“.</p></div>`}
  ${S.list.some(x=>x.done)?`<div class="dice" style="gap:10px;flex-wrap:wrap">${S.list.some(x=>x.done&&x.id)?'<button class="btn primary" data-e="stock">Gekauftes zu den Resten</button>':''}<button class="btn ghost" data-e="clean">Erledigte entfernen</button></div>`:''}
 </div>`;
 $('#addF').onsubmit=e=>{ e.preventDefault(); const v=$('#addIn').value.trim(); if(!v) return; const hit=Object.values(ING).find(i=>norm(i.name)===norm(v)||i.aliases.some(a=>norm(a)===norm(v))); addItem(hit?{id:hit.id,name:hit.name}:{name:v}); save(); render(); setTimeout(()=>$('#addIn')?.focus(),0); };
 main().onclick=async e=>{
  const b=e.target.closest('button'); if(!b) return;
  if(b.dataset.ck!=null){ const x=S.list[+b.dataset.ck]; x.done=!x.done; }
  else if(b.dataset.del!=null){ const old=S.list.slice(); S.list.splice(+b.dataset.del,1); toast('Gelöscht','Rückgängig',()=>{ S.list=old; save(); render(); }); }
  else if(b.dataset.e==='clean'){ const old=S.list.slice(); S.list=S.list.filter(x=>!x.done); toast('Erledigte entfernt','Rückgängig',()=>{ S.list=old; save(); render(); }); }
  else if(b.dataset.e==='stock'){ let n=0; for(const x of S.list) if(x.done&&x.id&&!S.have.includes(x.id)){ S.have.push(x.id); n++; } S.list=S.list.filter(x=>!(x.done&&x.id)); S.sample=false; S.dice=null; toast(n?`${n} Sachen bei deinen Resten`:'Schon alles bei deinen Resten'); }
  else return;
  save(); render();
 };
 $('#acts').onclick=async e=>{ if(!e.target.closest('[data-e=copy]')) return;
  const txt=AISLES.map(([id,n])=>{ const it=S.list.filter(x=>!x.done&&aisleFor(x)===id); return it.length?`${n}\n`+it.map(x=>`- ${x.name}${x.qty!=null?' '+fmtQty(x.qty,x.unit):''}`).join('\n'):''; }).filter(Boolean).join('\n\n');
  try{ await navigator.clipboard.writeText(txt||'Einkaufsliste ist leer'); toast('Liste kopiert'); }catch(_){ toast('Kopieren klappt hier leider nicht'); } };
}

/* ---------- Planen: Personen ---------- */
function kcalHtml(p){ const k=kcalNeed(p); return k?`<div class="stat hi"><b>${k.day.toLocaleString('de-DE')}</b><span>kcal am Tag</span></div><div class="stat"><b>~${k.meal}</b><span>pro Hauptmahlzeit</span></div><div class="stat"><b>${k.prot} g</b><span>Eiweiß am Tag</span></div>`:'<p class="small mute">Geschlecht, Alter, Größe und Gewicht eintragen, dann rechnen wir den Bedarf grob aus (Mifflin-St-Jeor).</p>'; }
function renderPersonen(){
 const E=S.eaters;
 let h=`<div class="wrap"><div class="lead"><h2>Wer isst mit?</h2><p class="mute">Ein Profil pro Person. Rezepte und Wochenpläne richten sich nach allen, die mitessen.</p></div><div class="pgrid">
  <div class="pcard wide"><div class="chips">${S.profiles.map(p=>`<button class="chip" data-eat="${p.id}" aria-pressed="${E.includes(p.id)}"><i style="width:12px;height:12px;border-radius:50%;background:${pcol(p)}"></i>${esc(p.name)}</button>`).join('')}<button class="chip" data-addp="1">${I.plus.replace('<svg','<svg width="18" height="18"')}Person</button></div><p class="small mute" style="margin-top:10px">Ernährung und Unverträglichkeiten gelten streng, Vorlieben sortieren in passt, passt fast und kann man drüber diskutieren.</p></div>`;
 h+=S.profiles.map(p=>{
  const open=S.edit===p.id, pr=Object.entries(p.prefs).filter(([,l])=>l), k=kcalNeed(p);
  const sum=[PDIET.find(x=>x[0]===p.diet)[1],p.allergens.length?`${p.allergens.length}× verträgt nicht`:'',pr.length?`${pr.length} Vorlieben`:'','Schärfe '+SPICE.find(x=>x[0]===(p.spice??2))[1].toLowerCase(),k?`${k.day.toLocaleString('de-DE')} kcal`:''].filter(Boolean).join(' · ');
  if(!open) return `<div class="pcard"><div class="phd"><i class="pdot" style="background:${pcol(p)}">${esc(p.name.slice(0,1).toUpperCase())}</i><span><h3>${esc(p.name)}${p.id===S.me?' <span class="tag">Ich</span>':''}</h3><span class="small mute">${esc(sum)}</span></span><button class="btn ghost sm" data-ed="${p.id}" style="background:var(--bg)">Bearbeiten</button></div></div>`;
  return `<div class="pcard wide" data-pid="${p.id}"><div class="phd"><i class="pdot" style="background:${pcol(p)}">${esc(p.name.slice(0,1).toUpperCase())}</i><label class="field" style="flex:1">Name<input data-pf="name" value="${esc(p.name)}" maxlength="24" autocomplete="off" style="background:var(--bg)"></label><button class="btn sm" data-ed="">Fertig</button></div>
   <h4>Ernährung</h4><div class="chips">${PDIET.map(([v,n])=>`<button class="chip" data-pd="${v}" aria-pressed="${p.diet===v}">${n}</button>`).join('')}</div>
   <h4>Unverträglichkeiten</h4><div class="chips">${ALLERG.map(([v,n])=>`<button class="chip" data-pa="${v}" aria-pressed="${p.allergens.includes(v)}">${n}</button>`).join('')}</div>
   <h4>Schärfe</h4><div class="seg">${SPICE.map(([v,n])=>`<button data-psp="${v}" aria-pressed="${(p.spice??2)===v}">${n}</button>`).join('')}</div>
   <h4>Vorlieben</h4><div class="prefs">${pr.length?pr.sort((a,b)=>a[1]-b[1]).map(([id,l])=>`<div class="pref"><span>${esc(ingName(id))}</span><span class="seg lv">${LEVELS.map(([v,n])=>`<button data-plv="${esc(id)}|${v}" aria-pressed="${l===v}" class="l${v}">${n}</button>`).join('')}</span></div>`).join(''):'<p class="small mute">Noch keine. Such eine Zutat und sag, wie sehr.</p>'}</div>
   <input class="in" id="pq" type="search" placeholder="Zutat, z. B. Knoblauch" autocomplete="off" style="margin-top:10px;background:var(--bg)"><div class="chips" id="phits" style="margin-top:8px"></div>
   <h4>Kalorienbedarf (optional)</h4><div class="form">
    <label class="field">Geschlecht<select data-pf="sex"><option value="">–</option>${[['w','weiblich'],['m','männlich'],['d','divers']].map(([v,n])=>`<option value="${v}"${p.sex===v?' selected':''}>${n}</option>`).join('')}</select></label>
    <label class="field">Alter<input data-pf="age" type="number" inputmode="numeric" placeholder="Jahre" value="${esc(p.age)}"></label>
    <label class="field">Größe<input data-pf="h" type="number" inputmode="numeric" placeholder="cm" value="${esc(p.h)}"></label>
    <label class="field">Gewicht<input data-pf="w" type="number" inputmode="decimal" placeholder="kg" value="${esc(p.w)}"></label>
    <label class="field">Bewegung<select data-pf="act">${[['1.2','Kaum, Büro'],['1.375','Leicht, 1–2× Sport'],['1.55','Aktiv, 3–4× Sport'],['1.725','Sehr aktiv, 5–6×'],['1.9','Extrem']].map(([v,n])=>`<option value="${v}"${p.act===v?' selected':''}>${n}</option>`).join('')}</select></label>
    <label class="field">Ziel<select data-pf="goal">${[['-400','Abnehmen'],['0','Halten'],['300','Aufbauen']].map(([v,n])=>`<option value="${v}"${p.goal===v?' selected':''}>${n}</option>`).join('')}</select></label></div>
   <div class="stats" id="pk" style="margin-top:12px">${kcalHtml(p)}</div>
   <div class="row" style="margin-top:16px">${p.id!==S.me?`<button class="btn ghost sm" data-me="${p.id}" style="background:var(--bg)">Das bin ich</button>`:''}${S.profiles.length>1?`<button class="btn ghost sm" data-delp="${p.id}" style="background:var(--bg)">Löschen</button>`:''}</div></div>`;
 }).join('');
 main().innerHTML=h+'</div></div>';
 main().onclick=e=>{
  const b=e.target.closest('button'); if(!b) return; const p=S.profiles.find(x=>x.id===S.edit);
  if(b.dataset.eat){ const i=S.eaters.indexOf(b.dataset.eat); i<0?S.eaters.push(b.dataset.eat):S.eaters.splice(i,1); S.dice=null; }
  else if(b.dataset.addp){ const np=newProfile(`Person ${S.profiles.length+1}`); S.profiles.push(np); S.eaters.push(np.id); S.edit=np.id; }
  else if(b.dataset.ed!=null){ S.edit=b.dataset.ed||null; }
  else if(b.dataset.me){ S.me=b.dataset.me; }
  else if(b.dataset.delp){ const old=JSON.stringify([S.profiles,S.eaters]); S.profiles=S.profiles.filter(x=>x.id!==b.dataset.delp); S.eaters=S.eaters.filter(x=>x!==b.dataset.delp); if(S.me===b.dataset.delp) S.me=S.profiles[0].id; S.edit=null; toast('Profil gelöscht','Rückgängig',()=>{ [S.profiles,S.eaters]=JSON.parse(old); save(); render(); }); }
  else if(p&&b.dataset.pd) p.diet=b.dataset.pd;
  else if(p&&b.dataset.pa){ const i=p.allergens.indexOf(b.dataset.pa); i<0?p.allergens.push(b.dataset.pa):p.allergens.splice(i,1); }
  else if(p&&b.dataset.psp!=null) p.spice=+b.dataset.psp;
  else if(p&&b.dataset.plv){ const [id,v]=b.dataset.plv.split('|'); if(+v) p.prefs[id]=+v; else delete p.prefs[id]; }
  else if(p&&b.dataset.padd){ p.prefs[b.dataset.padd]=-1; }
  else return;
  S.dice=null; save(); renderPersonen(); if(b.dataset.addp) $('[data-pf=name]')?.select();
 };
 main().oninput=e=>{
  const p=S.profiles.find(x=>x.id===S.edit); if(!p) return;
  if(e.target.id==='pq'){ const q=norm(e.target.value.trim()); $('#phits').innerHTML=q?Object.values(ING).filter(i=>!p.prefs[i.id]&&(norm(i.name).includes(q)||i.aliases.some(a=>norm(a).includes(q)))).slice(0,12).map(i=>`<button class="chip" data-padd="${esc(i.id)}">+ ${esc(i.name)}</button>`).join(''):''; return; }
  const k=e.target.dataset.pf; if(!k) return;
  p[k]=k==='name'?(e.target.value.trim()||'Ohne Namen'):e.target.value; save();
  if(k!=='name') $('#pk').innerHTML=kcalHtml(p);
 };
}

/* ---------- Einstellungen ---------- */
function renderMehr(){
 main().innerHTML=`<div class="wrap"><div class="lead"><h2>Einstellungen</h2></div>
  <div class="pgrid">
   <div class="pcard"><h3>Das bin ich</h3><p class="small mute" style="margin:6px 0 10px">Für Begrüßung und Tagebuch auf diesem Gerät.</p><div class="chips">${S.profiles.map(p=>`<button class="chip" data-me="${p.id}" aria-pressed="${S.me===p.id}">${esc(p.name)}</button>`).join('')}</div><p class="small" style="margin-top:10px"><a href="#planen-personen">Profile bearbeiten</a></p></div>
   <div class="pcard"><h3>Einrichtung</h3><p class="small mute" style="margin:6px 0 12px">Vorhaben, Ernährung, Mitesser und Geräte nochmal Schritt für Schritt durchgehen.</p><button class="btn ghost" data-x="onb" style="background:var(--bg)">Neu einrichten</button></div>
   <div class="pcard"><h3>Auf ein anderes Gerät</h3><p class="small mute" style="margin:6px 0 12px">Ohne Cloud: Code erzeugen, auf dem anderen Gerät einfügen. Überträgt Profile, Reste, Pläne und Einkaufsliste.</p><button class="btn" data-x="exp">${I.share}Alles übertragen</button></div>
   <div class="pcard"><h3>Code einfügen</h3><p class="small mute" style="margin:6px 0 12px">Rezept, Woche oder alles von einem anderen Gerät übernehmen.</p><label class="field"><textarea id="impTxt" placeholder="RV1.…"></textarea></label><div class="row" style="margin-top:10px"><button class="btn primary" data-x="imp">Übernehmen</button></div></div>
  </div>
  <p class="small mute" style="margin-top:24px">${RECIPES.length} Rezepte · ${Object.keys(ING).length} Zutaten · alles bleibt auf diesem Gerät.</p>
  <div class="danger"><h3>Alle Daten löschen</h3><p class="small">Profile, Reste, Wochenpläne, Einkaufsliste und das komplette Tagebuch auf diesem Gerät. Weg ist weg.</p><button class="btn" data-x="reset">Alle Daten löschen</button></div></div>`;
 main().onclick=e=>{ const b=e.target.closest('button'); if(!b) return;
  if(b.dataset.me){ S.me=b.dataset.me; save(); renderMehr(); }
  if(b.dataset.x==='onb') openOnboarding();
  if(b.dataset.x==='exp') shareDialog('all');
  if(b.dataset.x==='imp'){ const v=$('#impTxt').value.trim(); if(v) doImport(v); }
  if(b.dataset.x==='reset') dialog('<h3>Wirklich alle Daten löschen?</h3><p class="mute">Profile, Reste, Pläne, Einkaufsliste und Tagebuch werden auf diesem Gerät gelöscht. Das lässt sich nicht rückgängig machen.</p><label class="field" style="margin:14px 0">Zum Bestätigen LÖSCHEN eintippen<input id="wipeIn" autocomplete="off" autocapitalize="characters"></label><div class="row"><button class="btn wipe" data-ok="1" disabled>Endgültig löschen</button><button class="btn ghost" data-close>Abbrechen</button></div>',ev=>{ if(ev.target.closest('[data-ok]')) wipeAll(); });
  if(b.dataset.x==='reset') $('#wipeIn').oninput=e=>{ $('#dlg [data-ok]').disabled=e.target.value.trim().toUpperCase()!=='LÖSCHEN'; };
 };
}

/* ---------- Modul-Schnittstelle ---------- */
window.RV={
 register(name,mod){ MODULES[name]=mod; if(mod.tabs&&AREAS[name]) AREAS[name].tabs=mod.tabs.map(t=>[t.id,t.label,t.icon||I.book]); if(area===name||area==='home') route(); },
 get state(){ return S; }, save, go, toast, esc, norm, fmtQty, openRecipe,
 me:()=>S.profiles.find(p=>p.id===S.me)||S.profiles[0],
 get recipes(){ return RECIPES; }, recipe:id=>RBY[id], get ingredients(){ return ING; },
 get profiles(){ return S.profiles; }, eaters, kcalNeed, plannedMeals, today, dkey, dparse, addDays,
 addToList(o){ addItem(o); save(); }
};



/* ---------- Kochen: Einkaufen vor dem Kochen ---------- */
function shopStep(r,its,start){
 const got=new Set();
 const fmtQ=x=>{ if(x.qty==null||/prise/i.test(x.unit)) return ''; const q=/stk|stück/i.test(x.unit)?Math.ceil(x.qty):+x.qty.toFixed(x.qty<10?1:0); return `${q.toLocaleString('de-DE')} ${x.unit||''}`.trim(); };
 const draw=()=>dialog(`<p class="step">Vor dem Kochen</p><h3>Einkaufen für ${esc(r.name)}</h3><p class="mute small" style="margin:6px 0 12px">Das fehlt laut deinen Resten. Tipp an, was du doch da hast.</p>
  <div class="shopchk">${its.map((x,i)=>`<button class="chip" data-gi="${i}" aria-pressed="${got.has(i)}">${got.has(i)?ICO.check:''}${esc(x.name)}${fmtQ(x)?` <small class="mute">${esc(fmtQ(x))}</small>`:''}</button>`).join('')}</div>
  <div class="ofoot" style="margin-top:16px">${got.size<its.length?`<button class="btn primary big" data-s="list">${I.cart}${its.length-got.size} auf die Einkaufsliste</button><button class="btn ghost" data-s="cook">Trotzdem kochen</button>`:`<button class="btn primary big" data-s="cook">${I.play}Alles da, los geht's</button>`}<button class="btn ghost" data-close>Abbrechen</button></div>`,e=>{
  const b=e.target.closest('button'); if(!b) return;
  if(b.dataset.gi!=null){ const i=+b.dataset.gi; got.has(i)?got.delete(i):got.add(i); return draw(); }
  const s=b.dataset.s; if(!s) return;
  for(const i of got){ const id=its[i].id; if(id&&!S.have.includes(id)){ S.have.push(id); S.sample=false; } }
  if(s==='list'){ const n=its.filter((_,i)=>!got.has(i)); n.forEach(addItem); save(); closeDlg(); closeSheet(true); toast(`${n.length} auf der Einkaufsliste`); go(area==='planen'?'planen-einkauf':'kochen-einkauf'); }
  if(s==='cook'){ save(); closeDlg(); start(); }
 });
 draw();
}

/* ---------- Alles löschen ---------- */
function wipeAll(){
 // nur unsere Schlüssel: der Promillerechner liegt auf derselben Domain und bleibt unangetastet
 try{ for(const k of Object.keys(localStorage)) if(k===KEY||k.startsWith('rv-')||k.startsWith('rv1')) localStorage.removeItem(k); sessionStorage.clear(); }catch(_){}
 Storage.prototype.setItem=function(){}; // verhindert, dass pagehide-Speichern die Daten zurückschreibt
 location.hash='#start'; location.reload();
}

/* ---------- Erster Start: Einrichtung ---------- */
const GOALS=[['reste','Reste verwerten','Was weg muss, wird Essen','k'],['lecker','Einfach lecker kochen','Kalorien egal, Hauptsache gut','k'],['neu','Neues ausprobieren','Weltküche und Sterneküche','k'],['planen','Woche planen','Plan und Einkaufsliste','p'],['mealprep','Mealprep','Einmal vorkochen, Tage essen','p'],['abnehmen','Abnehmen','Kalorien im Blick, Tagebuch','t'],['fit','Fit & Muskelaufbau','Mehr Eiweiß, Sport im Blick','t']];
let OB=null;
function obSteps(){ const g=S.goals||[]; return ['ziel','name','diet','mit','dev',...(g.includes('abnehmen')||g.includes('fit')?['kcal']:[]),'fertig']; }
function openOnboarding(){ OB={i:0}; if(!S.goals) S.goals=[]; if(S.sample&&S.onb) S.dev={}; let el=$('#onb'); if(!el){ el=document.createElement('div'); el.id='onb'; el.className='onb'; document.body.appendChild(el); } el.hidden=false; document.body.classList.add('noscroll'); renderOnb(); }
function closeOnboarding(to){ S.onb=0; save(); const el=$('#onb'); if(el){ el.hidden=true; el.innerHTML=''; } document.body.classList.remove('noscroll'); OB=null; if(to) go(to); else render(); }
function renderOnb(){
 const el=$('#onb'), st=obSteps(), k=st[OB.i], me=S.profiles.find(p=>p.id===S.me)||S.profiles[0], g=S.goals;
 const others=S.profiles.filter(p=>p.id!==me.id);
 const chip=(attr,val,on,txt)=>`<button class="chip" data-${attr}="${esc(val)}" aria-pressed="${on}">${txt}</button>`;
 let body='', can=true;
 if(k==='ziel'){ body=`<h1>Was hast du vor?</h1><p class="mute">Such dir aus, was passt. Mehreres geht.</p><div class="ogoals">${GOALS.map(([id,n,sub,c])=>`<button class="og" data-goal="${id}" aria-pressed="${g.includes(id)}" style="--c:var(--${c})"><i></i><span><b>${n}</b><small>${sub}</small></span></button>`).join('')}</div>`; can=g.length>0; }
 if(k==='name') body=`<h1>Wie heißt du?</h1><p class="mute">Damit wir dich begrüßen können. Bleibt auf diesem Gerät.</p><input class="in big" id="obName" maxlength="24" autocomplete="given-name" placeholder="Dein Vorname" value="${me.name==='Ich'?'':esc(me.name)}">`;
 if(k==='diet') body=`<h1>Wie isst du?</h1><div class="chips">${PDIET.map(([v,n])=>chip('od',v,me.diet===v,n)).join('')}</div><h4>Verträgst du was nicht?</h4><div class="chips">${ALLERG.map(([v,n])=>chip('oa',v,me.allergens.includes(v),n)).join('')}</div><h4>Wie scharf?</h4><div class="seg">${SPICE.map(([v,n])=>`<button data-osp="${v}" aria-pressed="${(me.spice??2)===v}">${n}</button>`).join('')}</div>`;
 if(k==='mit') body=`<h1>Wer isst mit?</h1><p class="mute">Jede Person bekommt ein eigenes Profil. Vorlieben kannst du später unter Planen › Personen feinjustieren.</p><div class="chips">${chip('x','',true,esc(S.profiles.length&&me.name!=='Ich'?me.name:'Ich'))}${others.map(p=>`<button class="chip" data-orm="${p.id}" aria-pressed="true">${esc(p.name)} <span aria-hidden="true">×</span></button>`).join('')}</div><div class="row" style="margin-top:14px;flex-wrap:nowrap"><input class="in" id="obMit" maxlength="24" placeholder="Name, z. B. Anna" autocomplete="off"><button class="btn" data-oadd="1">${I.plus}</button></div><p class="small mute" style="margin-top:10px">${others.length?'':'Nur du? Dann einfach weiter.'}</p>`;
 if(k==='dev') body=`<h1>Womit kochst du?</h1><p class="mute">Nichts gewählt heißt: alles. Feiner geht's später unter Kochen › Geräte.</p><div class="chips">${DEVICES.map(d=>chip('odv',d.id,!!S.dev[d.id],d.name)).join('')}</div>`;
 if(k==='kcal') body=`<h1>Dein Kalorienbedarf</h1><p class="mute">Optional. Damit passen Rezeptmengen, Wochenplan und Tagebuch zu dir.</p><div class="form">
   <label class="field">Geschlecht<select data-of="sex"><option value="">–</option>${[['w','weiblich'],['m','männlich'],['d','divers']].map(([v,n])=>`<option value="${v}"${me.sex===v?' selected':''}>${n}</option>`).join('')}</select></label>
   <label class="field">Alter<input data-of="age" type="number" inputmode="numeric" placeholder="Jahre" value="${esc(me.age)}"></label>
   <label class="field">Größe<input data-of="h" type="number" inputmode="numeric" placeholder="cm" value="${esc(me.h)}"></label>
   <label class="field">Gewicht<input data-of="w" type="number" inputmode="decimal" placeholder="kg" value="${esc(me.w)}"></label>
   <label class="field">Bewegung<select data-of="act">${[['1.2','Kaum, Büro'],['1.375','Leicht, 1–2× Sport'],['1.55','Aktiv, 3–4× Sport'],['1.725','Sehr aktiv, 5–6×'],['1.9','Extrem']].map(([v,n])=>`<option value="${v}"${me.act===v?' selected':''}>${n}</option>`).join('')}</select></label>
   <label class="field">Ziel<select data-of="goal">${[['-400','Abnehmen'],['0','Halten'],['300','Aufbauen']].map(([v,n])=>`<option value="${v}"${me.goal===v?' selected':''}>${n}</option>`).join('')}</select></label></div><div class="stats" id="obk" style="margin-top:14px">${kcalHtml(me)}</div>`;
 if(k==='fertig'){ const tgt=g.includes('abnehmen')||g.includes('fit')?['tagebuch','Zum Tagebuch']:g.includes('planen')||g.includes('mealprep')?['planen-woche','Woche planen']:['kochen-reste','Reste eintragen'];
  body=`<h1>Passt${me.name!=='Ich'?', '+esc(me.name):''}!</h1><p class="mute">Alles gespeichert. Ändern kannst du es jederzeit unter Planen › Personen oder in den Einstellungen.</p><ul class="osum"><li><b>Vorhaben</b>${esc(g.map(id=>GOALS.find(x=>x[0]===id)[1]).join(', '))}</li><li><b>Ernährung</b>${esc(PDIET.find(x=>x[0]===me.diet)[1])}${me.allergens.length?`, verträgt nicht: ${esc(me.allergens.map(a=>ALLERG.find(x=>x[0]===a)[1]).join(', '))}`:''}</li><li><b>Es essen mit</b>${esc(S.profiles.map(p=>p.name).join(', '))}</li><li><b>Geräte</b>${esc(Object.keys(S.dev).map(d=>DEV[d]?.name).filter(Boolean).join(', ')||'Alle')}</li>${kcalNeed(me)?`<li><b>Bedarf</b>${kcalNeed(me).day.toLocaleString('de-DE')} kcal am Tag</li>`:''}</ul><div class="ofoot"><button class="btn primary big" data-ogo="${tgt[0]}">${tgt[1]}</button><button class="btn ghost" data-ogo="start">Zur Startseite</button></div>`; }
 const last=k==='fertig';
 el.innerHTML=`<div class="obox" role="dialog" aria-modal="true" aria-label="Einrichtung"><div class="otop">${OB.i?`<button class="ib" data-oback="1" aria-label="Zurück">‹</button>`:'<span></span>'}<div class="odots">${st.map((_,j)=>`<i${j<=OB.i?' class="on"':''}></i>`).join('')}</div>${last?'<span></span>':'<button class="btn ghost sm" data-oskip="1">Später</button>'}</div><div class="obody">${body}</div>${last?'':`<div class="ofoot"><button class="btn primary big" data-onext="1"${can?'':' disabled'}>${OB.i?'Weiter':'Los geht\'s'}</button></div>`}</div>`;
 el.onclick=e=>{
  const b=e.target.closest('button'); if(!b) return; const d=b.dataset;
  if(d.goal){ const i=g.indexOf(d.goal); i<0?g.push(d.goal):g.splice(i,1); if(d.goal==='abnehmen'&&i<0) me.goal='-400'; if(d.goal==='fit'&&i<0&&!g.includes('abnehmen')) me.goal='300'; }
  else if(d.od) me.diet=d.od;
  else if(d.oa){ const i=me.allergens.indexOf(d.oa); i<0?me.allergens.push(d.oa):me.allergens.splice(i,1); }
  else if(d.osp!=null) me.spice=+d.osp;
  else if(d.oadd){ const v=$('#obMit').value.trim(); if(!v) return $('#obMit').focus(); const np=newProfile(v); np.diet=me.diet; S.profiles.push(np); S.eaters.push(np.id); }
  else if(d.orm){ S.profiles=S.profiles.filter(p=>p.id!==d.orm); S.eaters=S.eaters.filter(x=>x!==d.orm); }
  else if(d.odv){ if(S.dev[d.odv]) delete S.dev[d.odv]; else S.dev[d.odv]=[]; }
  else if(d.onext){ obSave(); OB.i=Math.min(OB.i+1,obSteps().length-1); }
  else if(d.oback){ obSave(); OB.i=Math.max(0,OB.i-1); }
  else if(d.oskip){ obSave(); return closeOnboarding(); }
  else if(d.ogo) return closeOnboarding(d.ogo==='start'?null:d.ogo);
  else return;
  S.dice=null; save(); renderOnb(); if(d.oadd) $('#obMit')?.focus();
 };
 el.oninput=e=>{ const f=e.target.dataset.of; if(!f) return; me[f]=e.target.value; save(); $('#obk').innerHTML=kcalHtml(me); };
 el.onkeydown=e=>{ if(e.key!=='Enter') return; if(e.target.id==='obMit'){ e.preventDefault(); el.querySelector('[data-oadd]').click(); } else if(e.target.id==='obName'){ e.preventDefault(); el.querySelector('[data-onext]').click(); } };
 function obSave(){ const n=$('#obName'); if(n) me.name=n.value.trim()||'Ich'; }
 el.querySelector('.obody').scrollTop=0;
}

/* ---------- Start ---------- */
(async function start(){
 try{
  const [i,r]=await Promise.all([fetch('data/ingredients.json').then(x=>x.json()),fetch('data/recipes.json').then(x=>x.json())]);
  setData(i,r);
 }catch(e){ main().innerHTML='<div class="wrap lead"><h2>Hoppla</h2><p class="mute">Die Rezeptdaten konnten nicht geladen werden. Bitte neu laden.</p></div>'; return; }
 route();
 if(S.onb&&!location.hash.startsWith('#import')) openOnboarding();
 if(S.cook&&RBY[S.cook.rid]&&location.hash==='#kochen-kochmodus') openCook();
})();
if('serviceWorker' in navigator&&location.protocol==='https:'){ const had=!!navigator.serviceWorker.controller; let done=false; navigator.serviceWorker.addEventListener('controllerchange',()=>{ if(had&&!done){ done=true; location.reload(); } }); navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>r.update()).catch(()=>{}); }
window.addEventListener('resize',()=>{ if(area==='kochen'&&tab==='rezepte'){ clearTimeout(window.__rz); window.__rz=setTimeout(render,200); } });
