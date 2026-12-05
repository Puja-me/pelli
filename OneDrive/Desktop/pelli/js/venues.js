(function(){
const S=window.SITE,$=s=>document.querySelector(s),el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const live=S.events.filter(e=>e.date&&!e.past);
const dstr=d=>new Date(d+'T00:00:00').toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long'});
const vkey=Object.fromEntries(Object.entries(S.venues).map(([k,v])=>[k,v]));
/* day-by-day */
const days={};live.forEach(e=>(days[e.date]=days[e.date]||[]).push(e));
Object.keys(days).sort().forEach((d,i)=>{const c=el('article','day rv');
 c.innerHTML=`<div class="dh"><span>DAY ${i+1}</span><h3>${dstr(d)}</h3></div>`+days[d].map(e=>{const v=S.venues[e.venue];return `<div class="drow" style="--c:${e.color}"><i></i><div><b>${esc(e.name)}</b><small>${esc(e.timeLabel)}</small></div><div class="dv">${esc(v.name)}<small>${esc(v.area)}</small></div></div>`}).join('');
 $('#days').append(c)});
/* venues */
Object.entries(S.venues).forEach(([k,v],i)=>{const evs=live.filter(e=>e.venue===k);const c=el('article','vbig rv');
 const share='https://wa.me/?text='+encodeURIComponent(`📍 ${v.name}\n${v.address}\n🗺️ ${v.link}`);
 c.innerHTML=`<div class="vmap"><iframe loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Map of ${esc(v.name)}" src="https://www.google.com/maps?q=${encodeURIComponent(v.embedQuery)}&output=embed"></iframe></div>
 <div class="vinfo"><span class="for">VENUE ${i+1} · ${esc(v.hosts)}</span><h3>${esc(v.name)}</h3><p class="addr">${esc(v.address)}</p><p class="plus">Plus code <code>${esc(v.plus)}</code></p>
 <div class="vev">${evs.map(e=>`<div class="drow" style="--c:${e.color}"><i></i><div><b>${esc(e.name)}</b><small>${dstr(e.date)} · ${esc(e.timeLabel)}</small></div></div><p class="vdress">Dress code: ${esc(e.dress)}</p>`).join('')}</div>
 <div class="btns"><a class="btn sm" target="_blank" rel="noopener" href="${esc(v.link)}">Open in Google Maps</a><a class="btn sm gold" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(v.embedQuery)}">Get directions</a><button class="btn sm ghost" data-copy="${esc(v.name+', '+v.address)}">Copy address</button><a class="btn sm ghost" target="_blank" rel="noopener" href="${share}">Share on WhatsApp</a></div></div>`;
 $('#vlist').append(c)});
document.addEventListener('click',e=>{const b=e.target.closest('[data-copy]');if(!b)return;navigator.clipboard.writeText(b.dataset.copy).then(()=>window.$toast('Address copied'),()=>window.$toast('Could not copy'))});
$('#lostwa').href=`https://wa.me/${S.whatsapp.number}?text=${encodeURIComponent('Hi! I am on my way to the celebrations but need help finding the venue.')}`;
document.querySelectorAll('.rv').forEach(n=>n.classList.add('in'));
})();
