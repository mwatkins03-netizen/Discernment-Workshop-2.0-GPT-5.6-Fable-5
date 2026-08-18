import { activities, siteContent } from './data.js';
import { CardRenderer } from './webgl.js';

const $ = (s) => document.querySelector(s);
const clamp = (v,a,b) => Math.max(a,Math.min(b,v));
const canvas=$('#glCanvas'), gallery=$('#gallery'), hitLayer=$('#projectHitboxes'), metaLayer=$('#projectMeta'), fallback=$('#fallbackGallery');
const heroCopy=$('.hero-copy');
const counter=$('#galleryCounter'), progress=$('#progressFill'), preloader=$('#preloader'), transition=$('#transition');
const activityView=$('#activityView'), activityRail=$('#activityRail'), activityClose=$('#activityClose');
const infoPanel=$('#infoPanel'), infoContent=$('#infoContent'), infoClose=$('#infoClose');
const frameworkButton=$('#frameworkButton'), outcomesButton=$('#outcomesButton'), aboutButton=$('#aboutButton'), homeButton=$('#homeButton');
const motionToggle=$('#motionToggle'), motionLabel=$('#motionLabel');
const ambientVideo=$('#ambientVideo'), ambientWrap=$('.ambient-video');

const motionQuery=matchMedia('(prefers-reduced-motion: reduce)');
const storedMotion=localStorage.getItem('discernment-motion');
let motionEnabled=storedMotion===null?!motionQuery.matches:storedMotion==='on';
const reduced=()=>!motionEnabled;
const state={current:0,target:0,velocity:0,pointer:{x:innerWidth/2,y:innerHeight/2},dragging:false,dragX:0,dragStart:0,time:0,hover:-1,hoverMix:activities.map(()=>0),tilt:activities.map(()=>({x:0,y:0})),active:0};
const metrics={cardW:330,cardH:412,gap:80,step:410,max:0,centerY:0,startX:0};
let renderer=null,cards=[],returnFocus=null;

