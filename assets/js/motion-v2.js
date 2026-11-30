(()=>{'use strict';
if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const selector='.home-section-head,.home-category,.home-listing-grid .v2-property-card,.home-city-grid>img,.home-city-grid>div,.home-contacts>div,.about-intro,.about-stories>article,.about-end>.wrap,.catalog-grid-v2 .v2-property-card,.favorites-v2-grid .v2-property-card,.property-content>.property-section:not(.property-location-section),.property-similar .v2-property-card,.property-similar>.home-section-head';
const seen=new WeakSet();
const observer=new IntersectionObserver(entries=>{for(const e of entries){if(!e.isIntersecting)continue;observer.unobserve(e.target);if(e.target.getBoundingClientRect().bottom<=0)continue;e.target.classList.add('velora-reveal');e.target.addEventListener('animationend',()=>e.target.classList.remove('velora-reveal'),{once:true});}},{threshold:0.08});
function scan(root){const nodes=[];if(root.nodeType===1&&root.matches(selector))nodes.push(root);if(root.querySelectorAll)nodes.push(...root.querySelectorAll(selector));for(const el of nodes){if(seen.has(el))continue;seen.add(el);const r=el.getBoundingClientRect();if(r.height&&r.top>=innerHeight-8)observer.observe(el);}}
scan(document);
new MutationObserver(records=>{for(const record of records)for(const node of record.addedNodes)if(node.nodeType===1)scan(node);}).observe(document.body,{childList:true,subtree:true});
document.addEventListener('velora:property-ready',()=>{document.querySelectorAll('.property-content>.property-section:not(.property-location-section),.property-similar>.home-section-head').forEach(el=>{if(el.getBoundingClientRect().top>=innerHeight-8)observer.observe(el);});});
})();