/* Macro Atlas : application statique et hors ligne. */
(()=>{'use strict';
const DATA=window.COURS_DATA||[];
const GLOSSARY=window.COURS_GLOSSARY||[];
const BY_ID=Object.fromEntries(DATA.map(p=>[p.id,p]));
const CHAPTERS=DATA.filter(p=>p.type==='chapter');
const POINTS=DATA.filter(p=>p.type==='point');
const ALL_SECTIONS=DATA.filter(p=>p.type==='section');
const MAIN=document.querySelector('#main'),NAV=document.querySelector('#chapter-nav');
const NAMES={home:'Vue d’ensemble',graphs:'Laboratoire de graphiques',glossary:'Lexique des variables',review:'Révisions & progression',exam:'Entraînement type examen'};
const THEMES_KEY='macro-atlas-theme-v1',PROGRESS_KEY='macro-atlas-mastered-v1';
const SIDEBAR_KEY='macro-atlas-sidebar-collapsed-v4';
let completed=new Set(readStore(PROGRESS_KEY,[]));let glossaryLimit=48,searchTerm='',glossaryFilter='',glossaryChapter='all',reviewIndex=0,reviewShow=false;
let current='home';
// The user, not the active route, decides which groups stay expanded.
const expandedChapters=new Set(),expandedSections=new Set();
let navigationInitialized=false;
function activeNavIds(){
 const m=current.match(/^(?:chapter|point):(\d+)(?:\.(\d+))?/);
 return m?{chapter:m[1],section:m[2]?m[1]+'.'+m[2]:null}:null;
}
function initialiseNavigation(){
 if(navigationInitialized)return;
 navigationInitialized=true;
 const focus=activeNavIds();
 if(focus){expandedChapters.add(focus.chapter);if(focus.section)expandedSections.add(focus.section)}
}

function readStore(key,fallback){try{let raw=localStorage.getItem(key);return raw?JSON.parse(raw):fallback}catch(e){return fallback}}
function store(key,val){try{localStorage.setItem(key,JSON.stringify(val))}catch(e){}}
function esc(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
/* ---------- Mise en forme du texte : mini-markdown + notation mathématique ---------- */
const GREEK='α-ωΑ-Ω';
const GK={α:'alpha',β:'beta',γ:'gamma',δ:'delta',ε:'varepsilon',ζ:'zeta',η:'eta',θ:'theta',ι:'iota',κ:'kappa',λ:'lambda',μ:'mu',ν:'nu',ξ:'xi',π:'pi',ρ:'rho',σ:'sigma',τ:'tau',υ:'upsilon',φ:'phi',χ:'chi',ψ:'psi',ω:'omega',Γ:'Gamma',Δ:'Delta',Θ:'Theta',Λ:'Lambda',Ξ:'Xi',Π:'Pi',Σ:'Sigma',Φ:'Phi',Ψ:'Psi',Ω:'Omega'};
const BASE='(?:[∆])?(?:[A-Za-z'+GREEK+'][\\u0303\\u0302\\u0304]?|[ỹî])';
const WORD='[A-Za-z]{2,4}[\\u0303]?(?=[_^\'′])';
const SCRIPT='(?:_(?:\\{[^}]*\\}|max|min|[A-Z]{2,4}(?![a-z])|[A-Za-z0-9∞'+GREEK+'][\\u0303]?)|\\^[−\\-]?(?:\\{[^}]*\\}|\\([^()]*\\)|[A-Za-z0-9*∞'+GREEK+'])|\\*(?!\\*)|[\'′](?=[_\\s.,;:)\\]|·×=+\\-−/^]|$))';
const ATOM_RE=new RegExp('(^|[^A-Za-z\\u00C0-\\u00FF'+GREEK+'\\\\_^{])((?:(?:['+GREEK+']{0,2}'+BASE+'|d(?=[A-Za-z][*_^\\\'′])'+BASE+'|'+WORD+')(?:'+SCRIPT+')+)+)','g');
const PAREN_POW_RE=/(\((?:[^()]|\([^()]*\))*\))\^(\{[^}]*\}|\([^()]*\)|[−-]?\d+)/g;
const POW_RE=/(^|[^0-9A-Za-z,.])(\d+(?:[,.]\d+)?)\^(\{[^}]*\}|\d+)/g;
const SUPU={'ᵃ':'a','ᵉ':'e','ᵈ':'d','ˢ':'s','ʳ':'r','⁰':'0','¹':'1','²':'2','⁷':'7'},SUBU={'ₜ':'t','ₙ':'n','₀':'0','₁':'1','₂':'2','₃':'3','₄':'4','₊':'+','₋':'-'};
const UNI_RE=/([A-Za-z\u0370-\u03FF\u0303′])([ᵃᵉᵈˢʳ⁰¹²⁷]+)?([ₜₙ₀-₄₊₋]+)?/g;
const MATH_SPLIT=/(\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\])/;
function normUni(s){return s.replace(UNI_RE,(m,b,sup,sub)=>{
 if(!sup&&!sub)return m;let r=b;
 if(sup){const x=[...sup].map(c=>SUPU[c]).join('');r+='^'+(x.length>1?'{'+x+'}':x)}
 if(sub){const x=[...sub].map(c=>SUBU[c]).join('');r+='_'+(x.length>1?'{'+x+'}':x)}
 return r})}