function measure(){
  const vw=innerWidth,vh=innerHeight;
  const mobile=vw<760;
  metrics.cardH=mobile?clamp(vh*.41,280,380):clamp(vh*.59,380,610); metrics.cardW=metrics.cardH*.8;
  metrics.gap=mobile?32:clamp(vw*.038,42,72); metrics.step=metrics.cardW+metrics.gap;
  metrics.startX=mobile?vw*.5:clamp(vw*.56,660,vw*.62); metrics.centerY=mobile?vh*.64:vh*.475; metrics.max=(activities.length-1)*metrics.step;
}
function createDom(){
  hitLayer.innerHTML=''; metaLayer.innerHTML=''; fallback.innerHTML='';
  activities.forEach((a,i)=>{
    const b=document.createElement('a');b.className='project-hitbox';b.href=a.source;b.target='_blank';b.rel='noopener noreferrer';b.setAttribute('aria-label',`Open Google Doc for activity ${i+1} of ${activities.length}: ${a.title} (opens in a new tab)`);b.addEventListener('focus',()=>{state.target=i*metrics.step;});b.addEventListener('mouseenter',()=>state.hover=i);b.addEventListener('mouseleave',()=>state.hover=-1);hitLayer.appendChild(b);
    const m=document.createElement('div');m.className='project-meta';m.innerHTML=`<div class="project-meta__text" aria-hidden="true"><div class="project-meta__line"><span>${a.number}</span><p>${a.lens} · ${a.time}</p></div><h2>${a.title}</h2><p class="project-meta__link">Open Google Doc <b>↗</b></p></div><button class="meta-details" type="button">Activity guide</button>`;const guide=m.querySelector('.meta-details');guide.setAttribute('aria-label',`Open the activity guide for ${a.title}: overview, teaching plan, student directions, and printable handout`);guide.addEventListener('focus',()=>{state.target=i*metrics.step;});guide.addEventListener('click',()=>openActivity(i));metaLayer.appendChild(m);
    const fb=document.createElement('div');fb.className='fallback-card';fb.innerHTML=`<a class="fallback-card__doc" href="${a.source}" target="_blank" rel="noopener noreferrer"><img src="${a.asset}" alt="" /><span><b>${a.number} · ${a.title}</b><small>${a.lens} · ${a.time} · Open Google Doc ↗</small></span></a><button class="fallback-card__guide" type="button">Activity guide</button>`;fb.querySelector('.fallback-card__doc').setAttribute('aria-label',`Open Google Doc for activity ${i+1} of ${activities.length}: ${a.title} (opens in a new tab)`);const fbGuide=fb.querySelector('.fallback-card__guide');fbGuide.setAttribute('aria-label',`Open the activity guide for ${a.title}`);fbGuide.addEventListener('click',()=>openActivity(i));fallback.appendChild(fb);
  });
}
function layout(){
  const nearest=clamp(Math.round(state.current/metrics.step),0,activities.length-1);state.active=nearest;
  cards=activities.map((a,i)=>{const hoverTarget=motionEnabled&&i===state.hover?1:0;state.hoverMix[i]+=(hoverTarget-state.hoverMix[i])*(reduced()?1:.12);const centerX=metrics.startX+i*metrics.step-state.current;const localX=clamp((state.pointer.x-(centerX-metrics.cardW/2))/metrics.cardW,0,1)-.5;const localY=clamp((state.pointer.y-(metrics.centerY-metrics.cardH/2))/metrics.cardH,0,1)-.5;const tx=motionEnabled&&i===state.hover?localX:0,ty=motionEnabled&&i===state.hover?localY:0;state.tilt[i].x+=(tx-state.tilt[i].x)*(reduced()?1:.1);state.tilt[i].y+=(ty-state.tilt[i].y)*(reduced()?1:.1);const focusLift=i===nearest?1:0;const scale=1+state.hoverMix[i]*.055+focusLift*.012;const w=metrics.cardW*scale,h=metrics.cardH*scale;const x=centerX-w/2,y=metrics.centerY-h/2-state.hoverMix[i]*14;return{x,y,w,h,hover:state.hoverMix[i],tiltX:state.tilt[i].x,tiltY:state.tilt[i].y,effect:a.effect};});
  [...hitLayer.children].forEach((el,i)=>{const c=cards[i];Object.assign(el.style,{left:`${c.x}px`,top:`${c.y}px`,width:`${c.w}px`,height:`${c.h}px`});});
  [...metaLayer.children].forEach((el,i)=>{const c=cards[i];el.style.left=`${c.x+c.w/2}px`;el.style.top=`${c.y+c.h+14}px`;});
  if(heroCopy)heroCopy.style.transform=reduced()?'none':`translate3d(${clamp(-state.velocity*.12,-12,12)}px,${clamp(Math.abs(state.velocity)*.025,0,5)}px,0)`;
  const idx=clamp(Math.round(state.current/metrics.step),0,activities.length-1);counter.textContent=`Activity ${String(idx+1).padStart(2,'0')} of ${String(activities.length).padStart(2,'0')}`;progress.style.transform=`scaleX(${metrics.max?state.current/metrics.max:0})`;
}
function animate(t){state.time=motionEnabled?t*.001:0;state.velocity+=(state.target-state.current)*.055;state.velocity*=.79;if(reduced()){state.current=state.target;state.velocity=0;}else state.current+=state.velocity;state.current=clamp(state.current,0,metrics.max);layout();renderer?.draw(cards,state);requestAnimationFrame(animate);}
function wheel(e){if(activityView.classList.contains('is-open')||infoPanel.classList.contains('is-open'))return;e.preventDefault();state.target=clamp(state.target+(Math.abs(e.deltaY)>Math.abs(e.deltaX)?e.deltaY:e.deltaX)*.9,0,metrics.max);clearTimeout(wheel._t);wheel._t=setTimeout(snap,140);}
function snap(){state.target=clamp(Math.round(state.target/metrics.step)*metrics.step,0,metrics.max);}
function down(e){if(e.button!==0||activityView.classList.contains('is-open')||infoPanel.classList.contains('is-open'))return;state.dragging=true;state.moved=0;state.suppressClick=false;state.dragX=e.clientX;state.dragStart=state.target;}
function move(e){state.pointer={x:e.clientX,y:e.clientY};if(state.dragging){state.moved=Math.max(state.moved,Math.abs(e.clientX-state.dragX));state.target=clamp(state.dragStart-(e.clientX-state.dragX)*1.35,0,metrics.max);}}
function up(){if(!state.dragging)return;state.dragging=false;state.suppressClick=state.moved>8;snap();}
gallery.addEventListener('click',e=>{if(state.suppressClick){e.preventDefault();e.stopPropagation();state.suppressClick=false;}},true);
function runTransition(fn){if(reduced()){fn();return;}transition.className='transition is-in';setTimeout(()=>{fn();transition.className='transition is-out';setTimeout(()=>transition.className='transition',700);},520);}

