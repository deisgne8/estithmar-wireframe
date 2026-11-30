const D=window.WIREFRAME_DATA;
// Present page content separately from the retained editorial source model.
Object.assign(D.pages.find(p=>p.id==='ir'),{eyebrow:'Investor Centre',description:'Shareholder information, financial reporting and corporate disclosures.'});
Object.assign(D.pages.find(p=>p.id==='news-story'),{title:'News & insights',eyebrow:'Newsroom',headline:'Stories from across\nthe group.',description:'News, perspectives and developments across Estithmar Holding.'});
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const slug=s=>s.toLowerCase().replace(/&/g,'').replace(/[^\p{L}\p{N}]+/gu,'-').replace(/^-|-$/g,'');
const state={menu:false,page:'home',story:'insight-1',newsGroup:'All groups',newsTopic:'All topics',newsYear:'All years'};
const mainIds=['home','about','groups','impact','ir','news','careers','procurement','contact'];
const sampleNews=D.news;
const docs=[...new Set([...D.pages.flatMap(p=>p.sections.filter(s=>s.kind==='downloads').flatMap(s=>s.items)),...D.reports.map(r=>r.title)])];
// Shared thin-line icon family, matching the supplied arrow reference.
function arrow(direction='right'){
 const paths={right:'M4 12H20M12 4L20 12L12 20',external:'M5 19L19 5M5 5H19V19',down:'M12 4V20M4 12L12 20L20 12',chevron:'M5 8L12 15L19 8'};
 return `<svg class="arrow-icon arrow-${direction}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true" focusable="false"><path d="${paths[direction]||paths.right}"/></svg>`;
}
function iconLabel(label,fallback=''){
 const text=String(label??'');
 const match=text.match(/\s*([→↗↓])\s*$/);
 const direction=match?({'→':'right','↗':'external','↓':'down'}[match[1]]):fallback;
 return esc(match?text.slice(0,match.index):text)+(direction?arrow(direction):'');
}
const link=(id,label,cls='')=>`<a class="${cls}" href="#${esc(id.startsWith('news-story/')&&!id.includes('?')?id+'?story='+state.story:id)}">${iconLabel(label,cls.split(' ').includes('button')?'right':'')}</a>`;
function action(c,cls='button'){
 let label=iconLabel(c.label||c.title,c.url||c.externalKey?'external':c.action==='download'?'down':'right');
 if(c.to)return link(c.to,c.label||c.title,cls);
 if(c.url)return `<a class="${cls}" href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">${label}</a>`;
 if(c.externalKey){const x=D.external[c.externalKey];if(x?.url)return `<a class="${cls}" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${label}</a>`;return `<button class="${cls}" data-external-key="${esc(c.externalKey)}">${label}</button>`;}
 return `<button class="${cls}" data-action="${esc(c.action||'content')}" data-title="${esc(c.title)}">${label}</button>`;
}
const media=(label,cls='')=>`<div class="media ${cls}" role="img" aria-label="${esc(label)}"><svg class="image-placeholder" viewBox="0 0 96 96" fill="none" aria-hidden="true" focusable="false"><rect x="13" y="16" width="70" height="64" rx="16" fill="currentColor" fill-opacity=".12"/><rect x="13" y="16" width="70" height="64" rx="16" stroke="currentColor" stroke-width="2.7"/><circle cx="36" cy="35" r="5.5" stroke="currentColor" stroke-width="2.7"/><path d="M15 68L29 54Q32 51 35 54L42 61L57 45Q61 41 65 45L81 64" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`;
function card(c,i=0,visual=false){
 const interactive=c.to||c.url||c.externalKey||c.action;
 return `<article class="card">${visual?media(c.title,'card-media'):''}<div class="card-copy"><h3>${esc(c.title)}</h3>${c.description?`<p>${esc(c.description)}</p>`:''}${interactive?action({...c,label:c.to?'Explore →':c.url?'Explore website':c.externalKey?'Continue':c.action==='download'?'View document':'View details'},'text-link'):''}</div></article>`;
}
function cards(items,visual=false){return `<div class="grid cards-${Math.min(items.length,3)}">${items.map((c,i)=>card(c,i,visual)).join('')}</div>`;}
function header(){return websiteHeader();}
function footer(){return footerV7();}
function sectionBody(s,p){
 const enhanced=sectionV7(s,p);if(enhanced!==null)return enhanced;
 const items=s.items;
 switch(s.kind){
 case 'cards': case 'portfolio': return cards(items,s.kind==='portfolio');
 case 'groupcards':return `<div class="group-grid">${items.map((c,i)=>`<a href="#${c.to}" class="group-card"><span class="card-number">0${i+1}</span><div class="group-art" aria-hidden="true"><i></i><i></i><i></i></div><h3>${esc(c.title)}</h3><p>${esc(c.description)}</p><span class="group-arrow">Explore group ${arrow('right')}</span></a>`).join('')}</div>`;
 case 'stats':return `<div class="stats">${items.map(t=>`<div><strong>${esc(t.value)}</strong><span>${esc(t.label)}</span>${t.note?`<small>${esc(t.note)}</small>`:''}</div>`).join('')}</div>`;
 case 'split':return `<div class="split">${media(s.title)}<div>${items.map(c=>`<h3>${esc(c.title)}</h3><p>${esc(c.description)}</p>${c.to?action({...c,title:'Explore more'},'button secondary'):''}`).join('')}</div></div>`;
 case 'cta':return `<div class="cta-panel"><div><span class="eyebrow">YOUR NEXT STEP</span><h3>${esc(s.title)}</h3>${s.desc?`<p>${esc(s.desc)}</p>`:''}</div><div class="actions">${items.map(c=>action(c,'button')).join('')}</div></div>`;
 case 'presence':return `<div class="presence"><div class="presence-visual" role="img" aria-label="Schematic illustration of international presence"><svg viewBox="0 0 700 280" aria-hidden="true"><path d="M20 80L100 30L190 65L230 130L170 175L80 150Z M210 185L260 165L290 205L255 270Z M330 80L390 55L440 90L420 140L350 135Z M365 150L430 145L465 195L425 260L390 230Z M455 80L530 25L680 65L655 130L580 170L480 140Z M580 215L640 195L680 235L640 265Z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="455" cy="137" r="7"/><circle cx="423" cy="126" r="5"/><circle cx="405" cy="120" r="5"/><circle cx="495" cy="113" r="5"/></svg></div><div class="presence-controls"><label>Region<select id="region-select">${Object.keys(D.regions).map(r=>`<option>${esc(r)}</option>`).join('')}</select></label><div id="presence-result" aria-live="polite">${regionContent('All regions')}</div>${link('groups','Explore our groups →','text-link')}</div></div>`;
 case 'highlights':return cards(items,true);
 case 'timeline':return `<ol class="timeline">${items.map(t=>`<li><strong>${esc(t.year)}</strong><h3>${esc(t.title)}</h3><p>${esc(t.description)}</p></li>`).join('')}</ol>`;
 case 'flow':return `<ol class="flow">${items.map((t,i)=>`<li><span>0${i+1}</span><h3>${esc(t.title)}</h3><p>${esc(t.description)}</p></li>`).join('')}</ol>`;
 case 'people':return `<div class="grid cards-${Math.min(items.length,3)}">${items.map(t=>`<article class="person">${media(t.title,'portrait')}<h3>${esc(t.title)}</h3><p>${esc(t.description)}</p>${t.classification?`<p class="profile-meta">${esc(t.classification)}</p>`:''}${t.function?`<p class="profile-meta">${esc(t.function)}</p>`:''}<button class="text-link" data-action="profile" data-title="${esc(t.title)}">Explore profile ${arrow('right')}</button></article>`).join('')}</div>`;
 case 'org':return `<div class="org-parent">Estithmar Holding</div><div class="org-line"></div><div class="org-groups">${items.map(c=>link(c.to,c.title)).join('')}</div><p class="small-text">Explore a group to view its businesses and external entities.</p>`;
 case 'downloads':return `<div class="download-list">${items.map(t=>{const d=D.documents[t];return `<button data-action="download" data-title="${esc(t)}"><span class="document-icon" aria-hidden="true"><svg viewBox="0 0 24 28" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M4 1H15L21 7V27H4Z M15 1V8H21 M8 14H17 M8 18H17 M8 22H14"/></svg></span><span><strong>${esc(d?.title||t)}</strong>${D.documentDescriptions[t]?`<small>${esc(D.documentDescriptions[t])}</small>`:''}</span>${arrow(d?'external':'right')}</button>`;}).join('')}</div>`;
 case 'projects':return `<div class="grid cards-${Math.min(items.length,3)}">${items.map(c=>`<article class="project">${media(c.title,'project-media')}<h3>${esc(c.title)}</h3><p>${esc(c.description)}</p><button class="text-link" data-action="case-study" data-title="${esc(c.title)}">Read the story ${arrow('right')}</button></article>`).join('')}</div>`;
 case 'handoff':return `<div class="handoff"><span class="eyebrow">EXTERNAL JOURNEY</span><h3>The Investor Centre is managed by the IR Partner.</h3><p>${esc(s.desc)}</p>${action({title:'Open IR microsite',externalKey:'ir'})}<small>Destination URL pending partner confirmation.</small></div>`;
 case 'calendar':return `<div class="calendar-cards">${items.map(t=>`<article class="card"><h3>${esc(t.title)}</h3><p>${esc(t.description)}</p>${action({...t,label:'Explore information'},'text-link')}</article>`).join('')}</div>`;
 case 'faq':return `<div class="faq">${items.map(c=>`<details><summary>${esc(c.title)}<span>+</span></summary><p>${esc(c.description)}</p></details>`).join('')}</div>`;
 case 'news':return `<div class="filters"><label>Business group<select id="news-group">${['All groups',...D.groups.map(g=>g.title)].map(t=>`<option ${state.newsGroup===t?'selected':''}>${esc(t)}</option>`).join('')}</select></label><label>Topic<select id="news-topic">${['All topics',...new Set(sampleNews.map(n=>n.topic))].map(t=>`<option ${state.newsTopic===t?'selected':''}>${esc(t)}</option>`).join('')}</select></label><label>Year<select id="news-year">${['All years',...new Set(sampleNews.map(n=>n.year))].map(t=>`<option ${state.newsYear===t?'selected':''}>${esc(t)}</option>`).join('')}</select></label><button class="text-link" data-reset-news>Reset filters</button></div><div id="news-results" aria-live="polite">${newsResults()}</div>`;
 case 'social':return `<div class="social-placeholder"><span>Optional social content area</span><p>Approved accounts, editorial selection and embed consent required.</p>${['LinkedIn','YouTube','X'].map(t=>`<button class="button secondary" data-action="social" data-title="${t}">${esc(t)} ${arrow('external')}</button>`).join('')}</div>`;
 case 'article':{const n=currentStory();return `<div class="article-body"><div class="article-meta"><time datetime="${n.date}">${formatDate(n.date)}</time><span class="eyebrow">${esc(n.topic)}</span></div><p class="lead">${esc(n.lead)}</p>${n.body.map(t=>`<p>${esc(t)}</p>`).join('')}${n.url?action({title:'Read full announcement',url:n.url},'button secondary'):''}<h3>Explore the wider story</h3><p>Discover the related business and the capabilities behind this theme.</p>${link(n.route,'Explore related business →','button secondary')}<div class="article-sharing"><button class="text-link" data-copy-link>Copy article link ${arrow('external')}</button><span id="copy-status" role="status"></span></div></div>`;}
 case 'career-groups':return `<div class="grid cards-3">${items.map(c=>`<article class="card"><h3>${esc(c.title)}</h3><p>${esc(c.description)}</p>${action({title:'View opportunities',externalKey:'careers'},'text-link')}</article>`).join('')}</div>`;
 case 'career-portal':return `<div class="handoff"><span class="eyebrow">CAREERS PORTAL ↗</span><h3>Find your next opportunity.</h3><p>Current vacancies, role requirements and applications are managed on the careers portal.</p>${action({title:'Explore open roles',externalKey:'careers'})}</div>`;
 case 'supplier-portal':return `<div class="grid cards-2"><div class="handoff"><h3>New supplier?</h3><p>Begin the vendor registration process.</p>${action({title:'Start registration',externalKey:'supplier-register'})}</div><div class="handoff"><h3>Already registered?</h3><p>Access your existing supplier account.</p>${action({title:'Supplier sign in',externalKey:'supplier-login'})}</div></div>`;
 case 'intents':return `<div class="intent-grid">${items.map(c=>`<button data-intent="${esc(c.title)}"><h3>${esc(c.title)}</h3><p>${esc(c.description)}</p><span>Choose this route ${arrow('right')}</span></button>`).join('')}</div>`;
 case 'offices':return `<div class="split">${media('Headquarters location')}<div class="office-details"><h3>Qatar headquarters</h3><p>The Eighteen Tower, Building 230<br>Street 303, Zone 69<br>Lusail City, Qatar · P.O. Box 3988</p><p><a href="tel:+97444292200">+974 4429 2200</a><br><a href="mailto:info@estithmarholding.com">info@estithmarholding.com</a></p><a class="text-link" href="https://www.google.com/maps/search/?api=1&query=The+Eighteen+Tower+Lusail+Qatar" target="_blank" rel="noopener noreferrer">Map & directions ${arrow('external')}</a><hr><h3>Investor Relations</h3><p><a href="mailto:investor.relations@estithmarholding.com">investor.relations@estithmarholding.com</a><br><a href="tel:+97444292200">+974 4429 2200</a></p></div></div>`;
 case 'contact-form':return `<form id="contact-form" class="contact-form"><div class="form-intro"><span class="eyebrow">ENQUIRY</span><h3>Reach the right team.</h3><p>Choose a department and tell us how we can help.</p><div class="routing-message" id="routing-message" aria-live="polite"></div></div><div class="form-fields"><label class="full">Who is your message for?<select name="intent" id="form-intent">${['General','Investor Relations','Procurement','Press','Careers','Government & regulator'].map(t=>`<option>${esc(t)}</option>`).join('')}</select></label><label>Your name<input required name="name" autocomplete="name" placeholder="Full name"></label><label>Email address<input required type="email" name="email" autocomplete="email" placeholder="name@example.com"></label><label class="full" id="organisation-label">Organisation<input name="organisation" autocomplete="organization" placeholder="Organisation name"></label><label class="full">Subject<input required name="subject" placeholder="What is your enquiry about?"></label><label class="full">Message<textarea name="message" required rows="5" placeholder="Tell us how we can help"></textarea></label><label class="checkbox full"><input type="checkbox" name="consent" required><span>I agree to the <button type="button" data-action="Privacy Policy">privacy policy</button> for this enquiry.</span></label><button class="button full" type="submit">Prepare enquiry ${arrow('right')}</button><div id="form-status" class="full" role="status"></div></div></form>`;
 case 'optional':return `<div class="optional"><span class="tag">OPTIONAL · UNCONFIRMED</span><p>${esc(s.desc)}</p></div>`;
 case 'search':return `<form id="search-form" class="search-form"><label for="search-query">Search by page, group or document title</label><div><input id="search-query" type="search" placeholder="Try healthcare, governance or report" autocomplete="off"><button class="button">Search</button></div><label class="search-filter">Content type<select id="search-type"><option>All content</option><option>Pages</option><option>Documents</option></select></label></form><div id="search-results" aria-live="polite"></div>`;
 default:return cards(items);
 }
}
function currentStory(){return sampleNews.find(n=>n.id===state.story)||sampleNews[0];}
function regionContent(region){return `<h3>${region==='All regions'?'Across ten countries':esc(region)}</h3><p>${D.regions[region].map(esc).join(' · ')}</p>`;}
function newsResults(){
 const results=sampleNews.filter(n=>(state.newsGroup==='All groups'||n.group===state.newsGroup)&&(state.newsTopic==='All topics'||n.topic===state.newsTopic)&&(state.newsYear==='All years'||n.year===state.newsYear));
 return `<p class="result-count">${results.length} ${results.length===1?'story':'stories'}</p>${results.length?`<div class="grid cards-3">${results.map(n=>`<article class="news-card">${media(n.title,'card-media')}<div class="news-copy"><p class="small-text">${formatDate(n.date)} · ${esc(n.group)} · ${esc(n.topic)}</p><h3>${esc(n.title)}</h3><p>${esc(n.lead)}</p>${link('news-story?story='+n.id,'Read story →','text-link')}</div></article>`).join('')}</div>`:'<div class="empty-state"><h3>No matching stories</h3><p>Try another group or topic.</p></div>'}`;
}
function marketStrip(){
 return `<section class="market-strip investor-strip" aria-label="Investor information"><div class="market-identity"><span>INVESTOR INFORMATION</span><strong>Estithmar Holding</strong></div><p>Company reports, disclosures and shareholder resources.</p><div class="market-access"><a class="market-link" href="https://estithmarholding.com/" target="_blank" rel="noopener noreferrer">Share information ${arrow('external')}</a>${link('ir','Investor Centre →','market-link')}</div></section>`;
}
function pageHtml(p){
 const parent=p.parent?D.pages.find(x=>x.id===p.parent):null;
 const sections=p.sections.filter(s=>!['optional','handoff'].includes(s.kind)).map(s=>p.id==='news-story'&&s.title==='Related stories'?{...s,items:sampleNews.filter(n=>n.id!==state.story).slice(0,2).map(n=>({title:n.title,description:n.lead,to:'news-story?story='+n.id}))}:s);
 return `<div class="website">${header()}<main id="main-content">${p.id==='home'?marketStrip():''}<section class="hero ${p.id==='home'?'home-hero':''}"><div class="hero-copy">${p.id!=='home'?`<div class="breadcrumbs">${link('home','Home')}<span>/</span>${parent?link(parent.id,parent.title)+'<span>/</span>':''}<span>${esc(p.title)}</span></div>`:''}<span class="eyebrow">${esc(p.id==='ir'?'Investor Centre':p.eyebrow)}</span><h1 tabindex="-1">${esc(p.headline).replace(/\n/g,'<br>')}</h1><p>${esc(p.description)}</p><div class="actions">${(p.actions||[cardData('Explore more',p.id+'/'+slug(sections[0].title))]).map((c,i)=>action(c,'button '+(i?'secondary':''))).join('')}</div></div>${media(p.heroMedia||p.title,'hero-media')}</section>${pageSubnav(p)}${sections.map((s,i)=>`<section class="content-section ${s.kind==='cta'?'cta-section':''} ${i%2?'alternate':''}" id="${slug(s.title)}"><div class="section-heading"><div><h2>${esc(s.title)}</h2></div>${s.desc&&!['cta','optional','handoff','article'].includes(s.kind)?`<p>${esc(s.desc)}</p>`:''}</div>${sectionBody(s,p)}</section>`).join('')}</main>${footer()}</div>`;
}
function cardData(title,to){return {title,to};}

