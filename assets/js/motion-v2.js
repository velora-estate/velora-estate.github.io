(()=>{'use strict';
if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const selector='.home-section-head,.home-city-grid>div,.home-contacts>div,.about-intro,.about-stories>article>div,.about-end>.wrap,.property-similar>.home-section-head,.home-city-grid>img,.home-category,.home-listing-grid .v2-property-card,.property-similar .v2-property-card';
const seen=new WeakSet();
const observer=new IntersectionObserver(entries=>{for(const e of entries){if(!e.isIntersecting)continue;observer.unobserve(e.target);e.target.classList.add('velora-motion-visible');}},{threshold:0,rootMargin:'0px 0px -24px 0px'});
function scan(){for(const el of document.querySelectorAll(selector)){if(seen.has(el))continue;const r=el.getBoundingClientRect();if(!r.height)continue;seen.add(el);if(r.top<innerHeight+8)continue;el.classList.add('velora-motion-pending');observer.observe(el);}}
scan();window.addEventListener('load',scan,{once:true});document.addEventListener('velora:property-ready',scan,{once:true});
new MutationObserver(records=>{if(records.some(r=>[...r.addedNodes].some(n=>n.nodeType===1)))scan();}).observe(document.body,{childList:true,subtree:true});
window.addEventListener('pageshow',e=>{if(e.persisted){observer.disconnect();document.querySelectorAll('.velora-motion-pending').forEach(el=>el.classList.add('velora-motion-visible'));}});
})();