function buildActivity(a){
  const questions=a.questions.map(q=>`<li>${q}</li>`).join('');
  const flow=a.suggestedFlow.map((x,i)=>`<li><span>${String(i+1).padStart(2,'0')}</span>${x}</li>`).join('');
  const list=(items)=>items.map(item=>`<li>${item}</li>`).join('');
  const sectionNav=`<nav class="rail-nav" aria-label="Activity sections"><button data-panel="0" aria-label="Go to activity overview">Overview</button><button data-panel="1" aria-label="Go to teaching plan">Teaching plan</button><button data-panel="2" aria-label="Go to student directions">Student directions</button><button data-panel="3" aria-label="Go to reflection and faculty notes">Reflect & adapt</button></nav>`;
  activityRail.innerHTML=`
    <article class="activity-panel activity-panel--intro" style="--accent:${a.accent}">
      <img class="activity-art" src="${a.asset}" alt="Illustrated cover for ${a.title}, introducing the activity’s ${a.topic.toLowerCase()} theme" />
      <div class="activity-copy"><p class="eyebrow">ACTIVITY ${a.number} · ${a.time}</p><h1>${a.title}</h1><p class="lead">${a.summary}</p><p>${a.body.purpose}</p><div class="chips"><span>${a.lens}</span><span>${a.topic}</span></div><div class="activity-actions"><a class="source-link" href="${a.source}" target="_blank" rel="noreferrer">Open authoritative source <span class="visually-hidden">in a new tab</span> ↗</a><button class="text-action" data-action="copy">Copy activity link</button><button class="text-action" data-action="print">Print activity</button></div><p class="copy-status" role="status" aria-live="polite"></p></div>
    </article>
    <article class="activity-panel activity-panel--plan" style="--accent:${a.accent}"><div class="plan-grid"><section><p class="eyebrow">BEFORE CLASS</p><h2>Prepare with care.</h2><ul>${list(a.body.preparation)}</ul></section><section><p class="eyebrow">FACILITATION ARC</p><h2>Active → Relevant → Reflective</h2><ol class="numbered-flow">${flow}</ol></section></div></article>
    <article class="activity-panel activity-panel--directions" style="--accent:${a.accent}"><div><p class="eyebrow">STUDENT DIRECTIONS</p><h2>A classroom-ready path.</h2><ol class="directions-list">${list(a.body.studentDirections)}</ol><aside class="opt-out"><strong>Equivalent choice</strong><p>${a.body.optOut}</p></aside></div></article>
    <article class="activity-panel activity-panel--reflect" style="--accent:${a.accent}"><div class="reflect-grid"><section><p class="eyebrow">DISCERNMENT QUESTIONS</p><h2>Slow down the judgment.</h2><ol class="question-list">${questions}</ol></section><section><p class="eyebrow">DISCUSS & REFLECT</p><ul>${list(a.body.discussionPrompts)}</ul><h3>Exit reflection</h3><ul>${list(a.body.reflection)}</ul><p class="source-note">Faculty adaptation: verify all tools, links, privacy terms, and campus policies before assigning. The linked source document remains authoritative.</p></section></div></article>
    ${sectionNav}`;
  activityRail.scrollLeft=0;
  activityRail.querySelectorAll('[data-panel]').forEach(button=>button.addEventListener('click',()=>activityRail.children[Number(button.dataset.panel)].scrollIntoView({behavior:reduced()?'auto':'smooth',inline:'start'})));
  activityRail.querySelector('[data-action="copy"]').addEventListener('click',()=>copyActivityLink(a));
  activityRail.querySelector('[data-action="print"]').addEventListener('click',()=>window.print());
}
async function copyActivityLink(a){const url=new URL(location.href);url.hash=a.id;const status=activityRail.querySelector('.copy-status');try{await navigator.clipboard.writeText(url.href);status.textContent='Activity link copied.';}catch{status.textContent='Copy this address: '+url.href;}}
function openActivity(i){const a=activities[i];returnFocus=document.activeElement;runTransition(()=>{document.body.classList.add('has-overlay');syncAmbientVideo();buildActivity(a);activityView.classList.add('is-open');activityView.removeAttribute('inert');activityView.setAttribute('aria-hidden','false');history.replaceState(null,'',`#${a.id}`);activityClose.focus();});}
function closeActivity(){runTransition(()=>{document.body.classList.remove('has-overlay');syncAmbientVideo();activityView.classList.remove('is-open');activityView.setAttribute('inert','');activityView.setAttribute('aria-hidden','true');history.replaceState(null,'',location.pathname+location.search);returnFocus?.focus();});}