function render(){
 const raw=location.hash.slice(1)||'home';
 let [path,query='']=raw.split('?');
 const alias=D.routeAliases[path]||D.routeAliases[path.split('/')[0]];
 if(alias){path=alias;history.replaceState(null,'','#'+path+(query?'?'+query:''));}
 const [id,anchor]=path.split('/');
 let p=D.pages.find(x=>x.id===id)||D.pages[0];
 state.story=new URLSearchParams(query).get('story')||D.news[0].id;
 if(p.id==='news-story'){const n=currentStory();p={...p,title:n.title,headline:n.title,eyebrow:'News & insights',description:n.lead};}
 state.page=p.id;state.menu=false;
 $('#app').innerHTML=pageHtml(p);
 document.title=p.title+' | Estithmar Holding';
 cleanPresentation();bind();bindV7();
 if(state.page==='contact')setIntent(new URLSearchParams(query).get('intent')||'General',false);
 if(state.page==='search')searchResults('');
 window.scrollTo({top:0,behavior:'instant'});
 requestAnimationFrame(()=>{if(anchor)document.getElementById(anchor)?.scrollIntoView({block:'start',behavior:'instant'});else $('h1')?.focus({preventScroll:true});});
}
function cleanPresentation(){
 document.querySelectorAll('.media-corner,.media-label,.wireframe-caption,.annotation,.page-note,.partner-banner,.rtl-notice,.card-number,.external-label').forEach(el=>el.remove());
}

