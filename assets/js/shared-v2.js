/* Shared navigation; independent of legacy catalog runtime. */
(()=>{'use strict';
const root=document.documentElement;
const pointerMode=()=>{root.dataset.inputMode='pointer';};
document.addEventListener('pointerdown',pointerMode,{capture:true,passive:true});
document.addEventListener('touchstart',pointerMode,{capture:true,passive:true});
document.addEventListener('keydown',e=>{if(e.key==='Tab')root.dataset.inputMode='keyboard';},{capture:true});

const menu=document.getElementById('mobile-menu'), toggle=document.getElementById('menu-toggle');
let previousFocus=null,previousOverflow='';
function openMenu(){if(!menu||menu.open)return;previousFocus=document.activeElement;previousOverflow=document.body.style.overflow;menu.showModal();document.body.style.overflow='hidden';toggle.setAttribute('aria-expanded','true');if(!matchMedia('(pointer:coarse)').matches)menu.querySelector('[data-menu-close]')?.focus({preventScroll:true});else menu.focus({preventScroll:true});}
function closeMenu(){if(menu?.open)menu.close();}
toggle?.addEventListener('click',openMenu);
menu?.querySelector('[data-menu-close]')?.addEventListener('click',closeMenu);
menu?.addEventListener('click',e=>{if(e.target===menu){const r=menu.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeMenu();}else if(e.target.closest('a'))closeMenu();});
menu?.addEventListener('close',()=>{document.body.style.overflow=previousOverflow;toggle?.setAttribute('aria-expanded','false');previousFocus?.focus({preventScroll:true});});
const mobile=matchMedia('(max-width:1023px)');mobile.addEventListener?.('change',e=>{if(!e.matches)closeMenu();});
const current=new URL(location.href);
document.querySelectorAll('.v2-nav a, .v2-mobile-menu nav a').forEach(a=>{const target=new URL(a.href);if(target.pathname===current.pathname&&!target.hash&&(!target.search||target.searchParams.get('deal')===current.searchParams.get('deal')))a.setAttribute('aria-current','page');else if(!target.hash&&current.pathname.endsWith('/')&&target.pathname.endsWith('/index.html'))a.setAttribute('aria-current','page');});
fetch('data/config.json').then(r=>{if(!r.ok)throw Error('config');return r.json()}).then(c=>{const d=c.developer||{};if(typeof d.whatsapp==='string'&&/^https:\/\/wa\.me\/\d+$/.test(d.whatsapp))document.querySelectorAll('[data-contact-link]').forEach(a=>a.href=d.whatsapp);if(typeof d.portfolio==='string'&&d.portfolio.startsWith('https://'))document.querySelectorAll('[data-portfolio-link]').forEach(a=>a.href=d.portfolio);}).catch(()=>{});
})();