function toTex(t){
 t=t.replace(/_([A-Za-z])\u0303/g,'_{\\tilde{$1}}');
 t=t.replace(/\*\^\{/g,'^{\u0001').replace(/\^\*/g,'^{\u0001}').replace(/\*/g,'^{\u0001}');
 t=t.replace(/\^([−-]?)\(([^()]*)\)/g,'^{$1($2)}');
 t=t.replace(/([A-Za-z])\u0303/g,'\\tilde{$1}').replace(/([A-Za-z])\u0302/g,'\\hat{$1}').replace(/([A-Za-z])\u0304/g,'\\bar{$1}').replace(/ỹ/g,'\\tilde{y}').replace(/î/g,'\\hat{\\imath}').replace(/∞/g,'\\infty');
 t=t.replace(/[∆]/g,'Δ').replace(/[α-ωΑ-Ω]/g,c=>GK[c]?'\\'+GK[c]+' ':c);
 t=t.replace(/^([A-Za-z]{2,4})(?=[_^'′])/,'\\mathrm{$1}');
 t=t.replace(/_([A-Z]{2,4}|max|min)(?![A-Za-z])/g,'_{\\mathrm{$1}}').replace(/_(\d{2,})/g,'_{$1}');
 t=t.replace(/_\{([A-Z]{2,}|[a-z]{3,})\}/g,'_{\\mathrm{$1}}');
 t=t.replace(/′/g,"'").replace(/−/g,'-');
 return t.replace(/\u0001/g,'*');
}
function plainToTex(g){
 g=g.replace(ATOM_RE,(m,pre,tok)=>pre+toTex(tok));
 return g.replace(/×/g,'\\times ').replace(/·/g,'\\cdot ').replace(/−/g,'-').replace(/,/g,'{,}').replace(/[α-ωΑ-Ω]/g,c=>GK[c]?'\\'+GK[c]+' ':c);
}
function mapText(s,fn){return s.split(MATH_SPLIT).map((seg,i)=>i%2?seg:fn(seg)).join('')}
function pretty(s){
 let t=String(s??'');
 t=mapText(t,seg=>normUni(seg));
 t=mapText(t,seg=>seg.replace(PAREN_POW_RE,(m,a,b)=>{
  const e=b.replace(/^\{|\}$/g,'');
  return '\\('+plainToTex(a)+'^{'+plainToTex(e)+'}\\)';
 }));
 t=mapText(t,seg=>seg.replace(ATOM_RE,(m,pre,tok)=>pre+'\\('+toTex(tok)+'\\)'));
 t=mapText(t,seg=>seg
  .replace(POW_RE,(m,pre,a,b)=>pre+'\\('+plainToTex(a)+'^{'+plainToTex(b.replace(/^\{|\}$/g,''))+'}\\)'));
 return mapText(t,seg=>seg.replace(/([A-Za-z])\u0303/g,'\\(\\tilde{$1}\\)').replace(/ỹ/g,'\\(\\tilde{y}\\)'));
}
function mdInline(s){
 const keep=[];
 s=String(s??'').replace(/\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]/g,m=>{keep.push(m);return '\u0001'+(keep.length-1)+'\u0002'});
 s=esc(s);
 s=s.replace(/\*\*([^*][\s\S]*?)\*\*/g,'<strong>$1</strong>');
 s=s.replace(/(^|[\s(«“;>—:,])\*([^\s*](?:[^*\n]*?[^\s*])?)\*(?=$|[\s.,;:!?)»”&<—])/g,'$1<em>$2</em>');
 return s.replace(/\u0001(\d+)\u0002/g,(m,i)=>esc(keep[+i]));
}
function rich(s){return mdInline(pretty(s))}
function mdTable(rows){
 const cells=r=>r.trim().replace(/^\|/,'').replace(/\|\s*$/,'').split('|').map(c=>c.trim());
 let head=null,body=rows.slice();
 if(rows.length>1&&/^[\s|:\-]+$/.test(rows[1])){head=cells(rows[0]);body=rows.slice(2)}
 return '<div class="md-table-wrap"><table class="md-table">'+(head?'<thead><tr>'+head.map(c=>'<th>'+rich(c)+'</th>').join('')+'</tr></thead>':'')+'<tbody>'+body.map(r=>'<tr>'+cells(r).map(c=>'<td>'+rich(c)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
}
function md(src){
 const lines=String(src??'').replace(/\r/g,'').split('\n'),out=[],st=[];
 let para=[],tbl=[];
 const fp=()=>{if(para.length){out.push('<p>'+para.map(rich).join('<br>')+'</p>');para=[]}};
 const ft=()=>{if(tbl.length){out.push(mdTable(tbl));tbl=[]}};
 const fl=()=>{while(st.length)out.push('</li></'+st.pop().tag+'>')};
 for(const raw of lines){
  const line=raw.replace(/\s+$/,'');
  if(!line.trim()){fp();ft();fl();continue}
  if(/^\s*\|/.test(line)){fp();fl();tbl.push(line);continue}
  ft();
  const m=line.match(/^(\s*)(?:([-•]|\*(?!\*))\s+|(\d+)[.)]\s+)(.*)$/);
  if(m){
   fp();
   const ind=m[1].length,tag=m[3]?'ol':'ul',attr=tag==='ol'&&m[3]!=='1'?' start="'+m[3]+'"':'';
   while(st.length&&ind<st[st.length-1].ind)out.push('</li></'+st.pop().tag+'>');
   const top=st[st.length-1];
   if(top&&top.ind===ind&&top.tag===tag)out.push('</li><li>');
   else if(top&&top.ind===ind){out.push('</li></'+st.pop().tag+'>');st.push({ind,tag});out.push('<'+tag+attr+'><li>')}
   else{st.push({ind,tag});out.push('<'+tag+attr+'><li>')}
   out.push(rich(m[4]));continue;
  }
  if(st.length&&/^\s+/.test(line)){out.push('<br>'+rich(line.trim()));continue}
  fl();para.push(line.trim());
 }
 fp();ft();fl();
 return out.join('');
}
function teaser(p,max=210){
 let t=String(p.explanation||'').split(/\n\s*\n/).find(x=>x.trim())||'';
 t=t.replace(/^\s*(?:[-•*]|\d+[.)])\s+/gm,'').replace(/\n+/g,' ').replace(/\*\*/g,'').trim();
 if(t.length>max){
  let cut=t.lastIndexOf(' ',max);if(cut<60)cut=max;
  let head=t.slice(0,cut);
  const opens=(head.match(/\\\(/g)||[]).length,closes=(head.match(/\\\)/g)||[]).length;
  if(opens>closes){const e=t.indexOf('\\)',cut);head=e>0?t.slice(0,e+2):t}
  t=head.replace(/[\s,;:(]+$/,'')+'…';
 }
 return t;
}
const GRAPH_USE={},GRAPHS_BY_CH={};
DATA.forEach(p=>(p.graphs||[]).forEach(g=>{GRAPH_USE[g]=GRAPH_USE[g]||[];if(!GRAPH_USE[g].includes(p.id))GRAPH_USE[g].push(p.id)}));
Object.keys(GRAPH_USE).forEach(g=>{const c=GRAPH_USE[g][0].split('.')[0];(GRAPHS_BY_CH[c]=GRAPHS_BY_CH[c]||[]).push(g)});
let labChapter='1';
function normal(s){return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()}
function count(ch){return POINTS.filter(p=>p.id.startsWith(ch+'.')).length}
function done(ch){return POINTS.filter(p=>p.id.startsWith(ch+'.')&&completed.has(p.id)).length}
function nfmt(n){return n.toLocaleString('fr-CH')}
function percent(){return Math.round(completed.size/POINTS.length*100)}
function pointName(x){return esc(x.title.length>97?x.title.slice(0,94)+'…':x.title)}
function primaryGraph(ch){return ({1:'growth',2:'malthus',3:'solow_phase',4:'romer_ideas',5:'climate_sim',6:'moving_average',7:'is_lm',8:'wsps',9:'oada_cyc'})[ch]}
function closeSidebar(){document.querySelector('#sidebar').classList.remove('open');document.querySelector('#sidebar-overlay').classList.remove('visible')}
function compactRail(){
 const rail=document.querySelector('#chapter-rail');
 rail.innerHTML=`<button type="button" class="rail-home" data-go="home" aria-label="Vue d’ensemble" title="Vue d’ensemble"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 12 8-7 8 7v8H4z"/><path d="M10 20v-6h4v6"/></svg></button><span class="rail-rule" aria-hidden="true"></span><div class="rail-chapters">${CHAPTERS.map((ch,i)=>`<button type="button" class="rail-bubble" style="--rail-i:${i}" data-to="#chapitre-${ch.id}" aria-label="Chapitre ${ch.id} : ${esc(ch.title)}" title="Chapitre ${ch.id} · ${esc(ch.title)}"><span>${ch.id.padStart(2,'0')}</span></button>`).join('')}</div>`;
}
function updateRail(){
 document.querySelectorAll('.rail-bubble').forEach(b=>{
  const ch=b.dataset.to.slice('#chapitre-'.length);
  const active=current==='chapter:'+ch||current.startsWith('point:'+ch+'.');
  b.classList.toggle('active',active);
  if(active)b.setAttribute('aria-current','location');else b.removeAttribute('aria-current');
 });
 const home=document.querySelector('.rail-home');
 if(home){home.classList.toggle('active',current==='home');if(current==='home')home.setAttribute('aria-current','page');else home.removeAttribute('aria-current')}
}
function setSidebarCollapsed(collapsed,save=true){
 document.body.classList.toggle('sidebar-collapsed',!!collapsed);
 const button=document.querySelector('#toggle-sidebar');
 button.setAttribute('aria-expanded',String(!collapsed));
 button.setAttribute('aria-label',collapsed?'Déployer la navigation':'Réduire la navigation');
 button.setAttribute('title',collapsed?'Déployer la navigation':'Réduire la navigation');
 if(save)store(SIDEBAR_KEY,!!collapsed);
}

function link(to,label,cls='btn btn-outline'){return `<a class="${cls}" href="${to}" data-to="${to}">${label}</a>`}
function sectionOf(p){let parts=p.id.split('.');return BY_ID[parts[0]+'.'+parts[1]]||BY_ID[parts[0]]}
function getRoute(){let r=decodeURIComponent(location.hash.slice(1));if(r==='variables')return 'glossary';if(r==='graphiques')return 'graphs';if(r==='revision')return 'review';if(r==='entrainement')return 'exam';if(r.startsWith('chapitre-')){let n=r.slice(9);return BY_ID[n]?.type==='chapter'?'chapter:'+n:'home'}if(r.startsWith('point-')){let id=r.slice(6);return BY_ID[id]?'point:'+id:'home'}return 'home'}
function navRender(){
 initialiseNavigation();
 const terms=normal(searchTerm).trim();
 const oldScroll=NAV.scrollTop;
 const parts=[];
 CHAPTERS.forEach(ch=>{
  const n=ch.id,items=DATA.filter(p=>p.id.startsWith(n+'.'));
  const matches=terms?items.filter(p=>normal(p.id+' '+p.title+' '+p.explanation+' '+p.example).includes(terms)):items;
  const matchingChapter=!terms||normal(ch.title+' '+ch.id).includes(terms);
  if(terms&&!matches.length&&!matchingChapter)return;
  const open=terms.length>0||expandedChapters.has(n);
  const active=current==='chapter:'+n||current.startsWith('point:'+n+'.');
  parts.push(`<div class="chapter-group ${open?'open':''} ${active?'active':''}" data-chap-group="${n}">
   <div class="chapter-trigger">
    <span class="chapter-num">${n.padStart(2,'0')}</span>
    <button type="button" class="chapter-title" data-to="#chapitre-${n}" title="Voir le plan du chapitre ${n}">${esc(ch.title)}</button>
    <button type="button" class="chapter-chevron" data-toggle-chapter="${n}" aria-label="${open?'Replier':'Déplier'} le chapitre ${n}" aria-expanded="${open}" aria-controls="chapter-items-${n}"><span class="toggle-mark" aria-hidden="true"></span></button>
   </div><div class="chapter-children" id="chapter-items-${n}" ${open?'':'inert'}><div class="chapter-children-inner">`);
  const listed=new Set();
  ALL_SECTIONS.filter(s=>s.id.startsWith(n+'.')).forEach(section=>{
   const childAll=items.filter(p=>p.type==='point'&&p.id.startsWith(section.id+'.'));
   const shown=childAll.filter(p=>matchingChapter||!terms||matches.includes(p));
   if(terms&&!matchingChapter&&!shown.length&&!matches.includes(section))return;
   const sectionOpen=!!terms||expandedSections.has(section.id);
   parts.push(`<div class="nav-section ${sectionOpen?'open':''} ${current==='point:'+section.id||current.startsWith('point:'+section.id+'.')?'active-section':''}">
    <div class="nav-section-head"><button type="button" class="section-label" data-to="#point-${section.id}" title="Ouvrir la section ${section.id}"><span class="section-id">${esc(section.id)}</span> ${pointName(section)}</button>
    ${childAll.length?`<button type="button" class="section-chevron" data-toggle-section="${section.id}" aria-label="${sectionOpen?'Replier':'Déplier'} les points de la section ${section.id}" aria-expanded="${sectionOpen}" aria-controls="section-items-${section.id}"><span class="toggle-mark" aria-hidden="true"></span></button>`:''}</div>`);
   if(childAll.length){
    parts.push(`<div class="section-children" id="section-items-${section.id}" ${sectionOpen?'':'inert'}><div class="section-children-inner">`);
    shown.forEach(p=>{listed.add(p.id);parts.push(`<button type="button" class="point-link ${current==='point:'+p.id?'active':''}" data-to="#point-${p.id}" ${current==='point:'+p.id?'aria-current="page"':''}><span class="point-id">${esc(p.id)}</span><span class="point-link-title">${pointName(p)}</span>${completed.has(p.id)?'<span class="mini-check" aria-label="Maîtrisé">✓</span>':''}</button>`)});
    parts.push('</div></div>');
   }
   parts.push('</div>');
  });
  // Rare points without a numbered parent section.
  items.filter(p=>p.type==='point'&&!listed.has(p.id)&&!ALL_SECTIONS.some(s=>p.id.startsWith(s.id+'.'))&&(matchingChapter||!terms||matches.includes(p)))
   .forEach(p=>parts.push(`<button type="button" class="point-link ${current==='point:'+p.id?'active':''}" data-to="#point-${p.id}"><span class="point-id">${esc(p.id)}</span><span class="point-link-title">${pointName(p)}</span></button>`));
  parts.push('</div></div></div>');
 });
 NAV.innerHTML=parts.join('')||'<div class="nav-empty">Aucun résultat pour cette recherche.</div>';
 NAV.scrollTop=oldScroll;
 document.querySelector('#side-progress-bar').style.width=percent()+'%';
 document.querySelector('#side-progress-val').textContent=percent()+' %';
 updateRail();
 document.querySelectorAll('[data-go]').forEach(el=>el.classList.toggle('active',current===el.dataset.go));
 const foldButton=document.querySelector('#fold-all');
 if(foldButton){const any=expandedChapters.size>0;foldButton.textContent=any?'Tout replier':'Tout déplier';foldButton.setAttribute('aria-label',any?'Replier tous les chapitres et sections':'Déplier tous les chapitres et sections')}
}
function revealSelectedInSidebar(){
 const active=NAV.querySelector('.point-link.active')||NAV.querySelector('.nav-section.active-section > .nav-section-head .section-label')||NAV.querySelector('.chapter-group.active .chapter-trigger');
 if(!active)return;
 const viewport=NAV.getBoundingClientRect(),rect=active.getBoundingClientRect();
 if(rect.bottom>viewport.bottom-10)NAV.scrollTop+=rect.bottom-viewport.bottom+15;
 else if(rect.top<viewport.top+10)NAV.scrollTop-=viewport.top-rect.top+15;
}
function crumbs(type,p){let v=type==='home'?'Cours <span>/</span> Vue d’ensemble':type==='chapter'?`Cours <span>/</span> Chapitre ${p.id}`:type==='point'?`Chapitre ${p.id.split('.')[0]} <span>/</span> ${esc(p.id)} · ${pointName(p)}`:`Cours <span>/</span> ${esc(NAMES[type])}`;document.querySelector('#breadcrumb').innerHTML=v;document.title=(type==='point'?p.id+' · '+p.title:type==='chapter'?p.title:NAMES[type])+' | Macro Atlas'}
function hero(eyebrow,title,description,actions='',stats=''){return `<section class="hero"><div class="eyebrow">${eyebrow}</div><h1>${title}</h1><p>${description}</p>${actions?'<div class="hero-actions">'+actions+'</div>':''}${stats?'<div class="hero-stats">'+stats+'</div>':''}</section>`}
function home(){
return `<div class="home-page">
<section class="home-splash" aria-labelledby="home-title">
 <div class="home-aurora home-aurora-a" aria-hidden="true"></div><div class="home-aurora home-aurora-b" aria-hidden="true"></div>
 <div class="home-splash-content">
  <span class="home-kicker"><span class="home-kicker-dot"></span> ANALYSE ÉCONOMIQUE · MACROÉCONOMIE</span>
  <h1 id="home-title">La macroéconomie,<br><em>plus claire.</em></h1>
  <p>Comprends les grands mécanismes économiques, du long terme aux fluctuations. Un parcours simple, à ton rythme.</p>
  <div class="home-main-actions">${link('#chapitre-1','Commencer le cours <span aria-hidden="true">→</span>','btn home-start')}${link('#home-chapters','Voir les chapitres <span aria-hidden="true">↘</span>','btn home-see-chapters')}</div>
 </div>
 <div class="home-art" aria-hidden="true">
  <div class="home-art-orbit home-art-orbit-one"></div><div class="home-art-orbit home-art-orbit-two"></div>
  <div class="home-art-center"><svg viewBox="0 0 400 320" fill="none" xmlns="http://www.w3.org/2000/svg"><path class="home-art-grid" d="M20 76H380M20 126H380M20 176H380M20 226H380M78 45V282M158 45V282M238 45V282M318 45V282"/><path class="home-art-wave-back" d="M23 239C70 236 83 188 128 198S187 260 229 216S301 116 376 123"/><path class="home-art-wave" d="M22 225C69 220 79 165 128 173S188 220 227 170S304 77 377 86"/><circle class="home-art-node home-art-node-a" cx="128" cy="173" r="7"/><circle class="home-art-node home-art-node-b" cx="227" cy="170" r="7"/><circle class="home-art-node home-art-node-c" cx="318" cy="92" r="7"/></svg></div>
  <span class="home-art-spark home-art-spark-one"></span><span class="home-art-spark home-art-spark-two"></span><span class="home-art-spark home-art-spark-three"></span>
 </div>
</section>
<section class="home-directory" id="home-chapters" aria-labelledby="home-chapters-title">
 <div class="home-directory-heading"><div><span class="home-small-label">TON PARCOURS</span><h2 id="home-chapters-title">Explorer les 9 chapitres</h2></div><span class="home-directory-hint">Choisis un chapitre pour commencer.</span></div>
 <div class="home-directory-grid">${CHAPTERS.map((ch,i)=>`<a href="#chapitre-${ch.id}" data-to="#chapitre-${ch.id}" class="home-chapter-card" style="--card-i:${i}"><span class="home-chapter-id">${ch.id.padStart(2,'0')}</span><strong>${esc(ch.title)}</strong><span class="home-chapter-next" aria-hidden="true">↗</span></a>`).join('')}</div>
</section>
<div class="home-tools" aria-label="Outils de révision"><a href="#graphiques" data-to="#graphiques"><span class="home-tool-icon">⌁</span><span>Graphiques interactifs</span><span aria-hidden="true">↗</span></a><a href="#variables" data-to="#variables"><span class="home-tool-icon">ƒ</span><span>Lexique des variables</span><span aria-hidden="true">↗</span></a><a href="#revision" data-to="#revision"><span class="home-tool-icon">✓</span><span>Réviser le cours</span><span aria-hidden="true">↗</span></a><a href="#entrainement" data-to="#entrainement"><span class="home-tool-icon">✎</span><span>S’entraîner (QCM et exercices)</span><span aria-hidden="true">↗</span></a></div>
</div>`;
}
function chapterView(n){
 const ch=BY_ID[n],sections=ALL_SECTIONS.filter(s=>s.id.startsWith(n+'.')),pts=POINTS.filter(p=>p.id.startsWith(n+'.')),first=pts[0]||sections[0];
 const inCh=DATA.filter(p=>p.id.startsWith(n+'.'));
 const nF=inCh.reduce((s,p)=>s+(p.formulas||[]).length,0),nFig=inCh.reduce((s,p)=>s+(p.figs||[]).length,0),nG=new Set(inCh.flatMap(p=>p.graphs||[])).size,nP=inCh.reduce((s,p)=>s+(p.proofs||[]).length,0);
 const cards=sections.map(s=>{
  const kids=pts.filter(p=>p.id.startsWith(s.id+'.')),own=[s,...kids];
  const f=own.reduce((a,p)=>a+(p.formulas||[]).length,0),g=new Set(own.flatMap(p=>p.graphs||[])).size;
  const intro=s.explanation?teaser(s,230):kids.slice(0,4).map(k=>k.title).join(' · ');
  return `<article class="panel section-card"><div class="point-meta"><span class="chip blue">Section ${esc(s.id)}</span><span class="chip">${kids.length||1} point${kids.length>1?'s':''}</span>${f?`<span class="chip">${f} formule${f>1?'s':''}</span>`:''}${g?`<span class="chip">${g} graphique${g>1?'s':''}</span>`:''}</div><h3>${rich(s.title)}</h3><p class="subtle">${rich(intro)}</p><div style="margin-top:15px">${link('#point-'+s.id,'Explorer cette section →','btn btn-outline')}</div></article>`;
 }).join('');
 const intro=String(ch.explanation||'').split(/\n\s*\n/)[0];
 return hero(`CHAPITRE ${n} / 9`,rich(ch.title),rich(intro),link('#point-'+first.id,'Commencer le chapitre →','btn btn-primary')+`<button type="button" class="btn btn-ghost" data-lab-chapter="${n}" data-lab-nav="1">Tous les graphiques du chapitre</button>`,`<div class="hero-stat"><b>${pts.length}</b><span>Points</span></div><div class="hero-stat"><b>${nF}</b><span>Formules</span></div><div class="hero-stat"><b>${nG}</b><span>Graphiques</span></div><div class="hero-stat"><b>${nFig}</b><span>Schémas du cours</span></div><div class="hero-stat"><b>${done(n)}</b><span>Maîtrisés</span></div>`)+
`<div class="section-head"><div><div class="eyebrow">OBJECTIF</div><h2>Ce que tu dois comprendre</h2></div></div><section class="panel md-body" style="margin-top:0">${md(ch.explanation)}${ch.example?`<div class="info-strip" style="margin-top:17px"><strong>Exemple intuitif :</strong> ${rich(ch.example)}</div>`:''}</section>`+
`<div class="section-head"><div><div class="eyebrow">PLAN DÉTAILLÉ</div><h2>Les sections du chapitre</h2></div></div><div class="two-col equal">${cards}</div>`+
`<div class="section-head"><div><div class="eyebrow">SOUS-POINTS</div><h2>Parcourir chaque notion</h2><p>Choisis un sous-point pour accéder directement à son explication.</p></div></div><div class="chapter-index">${pts.map(p=>`<button class="index-item" data-to="#point-${p.id}"><span class="index-num">${esc(p.id)}</span><span><strong>${pointName(p)}</strong><small>${[(p.formulas||[]).length?'Formules':null,(p.proofs||[]).length?'Démonstration':null,(p.figs||[]).length?'Schémas':null,(p.graphs||[]).length?'Simulation':null,completed.has(p.id)?'✓ Maîtrisé':null].filter(Boolean).join(' · ')}</small></span></button>`).join('')}</div>`+
`<div class="section-head"><div><div class="eyebrow">SIMULATION DU CHAPITRE</div><h2>Explorer le mécanisme principal</h2></div></div>${window.GraphLab.html(primaryGraph(n))}`;
}
function fmCard(f){
 const vars=(f.vars||[]).length?`<div class="formula-vars"><h4>Que veut dire chaque lettre ?</h4><dl>${f.vars.map(v=>`<div><dt>\\(${esc(v[0])}\\)</dt><dd>${rich(v[1])}</dd></div>`).join('')}</dl></div>`:'';
 const eff=(f.effects||[]).length?`<div class="formula-effects"><h4>Si une variable exogène change, que se passe-t-il ?</h4><ul>${f.effects.map(e=>`<li>${rich(e)}</li>`).join('')}</ul></div>`:'';
 const ex=f.example?`<div class="formula-example"><strong>Exemple chiffré :</strong> ${rich(f.example)}</div>`:'';
 return `<div class="formula-card"><div class="formula-label">${rich(f.title)}</div><div class="math-display">\\[${esc(f.tex)}\\]</div><div class="formula-intuition"><strong>En clair :</strong> ${rich(f.intuition)}</div>${vars}${eff}${ex}</div>`;
}
function proofHtml(pr){
 return `<details class="proof" open><summary><span class="proof-tag">Démonstration</span><span class="proof-title">${rich(pr.title)}</span><span class="extra-arrow" aria-hidden="true">⌄</span></summary><ol class="proof-steps">${pr.steps.map(s=>`<li><div class="proof-text">${rich(s.text)}</div>${s.tex?`<div class="math-display">\\[${esc(s.tex)}\\]</div>`:''}</li>`).join('')}</ol></details>`;
}
function figHtml(fg){
 return `<figure class="course-fig"><button type="button" class="fig-zoom" data-zoom="${esc(fg.src)}" data-cap="${esc(fg.caption)}" aria-label="Agrandir le schéma : ${esc(fg.caption)}"><img src="${esc(fg.src)}" alt="${esc(fg.caption)}" loading="lazy"><span class="fig-zoom-hint" aria-hidden="true">Agrandir</span></button><figcaption><strong>${rich(fg.caption)}</strong>${fg.note?`<span>${rich(fg.note)}</span>`:''}</figcaption></figure>`;
}
function pointView(id){
 const p=BY_ID[id],ch=BY_ID[id.split('.')[0]],section=p.type==='point'?sectionOf(p):p;
 const peers=DATA.filter(x=>x.type==='point'),idx=peers.findIndex(x=>x.id===id);
 let previous=idx>0?peers[idx-1]:null,next=idx>=0&&idx<peers.length-1?peers[idx+1]:null;
 if(p.type==='section'){
  const firstChild=peers.find(x=>x.id.startsWith(id+'.'));
  if(firstChild)next=firstChild;
  previous=peers.slice().reverse().find(x=>DATA.indexOf(x)<DATA.indexOf(p))||null;
 }
 const masteryLabel=completed.has(id)?'✓ Point maîtrisé':'Marquer comme compris';
 const kids=p.type==='section'?POINTS.filter(x=>x.id.startsWith(id+'.')):[];
 const formulas=p.formulas||[],figs=p.figs||[],proofs=p.proofs||[],graphs=p.graphs||[],remember=p.remember||[];
 const answer=remember.length?`<ul class="remember-list">${remember.map(r=>`<li>${rich(r)}</li>`).join('')}</ul>`:`<p>${rich(teaser(p,320))}</p>`;
 return `<div class="lesson-page">
  <div class="lesson-header"><div class="lesson-kicker"><span class="lesson-number">${esc(p.id)}</span><span>Chapitre ${ch.id} · ${rich(ch.title)}</span></div>
   <h1 class="point-title">${rich(p.title)}</h1>
   <div class="lesson-toolbar"><span>Section ${esc(section.id)}</span><div class="lesson-toolbar-actions"><button type="button" class="lesson-master ${completed.has(id)?'is-mastered':''}" data-master="${id}">${masteryLabel}</button>${link('#chapitre-'+ch.id,'Voir le plan du chapitre','lesson-plan-link')}</div></div>
  </div>
  <div class="lesson-flow">
   ${p.explanation?`<section class="lesson-explanation" aria-labelledby="explanation-heading"><div class="lesson-section-heading"><span class="soft-symbol">✦</span><h2 id="explanation-heading">Comprendre l’idée</h2></div><div class="lesson-core md-body">${md(p.explanation)}</div></section>`:''}
   ${p.example?`<section class="lesson-example" aria-labelledby="example-heading"><h2 id="example-heading"><span class="example-symbol" aria-hidden="true">↳</span> Exemple concret</h2><div class="md-body">${md(p.example)}</div></section>`:''}
   ${(p.steps||[]).length?`<section class="lesson-main-section"><div class="lesson-section-heading"><span class="soft-symbol neutral-symbol">↗</span><h2>Le mécanisme, étape par étape</h2></div><ol class="mechanism-list">${p.steps.map(st=>`<li><span class="step-text">${rich(st)}</span></li>`).join('')}</ol></section>`:''}
   ${p.warning?`<div class="lesson-caution"><strong>À ne pas confondre :</strong> ${rich(p.warning)}</div>`:''}
   ${figs.length?`<section class="lesson-main-section figs-section"><div class="lesson-section-heading"><span class="soft-symbol neutral-symbol">▦</span><h2>Schémas du cours</h2></div><p class="section-supporting-text">Les graphiques du PDF, avec une lecture simple. Clique sur un schéma pour l’agrandir.</p><div class="fig-grid">${figs.map(figHtml).join('')}</div></section>`:''}
   ${formulas.length?`<section class="lesson-main-section formulas-section"><div class="lesson-section-heading"><span class="soft-symbol neutral-symbol">ƒ</span><h2>Les formules à connaître</h2></div><p class="section-supporting-text">Chaque formule est expliquée : ce que veulent dire les lettres, ce qui se passe quand une variable exogène change, et un exemple chiffré.</p><div class="formula-list">${formulas.map(fmCard).join('')}</div></section>`:''}
   ${proofs.length?`<section class="lesson-main-section proofs-section"><div class="lesson-section-heading"><span class="soft-symbol neutral-symbol">∴</span><h2>Les démonstrations, pas à pas</h2></div><p class="section-supporting-text">Chaque ligne se déduit de la précédente. Tu peux replier une démonstration une fois comprise.</p>${proofs.map(proofHtml).join('')}</section>`:''}
   ${graphs.length?`<section class="lesson-graph-section"><div class="lesson-section-heading"><span class="soft-symbol neutral-symbol">⌁</span><h2>Visualiser le mécanisme</h2></div><p class="section-supporting-text">Modifie les curseurs : les axes restent fixes, seules les courbes bougent. Les valeurs sont illustratives.</p>${graphs.map(g=>window.GraphLab.html(g)).join('')}</section>`:''}
   ${remember.length?`<section class="lesson-remember"><h2><span aria-hidden="true">★</span> À retenir</h2><ul class="remember-list">${remember.map(r=>`<li>${rich(r)}</li>`).join('')}</ul></section>`:''}
   ${kids.length?`<section class="lesson-main-section"><div class="lesson-section-heading"><span class="soft-symbol neutral-symbol">≡</span><h2>Dans cette section</h2></div><div class="chapter-index">${kids.map(k=>`<button class="index-item" data-to="#point-${k.id}"><span class="index-num">${esc(k.id)}</span><span><strong>${pointName(k)}</strong><small>${rich(teaser(k,120))}</small></span></button>`).join('')}</div></section>`:''}
   <section class="lesson-extras" aria-label="Compléments facultatifs"><div class="extras-title"><h2>Pour aller plus loin</h2><span>Compléments facultatifs</span></div>
    <details class="extra-detail"><summary><span class="extra-icon" aria-hidden="true">?</span><span>Tester ma compréhension<small>Une question rapide pour vérifier ce que tu retiens</small></span><span class="extra-arrow" aria-hidden="true">⌄</span></summary><div class="extra-body"><p class="self-check-question">Sans relire le texte : comment expliquerais-tu <strong>${rich(p.title)}</strong> à quelqu’un qui découvre ce sujet ?</p><details class="source-details self-check-answer"><summary>Voir une piste de réponse</summary><div class="source-content">${answer}</div></details></div></details>
   </section>
  </div>
  <nav class="point-bottom-nav" aria-label="Passer à un autre point">${previous?link('#point-'+previous.id,'← '+esc(previous.id)+' · Précédent','btn btn-outline'):link('#chapitre-'+ch.id,'← Plan du chapitre','btn btn-outline')}${next?link('#point-'+next.id,'Suivant · '+esc(next.id)+' →','btn btn-primary'):link('#revision','Terminer : révisions →','btn btn-primary')}</nav>
 </div>`;
}
function glossaryView(){let q=normal(glossaryFilter).trim(),filtered=GLOSSARY.filter(g=>(glossaryChapter==='all'||g.chapter===+glossaryChapter)&&(!q||normal(g.symbol+' '+g.name+' '+g.explanation+' '+g.formula).includes(q)));
return `<div class="point-meta"><span class="chip blue">LEXIQUE COMPLET</span><span class="chip">${GLOSSARY.length} entrées</span></div><h1 class="point-title">Toutes les variables du cours</h1><p class="point-lead">Un dictionnaire des symboles, notations, significations et formules utilisés dans les neuf chapitres. Les mêmes lettres peuvent avoir des significations différentes selon le modèle : la catégorie le précise.</p><div class="glossary-tools"><input id="glossary-search" class="wide-search" type="search" placeholder="Chercher une variable, une formule, une notion…" value="${esc(glossaryFilter)}"><select id="glossary-chapter" class="select" aria-label="Filtrer par chapitre"><option value="all">Tous les chapitres</option>${CHAPTERS.map(c=>`<option value="${c.id}" ${glossaryChapter===c.id?'selected':''}>Chapitre ${c.id} · ${esc(c.title)}</option>`).join('')}</select></div><p class="subtle" id="glossary-count" style="margin-bottom:16px">${filtered.length} variable${filtered.length>1?'s':''} affichée${filtered.length>1?'s':''}</p><div id="glossary-grid" class="glossary-grid">${glossaryCards(filtered.slice(0,glossaryLimit))}</div><div id="glossary-more">${glossaryMore(filtered.length)}</div>`;
}
function refreshGlossary(){const f=glossaryFiltered();document.querySelector('#glossary-grid').innerHTML=glossaryCards(f.slice(0,glossaryLimit));document.querySelector('#glossary-more').innerHTML=glossaryMore(f.length);document.querySelector('#glossary-count').textContent=f.length+' variable'+(f.length>1?'s':'')+' affichée'+(f.length>1?'s':'')+(f.length>glossaryLimit?' (les '+glossaryLimit+' premières)':'');typeset()}
function glossaryMore(total){return total>glossaryLimit?`<button type="button" class="btn btn-outline" data-action="gloss-more" style="margin:18px auto 0;display:block">Afficher plus (${total-glossaryLimit} restantes)</button>`:''}
function glossaryFiltered(){const q=normal(glossaryFilter).trim();return GLOSSARY.filter(g=>(glossaryChapter==='all'||g.chapter===+glossaryChapter)&&(!q||normal(g.symbol+' '+g.name+' '+g.explanation).includes(q)))}
function glossaryCards(xs){return xs.length?xs.map(g=>`<article class="glossary-card"><div class="glossary-head"><span class="glossary-symbol">\\(${esc(g.symbol)}\\)</span><span><strong>${rich(g.name)}</strong><small>Chapitre ${g.chapter}</small></span></div><p>${rich(g.explanation)}</p><div class="glossary-formula">\\(${esc(g.formula)}\\)</div></article>`).join(''):'<div class="empty-state"><strong>Pas de correspondance</strong>Essaie une autre notation ou un autre chapitre.</div>'}
function labView(){
 const ids=GRAPHS_BY_CH[labChapter]||[];
 return `<div class="point-meta"><span class="chip blue">LABORATOIRE</span><span class="chip">${Object.keys(window.GraphLab.defs).length} modèles interactifs</span></div><h1 class="point-title">Comprendre les modèles en les manipulant</h1><p class="point-lead">Chaque courbe réagit immédiatement à tes choix. Observe les intersections, les déplacements et la différence entre un effet temporaire sur le niveau et un effet durable sur la croissance.</p><div class="info-strip"><strong>Mode d’emploi :</strong> déplace les curseurs sous chaque graphique, puis lis l’interprétation qui se met à jour. Les axes restent fixes : seules les courbes et les points bougent. Les nombres sont illustratifs : il ne s’agit pas de données historiques.</div><div class="lab-tabs" role="tablist" aria-label="Choisir un chapitre">${CHAPTERS.map(ch=>`<button type="button" role="tab" aria-selected="${ch.id===labChapter}" class="lab-tab ${ch.id===labChapter?'active':''}" data-lab-chapter="${ch.id}"><b>${ch.id}</b><small>${(GRAPHS_BY_CH[ch.id]||[]).length} graphiques</small></button>`).join('')}</div><h2 class="lab-chapter-title">Chapitre ${labChapter} · ${rich(BY_ID[labChapter].title)}</h2>${ids.map(g=>`<div id="lab-${g}" class="lab-anchor"><div class="lab-uses">Utilisé dans : ${GRAPH_USE[g].map(id=>`<a href="#point-${id}" data-to="#point-${id}">${esc(id)}</a>`).join(', ')}</div>${window.GraphLab.html(g)}</div>`).join('')||'<div class="empty-state">Aucun graphique pour ce chapitre.</div>'}`;
}
function reviewView(){let flash=POINTS[reviewIndex%POINTS.length],finished=POINTS.filter(p=>completed.has(p.id)).length;
return `<div class="point-meta"><span class="chip blue">RÉVISER</span><span class="chip">Cartes de compréhension</span></div><h1 class="point-title">Révisions et progression</h1><p class="point-lead">Teste-toi point par point. Essaie d’expliquer l’idée avant de révéler la réponse, puis valide ce que tu maîtrises. Ta progression est conservée uniquement dans ton navigateur.</p><div class="info-strip"><strong>Envie de t’entraîner comme à l’examen ?</strong> La section <a href="#entrainement" data-to="#entrainement">Entraînement type examen</a> propose des QCM et des exercices corrigés.</div><div class="review-stats"><div class="stat-card"><strong>${finished}</strong><span>Points maîtrisés</span></div><div class="stat-card"><strong>${POINTS.length-finished}</strong><span>Points à revoir</span></div><div class="stat-card"><strong>${percent()} %</strong><span>Progression totale</span></div></div><div class="panel"><div class="section-head" style="margin:0 0 12px"><div><h2>Choisir un chapitre à réviser</h2></div></div><div class="glossary-tools"><select id="review-chapter" class="select"><option value="all">Tout le cours</option>${CHAPTERS.map(ch=>`<option value="${ch.id}">Chapitre ${ch.id} · ${esc(ch.title)}</option>`).join('')}</select><button class="btn btn-outline" data-action="review-unmastered">Uniquement les points à revoir</button></div><div class="flashcard"><div class="eyebrow">CARTE DE RÉVISION <span id="flash-counter">${reviewIndex+1}</span></div><p id="flash-id" class="subtle">Point ${flash.id} · Chapitre ${flash.id.split('.')[0]}</p><div class="prompt" id="flash-prompt">Explique simplement : ${rich(flash.title)}</div><div class="flash-actions"><button class="btn btn-primary" data-action="flash-reveal" id="flash-reveal">Voir la réponse</button><button class="btn btn-outline" data-action="flash-next">Question suivante →</button></div><div id="flash-answer"></div></div></div><div class="section-head"><div><h2>Progression par chapitre</h2></div></div><div class="cards-grid">${CHAPTERS.map(ch=>`<article class="topic-card"><h3>${esc(ch.title)}</h3><p>${done(ch.id)} points maîtrisés sur ${count(ch.id)}.</p><div class="progress-track" style="background:var(--line)"><span style="width:${100*done(ch.id)/count(ch.id)}%"></span></div>${link('#chapitre-'+ch.id,'Ouvrir ce chapitre →','btn btn-outline')}</article>`).join('')}</div>`;
}
function updateFlash(){const filter=document.querySelector('#review-chapter')?.value||'all',unmastered=window.__onlyUnmastered===true;let deck=POINTS.filter(p=>(filter==='all'||p.id.startsWith(filter+'.'))&&(!unmastered||!completed.has(p.id)));if(!deck.length){document.querySelector('.flashcard').innerHTML='<div class="empty-state">Tous les points de cette sélection sont maîtrisés. Tu peux changer de filtre.</div>';return}
let flash=deck[reviewIndex%deck.length];document.querySelector('#flash-counter').textContent=(reviewIndex%deck.length+1)+' / '+deck.length;document.querySelector('#flash-id').textContent='Point '+flash.id+' · Chapitre '+flash.id.split('.')[0];document.querySelector('#flash-prompt').innerHTML='Explique simplement : '+rich(flash.title);document.querySelector('#flash-answer').innerHTML=reviewShow?`<div class="flash-answer"><strong>Réponse :</strong><div class="md-body">${md(flash.explanation)}</div>${flash.example?`<div class="md-body"><strong>Exemple :</strong> ${md(flash.example)}</div>`:''}${(flash.formulas||[]).slice(0,3).map(f=>`<div class="math-display">\\[${esc(f.tex)}\\]</div>`).join('')}${(flash.remember||[]).length?`<ul class="remember-list">${flash.remember.map(r=>`<li>${rich(r)}</li>`).join('')}</ul>`:''}<button class="btn btn-teal" data-master="${flash.id}">${completed.has(flash.id)?'✓ Maîtrisé : annuler':'✓ Je maîtrise ce point'}</button> ${link('#point-'+flash.id,'Revoir le cours','btn btn-outline')}</div>`:'';document.querySelector('#flash-reveal').textContent=reviewShow?'Masquer la réponse':'Voir la réponse';if(reviewShow)typeset()}
function typeset(){if(!window.MathJax)return;let mj=window.MathJax;let func=()=>{if(mj.typesetPromise)mj.typesetPromise([MAIN]).catch(e=>console.warn('Formule',e))};if(mj.startup&&mj.startup.promise)mj.startup.promise.then(func).catch(()=>{});else func()}
function render(){window.GraphLab.dispose?.(MAIN);current=getRoute();const [route,arg]=current.split(':');let page=null;
try {if(route==='home'){MAIN.innerHTML=home();crumbs('home')}else if(route==='chapter'){MAIN.innerHTML=chapterView(arg);crumbs('chapter',BY_ID[arg])}else if(route==='point'){MAIN.innerHTML=pointView(arg);crumbs('point',BY_ID[arg])}else if(route==='glossary'){MAIN.innerHTML=glossaryView();crumbs('glossary')}else if(route==='graphs'){MAIN.innerHTML=labView();crumbs('graphs')}else if(route==='review'){MAIN.innerHTML=reviewView();crumbs('review');updateFlash()}else if(route==='exam'){MAIN.innerHTML=window.ExamUI?window.ExamUI.view():'<section class="panel"><h2>Entraînement indisponible</h2><p>Les fichiers exam.js et data/exam-bank.js sont introuvables.</p></section>';crumbs('exam')}else{MAIN.innerHTML=home();crumbs('home')}
 navRender();revealSelectedInSidebar();window.GraphLab.init(MAIN);typeset();window.scrollTo({top:0,behavior:'instant'});closeSidebar();
 MAIN.classList.remove('view-enter');void MAIN.offsetWidth;MAIN.classList.add('view-enter');
}catch(e){console.error(e);MAIN.innerHTML='<section class="panel"><h2>Problème d’affichage</h2><p>Une partie du cours n’a pas été chargée. Vérifie que tous les fichiers sont restés dans leurs dossiers.</p></section>'}}
function go(to){
 const m=to.match(/^#(?:point|chapitre)-(\d+)(?:\.(\d+))?/);
 if(m){expandedChapters.add(m[1]);if(m[2])expandedSections.add(m[1]+'.'+m[2])}
 if(location.hash===to){render()}else{location.hash=to}
}
function openLightbox(src,cap){
 let box=document.querySelector('#lightbox');
 if(!box){box=document.createElement('div');box.id='lightbox';box.className='lightbox';box.setAttribute('role','dialog');box.setAttribute('aria-label','Schéma agrandi');box.innerHTML='<button type="button" class="lightbox-close" aria-label="Fermer">×</button><figure><img alt=""><figcaption></figcaption></figure>';document.body.appendChild(box);box.addEventListener('click',()=>box.classList.remove('open'))}
 const img=box.querySelector('img');img.src=src;img.alt=cap||'';box.querySelector('figcaption').textContent=cap||'';box.classList.add('open');
}
function handleClick(e){
let zoom=e.target.closest('[data-zoom]');if(zoom){openLightbox(zoom.dataset.zoom,zoom.dataset.cap);return}
let labTab=e.target.closest('[data-lab-chapter]');if(labTab){labChapter=labTab.dataset.labChapter;if(labTab.dataset.labNav&&current!=='graphs'){location.hash='#graphiques'}else render();return}
let sc=e.target.closest('[data-scroll-to]');if(sc){document.getElementById(sc.dataset.scrollTo)?.scrollIntoView({behavior:'smooth',block:'start'});return}
let togg=e.target.closest('[data-toggle-chapter]');if(togg){let n=togg.dataset.toggleChapter;if(expandedChapters.has(n))expandedChapters.delete(n);else expandedChapters.add(n);navRender();return}
let sectionToggle=e.target.closest('[data-toggle-section]');if(sectionToggle){const n=sectionToggle.dataset.toggleSection;if(expandedSections.has(n))expandedSections.delete(n);else expandedSections.add(n);navRender();return}
if(e.target.closest('#fold-all')){if(expandedChapters.size){expandedChapters.clear();expandedSections.clear()}else{CHAPTERS.forEach(ch=>expandedChapters.add(ch.id));ALL_SECTIONS.forEach(s=>expandedSections.add(s.id))}navRender();return}
let a=e.target.closest('[data-to]');if(a){e.preventDefault();let target=a.dataset.to||'#accueil';if(target==='#home-chapters'){document.querySelector('#home-chapters')?.scrollIntoView({behavior:'smooth',block:'start'});return}if(target==='home')target='#accueil';if(target==='graphs')target='#graphiques';if(target==='glossary')target='#variables';if(target==='review')target='#revision';if(target==='exam')target='#entrainement';go(target);return}
let master=e.target.closest('[data-master]');if(master){let id=master.dataset.master;if(completed.has(id))completed.delete(id);else completed.add(id);store(PROGRESS_KEY,[...completed]);if(current==='review'){render()}else{
  navRender();
  const btn=MAIN.querySelector('.lesson-master');
  if(btn&&btn.dataset.master===id){const learned=completed.has(id);btn.classList.toggle('is-mastered',learned);btn.textContent=learned?'✓ Point maîtrisé':'Marquer comme compris'}
 }return}
let goName=e.target.closest('[data-go]');if(goName){go(({home:'#accueil',graphs:'#graphiques',glossary:'#variables',review:'#revision',exam:'#entrainement'})[goName.dataset.go]);return}
let action=e.target.closest('[data-action]');if(action){if(action.dataset.action==='gloss-more'){glossaryLimit+=96;refreshGlossary()}else if(action.dataset.action==='flash-reveal'){reviewShow=!reviewShow;updateFlash()}else if(action.dataset.action==='flash-next'){reviewIndex++;reviewShow=false;updateFlash()}else if(action.dataset.action==='review-unmastered'){window.__onlyUnmastered=!window.__onlyUnmastered;action.classList.toggle('btn-teal',window.__onlyUnmastered);reviewIndex=0;reviewShow=false;updateFlash()}return}
if(e.target.closest('[data-close-sidebar]'))closeSidebar();}
window.MacroAtlasAPI={md,rich,esc,BY_ID,CHAPTERS,readStore,store,typeset,go};
function setup(){if(DATA.length<180){MAIN.innerHTML='<div class="panel"><h2>Les chapitres n’ont pas été trouvés</h2><p>Conserve index.html, data/, graphs.js et script.js dans leur emplacement.</p></div>';return}
if(readStore(THEMES_KEY,'light')==='dark')document.body.classList.add('dark');compactRail();setSidebarCollapsed(readStore(SIDEBAR_KEY,false),false);document.querySelector('#toggle-sidebar').addEventListener('click',()=>setSidebarCollapsed(!document.body.classList.contains('sidebar-collapsed')));document.querySelector('#theme-btn').addEventListener('click',()=>{let dark=document.body.classList.toggle('dark');store(THEMES_KEY,dark?'dark':'light');render()});
document.addEventListener('click',handleClick);document.querySelector('#open-menu').addEventListener('click',()=>{document.querySelector('#sidebar').classList.add('open');document.querySelector('#sidebar-overlay').classList.add('visible')});
document.querySelector('#nav-search').addEventListener('input',e=>{searchTerm=e.target.value;navRender()});document.querySelector('#nav-search').addEventListener('keydown',e=>{if(e.key==='Enter'){let first=NAV.querySelector('.point-link');if(first)go(first.dataset.to)}});
document.addEventListener('keydown',e=>{if(e.key==='/'&&!/input|textarea/i.test(document.activeElement.tagName)){e.preventDefault();document.querySelector('#nav-search').focus()}if(e.key==='Escape'){closeSidebar();document.querySelector('#lightbox')?.classList.remove('open')}});
document.addEventListener('input',e=>{if(e.target.id==='glossary-search'){glossaryFilter=e.target.value;glossaryLimit=48;refreshGlossary()}});
document.addEventListener('change',e=>{if(e.target.id==='glossary-chapter'){glossaryChapter=e.target.value;glossaryLimit=48;let focus=glossaryFilter;MAIN.innerHTML=glossaryView();document.querySelector('#glossary-search').focus();document.querySelector('#glossary-search').setSelectionRange(focus.length,focus.length);typeset()}if(e.target.id==='review-chapter'){reviewIndex=0;reviewShow=false;updateFlash()}});
window.addEventListener('hashchange',()=>{
 const route=getRoute();const m=route.match(/^(?:chapter|point):(\d+)(?:\.(\d+))?/);
 if(m){expandedChapters.add(m[1]);if(m[2])expandedSections.add(m[1]+'.'+m[2])}
 render();
});render()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();