function dialog(title,body){
 const el=$('#dialog');
 el.innerHTML=`<div class="dialog-header"><button data-close aria-label="Close dialog">×</button></div><h2 id="dialog-title">${esc(title)}</h2>${body}`;
 el.showModal();el.scrollTop=0;
 el.querySelector('[data-close]').onclick=()=>el.close();
 el.addEventListener('click',e=>{if(e.target===el)el.close();},{once:true});
 el.querySelectorAll('[data-action]').forEach(x=>x.onclick=()=>actionDialog(x.dataset.action,x.dataset.title));
 el.querySelectorAll('[data-external-key]').forEach(x=>x.onclick=()=>externalKey(x.dataset.externalKey));
 el.querySelectorAll('a[href^="#"]').forEach(x=>x.addEventListener('click',()=>el.close()));
}
function external(title,url){
 if(url)window.open(url,'_blank','noopener,noreferrer');
 else dialog(title,'<p>This service is not available yet.</p>'+link('contact?intent=Investor Relations','Contact Investor Relations →','button'));
}
function externalKey(key){const x=D.external[key];if(x)external(x.title,x.url);}

function findContent(title,kind){
 const here=D.pages.find(p=>p.id===state.page);
 return [here,...D.pages.filter(p=>p!==here)].flatMap(p=>p.sections.filter(s=>!kind||s.kind===kind).flatMap(s=>s.items)).find(c=>typeof c==='object'&&c.title===title);
}
function sampleDocument(title){
 return D.documentCopy[title]||[D.documentDescriptions[title]||'Find the information you need and connect with the relevant team.','Contact us for further information and assistance.'];
}
function downloadSample(title){
 const text='ESTITHMAR WEBSITE CONCEPT — ILLUSTRATIVE DOCUMENT\n'+title+'\n\nThis is sample content for interface review, not an official company policy or report.\n\n'+sampleDocument(title).map((x,i)=>(i+1)+'. '+x).join('\n\n')+'\n\nOfficial company website: https://estithmarholding.com/';
 const url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download=slug(title)+'-sample.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function actionDialog(type,title){
 if($('#dialog').open)$('#dialog').close();
 if(type==='Cookie Preferences'){
  dialog('Cookie preferences',`<p>Choose your preferences for this browsing session.</p><form id="cookies-form"><label class="checkbox"><input type="checkbox" checked disabled>Essential — always enabled</label><label class="checkbox"><input type="checkbox" name="analytics">Analytics</label><label class="checkbox"><input type="checkbox" name="marketing">Marketing</label><button class="button">Save preferences</button><p id="cookie-status" role="status"></p></form>`);$('#cookies-form').onsubmit=e=>{e.preventDefault();$('#cookie-status').textContent='Your preferences have been saved for this session.';};return;
 }
 if(type==='profile'){
  const c=findContent(title,'people');return dialog(title,`${media(title,'dialog-portrait')}<p class="profile-role">${esc(c?.description||'Our people')}</p><p>${esc(c?.bio||'Explore the team and its areas of expertise.')}</p>${c?.url?action({title:'View official profile',url:c.url},'button secondary'):link(c?.to||'contact','Connect with the team →','button secondary')}`);
 }
 if(type==='case-study'){
  const c=findContent(title,'projects')||D.projects.find(x=>x.title===title);return dialog(title,`${media(title)}${c?projectFacts(c):''}${(c?.body||[c?.description||'Explore the project and its wider context.']).map(t=>`<p>${esc(t)}</p>`).join('')}${c?.url?action({title:'Visit dedicated website',url:c.url},'button secondary'):link('contact','Discuss a similar requirement →','button secondary')}`);
 }
 if(type==='download'){
  const d=D.documents[title];if(d?.to)return dialog(d.title,`<p>${esc(d.description)}</p>${link(d.to,'Contact the team →','button')}`);if(d)return dialog(d.title,`<p>${esc(d.description)}</p>${action({title:'Open resource',url:d.url},'button')}`);
  dialog(title,`<ol class="document-preview">${sampleDocument(title).map(x=>`<li>${esc(x)}</li>`).join('')}</ol><button class="button" id="download-sample">Save summary ${arrow('down')}</button>`);$('#download-sample').onclick=()=>downloadSample(title);return;
 }
 if(type==='alerts')return dialog('Investor updates',`<p>Access the latest reports or contact our Investor Relations team for shareholder enquiries.</p>${action({title:'Browse financial reports',url:D.external.ir.url},'button secondary')}<p><a class="text-link" href="mailto:investor.relations@estithmarholding.com">Contact Investor Relations ${arrow('external')}</a></p>`);
 const policy=Object.keys(D.policies).find(x=>x.toLowerCase()===(type||'').toLowerCase());
 if(policy)return dialog(policy,`${D.policies[policy].map(x=>`<p>${esc(x)}</p>`).join('')}${policy==='Whistleblower Policy'?action({title:'Official reporting channel',url:D.documents['Whistleblower policy'].url},'button secondary'):''}`);
 const c=findContent(title);dialog(title||type,`<p>${esc(c?.description||'Explore our company information, business portfolio and dedicated contact routes.')}</p>${link('contact','Contact us →','text-link')}`);
}

