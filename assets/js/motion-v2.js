(()=>{'use strict';
if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const selector='.home-section-head,.home-city-grid>div,.home-contacts>div,.about-intro,.about-stories>article>div,.about-end>.wrap,.property-similar>.home-section-head';
const seen=new WeakSet();
const observer=new IntersectionObserver(entries=>{for(const e of entries){if(!e.isIntersecting)continue;observer.unobserve(e.target);e.target.classList.add('velora-motion-visible');}},{rootMargin:'0px 0px 110px 0px',threshold:0});
function scan(){for(const el of document.querySelectorAll(selector)){if(seen.has(el))continue;const r=el.getBoundingClientRect();if(!r.height)continue;seen.add(el);if(r.top<innerHeight+180)continue;el.classList.add('velora-motion-pending');observer.observe(el);}}
scan();window.addEventListener('load',scan,{once:true});document.addEventListener('velora:property-ready',scan,{once:true});
window.addEventListener('pageshow',e=>{if(e.persisted){observer.disconnect();document.querySelectorAll('.velora-motion-pending').forEach(el=>el.classList.add('velora-motion-visible'));}});
})();