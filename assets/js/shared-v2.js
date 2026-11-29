/* Shared navigation; independent of legacy catalog runtime. */
(()=>{'use strict';
const root=document.documentElement;
const pointerMode=()=>{root.dataset.inputMode='pointer';};
document.addEventListener('pointerdown',pointerMode,{capture:true,passive:true});
document.addEventListener('touchstart',pointerMode,{capture:true,passive:true});
document.addEventListener('keydown',e=>{if(e.key==='Tab')root.dataset.inputMode='keyboard';},{capture:true});

const menu=document.getElementById('mobile-menu'), toggle=document.getElementById('menu-toggle');
let previousFocus=null,previousOverflow='',pendingAnchor=null,navigating=false;
function openMenu(){if(!menu||menu.open)return;previousFocus=document.activeElement;previousOverflow=document.body.style.overflow;menu.showModal();document.body.style.overflow='hidden';toggle.setAttribute('aria-expanded','true');if(!matchMedia('(pointer:coarse)').matches)menu.querySelector('[data-menu-close]')?.focus({preventScroll:true});else menu.focus({preventScroll:true});}
function closeMenu(){if(menu?.open)menu.close();}
toggle?.addEventListener('click',openMenu);
menu?.querySelector('[data-menu-close]')?.addEventListener('click',closeMenu);
menu?.addEventListener('click',e=>{if(e.target===menu){const r=menu.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeMenu();}else if(e.target.closest('a')){const a=e.target.closest('a'),url=new URL(a.href);const home=path=>path.replace(/index\.html$/,'');if(url.origin===location.origin&&url.hash==='#contacts'&&home(url.pathname)===home(location.pathname)){e.preventDefault();pendingAnchor=url.hash;closeMenu();}else{navigating=true;closeMenu();}}});
menu?.addEventListener('close',()=>{document.body.style.overflow=previousOverflow;toggle?.setAttribute('aria-expanded','false');if(pendingAnchor){const hash=pendingAnchor;pendingAnchor=null;history.pushState(null,'',hash);scrollContacts();}else if(!navigating)previousFocus?.focus({preventScroll:true});navigating=false;});
function scrollContacts(){const target=document.getElementById('contacts');if(!target)return;const go=()=>{const header=document.querySelector('.v2-header');const offset=header?Math.max(0,header.getBoundingClientRect().bottom):0;const top=window.scrollY+target.getBoundingClientRect().top-offset-8;window.scrollTo({top:Math.max(0,top),behavior:'instant'});};requestAnimationFrame(()=>requestAnimationFrame(go));}
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||a.closest('#mobile-menu')||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;const u=new URL(a.href);if(u.origin===location.origin&&u.hash==='#contacts'&&document.getElementById('contacts')&&u.pathname.replace(/index\.html$/,'')===location.pathname.replace(/index\.html$/,'')){e.preventDefault();history.pushState(null,'','#contacts');scrollContacts();}});
if(location.hash==='#contacts'){if(document.readyState==='complete')scrollContacts();else window.addEventListener('load',scrollContacts,{once:true});document.fonts?.ready.then(()=>{if(location.hash==='#contacts')scrollContacts();});}
const mobile=matchMedia('(max-width:1023px)');mobile.addEventListener?.('change',e=>{if(!e.matches)closeMenu();});
const current=new URL(location.href);
document.querySelectorAll('.v2-nav a, .v2-mobile-menu nav a').forEach(a=>{const target=new URL(a.href);if(target.pathname===current.pathname&&!target.hash&&(!target.search||target.searchParams.get('deal')===current.searchParams.get('deal')))a.setAttribute('aria-current','page');else if(!target.hash&&current.pathname.endsWith('/')&&target.pathname.endsWith('/index.html'))a.setAttribute('aria-current','page');});
fetch('data/config.json').then(r=>{if(!r.ok)throw Error('config');return r.json()}).then(c=>{const d=c.developer||{};if(typeof d.whatsapp==='string'&&/^https:\/\/wa\.me\/\d+$/.test(d.whatsapp))document.querySelectorAll('[data-contact-link]').forEach(a=>a.href=d.whatsapp);if(typeof d.portfolio==='string'&&d.portfolio.startsWith('https://'))document.querySelectorAll('[data-portfolio-link]').forEach(a=>a.href=d.portfolio);}).catch(()=>{});
})();