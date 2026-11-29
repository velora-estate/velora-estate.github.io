(()=>{'use strict';
const V=window.Velora, district=document.getElementById('home-district'), cats=document.getElementById('home-categories'), featured=document.getElementById('home-featured');
V.load().then(items=>{for(const d of [...new Set(items.map(p=>p.district))])district.add(new Option(d,d));
const categories=[['studio','Студии'],['apartment','Квартиры'],['penthouse','Пентхаусы'],['villa','Виллы']];
cats.innerHTML=categories.map(([type,label])=>{const group=items.filter(p=>p.type===type);if(!group.length)return '';return '<a class="home-category" href="catalog.html?type='+type+'"><img src="'+V.escape(group[0].cover)+'" alt="" loading="lazy" decoding="async"><div><h3>'+label+'</h3><span>'+group.length+' '+(group.length===1?'объект':group.length<5?'объекта':'объектов')+' <svg class="v2-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg></span></div></a>'}).join('');
const f=items.filter(p=>p.isFeatured);const selection=[...f.filter(p=>p.deal==='rent').slice(0,2),...f.filter(p=>p.deal==='sale').slice(0,2)];featured.innerHTML=selection.map(V.card).join('');V.sync();
}).catch(()=>{cats.innerHTML='';featured.innerHTML='<p role="alert">Не удалось загрузить объекты. <a href="catalog.html">Открыть каталог</a></p>';});
})();