function renderFramework(){
  const definition=siteContent.definition.replace('resist AI','<mark class="hl hl--rose">resist AI</mark>').replace('engage AI','<mark class="hl hl--green">engage AI</mark>');
  const conclusion=siteContent.discernmentConclusion.replace('both AI literacy and fluency','<mark class="hl hl--gold">both AI literacy and fluency</mark>');
  const active=siteContent.activeLearningIntroduction.replace('15 to 20 minutes','<mark class="hl hl--blue">15 to 20 minutes</mark>');
  const fwMeta=[{cls:'fw--blue',tag:'Framework 01'},{cls:'fw--green',tag:'Framework 02'}];
  infoContent.innerHTML=`<p class="eyebrow">TEACHING FOR DISCERNMENT</p><h1>What Does <span>Discernment</span> Mean?</h1><p class="lead">${definition}</p>
    <div class="framework-grid">${siteContent.frameworks.map((x,i)=>`<article class="fw-card ${fwMeta[i].cls}"><p class="fw-card__tag">${fwMeta[i].tag}</p><h2>${x.title}</h2><p>${x.short}</p><blockquote><span class="quote-mark" aria-hidden="true">“</span>${x.statement}</blockquote></article>`).join('')}</div>
    <div class="callout callout--gold"><p class="callout__label">The discernment stance</p><p>${conclusion}</p></div>
    <h2 class="section-heading">Using Active Learning Frameworks to Develop AI-Aware Assignments</h2>
    <div class="callout callout--blue"><p class="callout__label">Designed for class time</p><p>${active}</p></div>
    <div class="rhythm">${siteContent.activeFramework.map(([h,p],i)=>`<article class="rhythm--${i}"><span aria-hidden="true">0${i+1}</span><h3><span class="visually-hidden">Step ${i+1}: </span>${h}</h3><p>${p}</p></article>`).join('')}</div>`;
  openInfo('What Does Discernment Mean?');}
function renderOutcomes(){
  const colors=['oc--red','oc--blue','oc--green','oc--rose'];
  infoContent.innerHTML=`<p class="eyebrow">TEACHING FOR DISCERNMENT</p><h1>Learning <span>Outcomes</span></h1><p class="lead">Every activity in this workshop is built toward four outcomes.</p><div class="outcomes-grid">${siteContent.outcomes.map((x,i)=>`<article class="${colors[i]}"><span aria-hidden="true">0${i+1}</span><h2><span class="visually-hidden">Outcome ${i+1}: </span>${x}</h2></article>`).join('')}</div>`;
  openInfo('Learning Outcomes');}
function renderAbout(){
  const dek=siteContent.dek.replace('decide when not to use it','<mark class="hl hl--rose">decide when not to use it</mark>');
  infoContent.innerHTML=`<p class="eyebrow">ABOUT THE WORKSHOP SITE</p><h1>Teaching for <span>Discernment</span></h1><p class="lead">${dek}</p><p>${siteContent.definition}</p><div class="callout callout--rose"><p class="callout__label">Attribution</p><p>Created and curated by <strong>Marc Watkins at the University of Mississippi</strong>. The linked Google Docs remain the authoritative source for each assignment.</p></div><section class="about-disclosure" aria-labelledby="aiDisclosureHeading"><div class="disclosure-label"><span aria-hidden="true">AI</span><strong>Full AI disclosure</strong></div><h2 id="aiDisclosureHeading" class="section-heading">Human direction.<br><span>Transparent assistance.</span></h2><p class="lead">${siteContent.disclosure}</p><div class="disclosure-grid"><article><p class="eyebrow">HUMAN CONTRIBUTION</p><h3>Marc Watkins</h3><p>Pedagogical concept, activity selection, source materials, design direction, revision, review, and responsibility for classroom adaptation.</p></article><article><p class="eyebrow">AI CONTRIBUTION</p><h3>Generative systems</h3><p>Interface prototyping; HTML, CSS, JavaScript, and WebGL implementation; debugging; editorial scaffolding; original activity-card illustration production; and the ambient tree-canopy video on the landing page. The privacy source document identifies its own model and prompt history.</p></article><article><p class="eyebrow">LIMITS</p><h3>What this label does not claim</h3><p>AI output is not authorship or independent scholarship. Links and technology details can change; faculty must verify source documents, campus guidance, privacy terms, and accessibility before use.</p></article></div><p class="disclosure-privacy"><strong>Data note:</strong> This static site does not collect student data, use analytics, require accounts, or send user input to an AI system.</p></section>`;openInfo('About and full AI disclosure');}