function showSitemap(){dialog('Sitemap',`<div class="sitemap-list">${D.pages.filter(p=>p.id!=='news-story').map(p=>link(p.id,p.title)).join('')}</div>`);}

function setIntent(intent,scroll=true){
 const select=$('#form-intent'); if(!select)return;
 if(![...select.options].some(o=>o.value===intent))intent='General';select.value=intent;
 const routes={'Investor Relations':['Investor information is provided on the IR microsite.','ir','Investor Centre'],Procurement:['For registration and account access, use the vendor gateway.','procurement','Vendor gateway'],Press:['Media resources are available in the newsroom.','news','Newsroom'],Careers:['Applications must be submitted through the careers portal. Do not send a CV through this form.','careers','Careers portal route'],'Government & regulator':['For institutional enquiries, contact our corporate team.','',''],General:['Choose a department or send a general enquiry.','','']};
 const r=routes[intent];$('#routing-message').innerHTML=`<strong>${esc(intent)} enquiry</strong><p>${esc(r[0])}</p>${r[1]?link(r[1],r[2]+' →','text-link'):''}`;
 $('#organisation-label').hidden=intent==='Careers';
 $('#contact-form').dataset.intent=intent;
 if(scroll)$('#send-an-enquiry').scrollIntoView({block:'start'});
}
function searchResults(query){
 const q=query.toLowerCase().trim();const type=$('#search-type')?.value||'All content';
 const pages=type==='Documents'?[]:D.pages.filter(p=>p.id!=='search'&&(p.title+' '+p.description+' '+p.sections.map(s=>s.title).join(' ')).toLowerCase().includes(q));
 const files=type==='Pages'?[]:docs.filter(t=>t.toLowerCase().includes(q));
 $('#search-results').innerHTML=!q?'<div class="empty-state"><h3>Search Estithmar</h3><p>Find a business, topic or document.</p></div>':`<p class="result-count">${pages.length+files.length} results for “${esc(query)}”</p>${pages.map(p=>`<a class="search-result" href="#${p.id}"><span class="tag">PAGE</span><h3>${esc(p.title)}</h3><p>${esc(p.description)}</p><span>View page ${arrow('right')}</span></a>`).join('')}${files.map(t=>`<button class="search-result" data-action="download" data-title="${esc(t)}"><span class="tag">DOCUMENT</span><h3>${esc(t)}</h3><span>View document ${arrow('right')}</span></button>`).join('')}${!pages.length&&!files.length?'<div class="empty-state"><h3>No matching content</h3><p>Try a shorter phrase or another content type.</p></div>':''}`;
 $('#search-results').querySelectorAll('[data-action]').forEach(el=>el.onclick=()=>actionDialog(el.dataset.action,el.dataset.title));
}
function bind(){
 document.querySelectorAll('[data-menu]').forEach(el=>el.onclick=()=>{state.menu=!state.menu;$('#site-menu').classList.toggle('is-open',state.menu);el.setAttribute('aria-expanded',state.menu);});
 bindNavigation();
 document.querySelectorAll('[data-sitemap]').forEach(el=>el.onclick=showSitemap);
 document.querySelectorAll('[data-action]').forEach(el=>el.onclick=()=>actionDialog(el.dataset.action,el.dataset.title));
 document.querySelectorAll('[data-external]').forEach(el=>el.onclick=()=>external(el.dataset.title,el.dataset.external));
 document.querySelectorAll('[data-external-key]').forEach(el=>el.onclick=()=>externalKey(el.dataset.externalKey));
 document.querySelectorAll('[data-intent]').forEach(el=>el.onclick=()=>setIntent(el.dataset.intent));
 if($('#form-intent'))$('#form-intent').onchange=e=>setIntent(e.target.value,false);
 if($('#contact-form'))$('#contact-form').onsubmit=e=>{e.preventDefault();const values=new FormData(e.target);const recipient=values.get('intent')==='Investor Relations'?'investor.relations@estithmarholding.com':'info@estithmarholding.com';const body=String(values.get('message'))+'\n\nName: '+values.get('name')+'\nEmail: '+values.get('email')+'\nDepartment: '+values.get('intent');const mailto='mailto:'+recipient+'?subject='+encodeURIComponent(values.get('subject'))+'&body='+encodeURIComponent(body);$('#form-status').innerHTML=`<strong>Your enquiry is ready</strong><p>Thank you, ${esc(values.get('name'))}. Continue in your email application to send your enquiry.</p><p><b>${esc(values.get('subject'))}</b><br>${esc(values.get('message'))}</p><a class="text-link" href="${esc(mailto)}">Continue to email ${arrow('external')}</a>`;$('#form-status').scrollIntoView({block:'center'});};
 ['group','topic','year'].forEach(key=>{const el=$('#news-'+key);if(el)el.onchange=e=>{state['news'+key[0].toUpperCase()+key.slice(1)]=e.target.value;$('#news-results').innerHTML=newsResults();};});
 if($('[data-reset-news]'))$('[data-reset-news]').onclick=()=>{state.newsGroup='All groups';state.newsTopic='All topics';state.newsYear='All years';$('#news-group').value=state.newsGroup;$('#news-topic').value=state.newsTopic;$('#news-year').value=state.newsYear;$('#news-results').innerHTML=newsResults();};
 if($('#region-select'))$('#region-select').onchange=e=>{$('#presence-result').innerHTML=regionContent(e.target.value);};
 if($('#search-form')){$('#search-form').onsubmit=e=>{e.preventDefault();searchResults($('#search-query').value);};$('#search-query').oninput=e=>searchResults(e.target.value);$('#search-type').onchange=()=>searchResults($('#search-query').value);}
 if($('[data-copy-link]'))$('[data-copy-link]').onclick=async()=>{try{await navigator.clipboard.writeText(location.href);$('#copy-status').textContent=' Link copied.';}catch{$('#copy-status').textContent=' Copy the URL from the browser address bar.';}};
}

document.addEventListener('click',e=>{if(!e.target.closest('[data-nav]'))closeNavigation();if(state.menu&&!e.target.closest('.site-header')){state.menu=false;$('#site-menu')?.classList.remove('is-open');$('[data-menu]')?.setAttribute('aria-expanded','false');}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeNavigation();if(state.menu){state.menu=false;$('#site-menu')?.classList.remove('is-open');$('[data-menu]')?.setAttribute('aria-expanded','false');$('[data-menu]')?.focus();}}});
window.addEventListener('hashchange',render);
render();
