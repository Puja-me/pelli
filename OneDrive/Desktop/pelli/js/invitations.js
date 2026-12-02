(function(){
const S=window.SITE,$=s=>document.querySelector(s),el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const url=v=>location.origin+'/invitations.html#'+v.id;
const share=v=>'https://wa.me/?text='+encodeURIComponent(`Hop in, we are getting married! Watch the ${v.title} invitation from Hemanth & Uma Lakshmi Sai:\n${url(v)}`);
const vid=v=>`<div class="vid"><video controls playsinline preload="none" poster="/${v.poster}"><source src="/${v.file}" type="video/mp4"></video></div>`;
const btns=v=>`<div class="btns"><a class="btn sm gold" target="_blank" rel="noopener" href="${share(v)}">Share on WhatsApp</a><a class="btn sm ghost" href="/${v.file}" download="${v.id}-invitation.mp4">Download</a></div>`;
const f=S.videos.find(v=>v.featured);
if(f)$('#featured').innerHTML=`<div class="feat" id="${f.id}">${vid(f)}<div><p class="eyebrow">Start here</p><h2 style="margin:8px 0">${esc(f.title)}</h2><p class="lead">${esc(f.sub)}. The Shaadi Cab way of saying: hop in, we are getting married!</p>${btns(f)}</div></div>`;
const gal=$('#vgal');
S.videos.filter(v=>!v.featured).forEach(v=>{const c=el('article','vc',vid(v)+`<h3>${esc(v.title)}</h3><p>${esc(v.sub)}</p>`+btns(v));c.id=v.id;gal.append(c)});
gal.append(el('div','vc','<div class="soon">Engagement<br>invitation<br><small style="font-size:.9rem;font-family:var(--sans)">coming soon</small></div>'));
const hl=()=>{document.querySelectorAll('.vc.hl').forEach(n=>n.classList.remove('hl'));const t=location.hash&&document.querySelector(location.hash);if(t){t.classList.add('hl');t.scrollIntoView({behavior:'smooth',block:'center'})}};addEventListener('hashchange',hl);setTimeout(hl,300);
/* only one video plays at a time */
document.addEventListener('play',e=>{document.querySelectorAll('video').forEach(v=>{if(v!==e.target)v.pause()})},true);
})();