function openInfo(label='Site information'){returnFocus=document.activeElement;document.body.classList.add('has-overlay');syncAmbientVideo();infoPanel.setAttribute('aria-label',label);infoPanel.classList.add('is-open');infoPanel.removeAttribute('inert');infoPanel.setAttribute('aria-hidden','false');infoPanel.scrollTop=0;infoClose.focus();}
function closeInfo(){document.body.classList.remove('has-overlay');syncAmbientVideo();infoPanel.classList.remove('is-open');infoPanel.setAttribute('inert','');infoPanel.setAttribute('aria-hidden','true');returnFocus?.focus();}
function syncAmbientVideo(){if(!ambientVideo)return;const covered=document.body.classList.contains('has-overlay');if(motionEnabled&&!covered){ambientWrap.classList.remove('is-paused');ambientVideo.play().catch(()=>{});}else{ambientVideo.pause();ambientWrap.classList.add('is-paused');}}
function updateMotionControl(){motionToggle.setAttribute('aria-pressed',String(motionEnabled));motionLabel.textContent=motionEnabled?'Motion on':'Motion off';document.documentElement.classList.toggle('motion-off',!motionEnabled);syncAmbientVideo();}
function toggleMotion(){motionEnabled=!motionEnabled;localStorage.setItem('discernment-motion',motionEnabled?'on':'off');updateMotionControl();}
function resize(){measure();state.target=clamp(state.target,0,metrics.max);state.current=clamp(state.current,0,metrics.max);renderer?.resize();layout();}
async function init(){createDom();measure();try{renderer=new CardRenderer(canvas,activities);await renderer.load();}catch(e){console.warn('Using DOM fallback',e);canvas.style.display='none';fallback.style.display='flex';fallback.setAttribute('aria-hidden','false');hitLayer.style.display='none';metaLayer.style.display='none';}resize();requestAnimationFrame(animate);setTimeout(()=>preloader.classList.add('is-hidden'),650);const hash=location.hash.slice(1),idx=activities.findIndex(a=>a.id===hash);if(idx>=0)setTimeout(()=>openActivity(idx),900);}

addEventListener('resize',resize);gallery.addEventListener('wheel',wheel,{passive:false});gallery.addEventListener('pointerdown',down);addEventListener('pointermove',move);addEventListener('pointerup',up);addEventListener('pointercancel',up);
activityClose.addEventListener('click',closeActivity);infoClose.addEventListener('click',closeInfo);frameworkButton.addEventListener('click',renderFramework);outcomesButton.addEventListener('click',renderOutcomes);aboutButton.addEventListener('click',renderAbout);homeButton.addEventListener('click',()=>{if(activityView.classList.contains('is-open'))closeActivity();if(infoPanel.classList.contains('is-open'))closeInfo();state.target=0;});
if(ambientVideo){document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncAmbientVideo();});const resumeAmbient=()=>syncAmbientVideo();addEventListener('pointerdown',resumeAmbient,{once:true});addEventListener('keydown',resumeAmbient,{once:true});}
motionToggle.addEventListener('click',toggleMotion);motionQuery.addEventListener('change',event=>{if(localStorage.getItem('discernment-motion')===null){motionEnabled=!event.matches;updateMotionControl();}});updateMotionControl();
document.addEventListener('keydown',e=>{const openPanel=infoPanel.classList.contains('is-open')?infoPanel:activityView.classList.contains('is-open')?activityView:null;if(e.key==='Escape'){if(infoPanel.classList.contains('is-open'))closeInfo();else if(activityView.classList.contains('is-open'))closeActivity();}if(e.key==='Tab'&&openPanel){const focusable=[...openPanel.querySelectorAll('button:not([disabled]),a[href],summary,[tabindex]:not([tabindex="-1"])')].filter(el=>!el.closest('[inert]'));if(!focusable.length)return;const first=focusable[0],last=focusable.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}if(!openPanel){if(e.key==='ArrowRight'){e.preventDefault();state.target=clamp(state.target+metrics.step,0,metrics.max);snap();}if(e.key==='ArrowLeft'){e.preventDefault();state.target=clamp(state.target-metrics.step,0,metrics.max);snap();}}});
init();
