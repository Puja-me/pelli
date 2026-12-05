(function(){
const S=window.SITE,$=s=>document.querySelector(s),el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const base=S.siteUrl||location.origin,url=v=>base+'/invitations#'+v.id;
const share=v=>'https://wa.me/?text='+encodeURIComponent(`🚨 BREAKING NEWS 🚨\nPappu annam eppudu pedatav ra? ANSWER VACHESINDI!! 😎\n\n💍 Hemanth ❤️ Uma Lakshmi Sai\n🎬 ${v.title}:\n${url(v)}`);
const vid=v=>`<div class="vid"><video controls playsinline preload="none" poster="/${v.poster}"><source src="/${v.file}" type="video/mp4"></video></div>`;
const btns=v=>`<div class="btns"><a class="btn sm gold" target="_blank" rel="noopener" href="${share(v)}">Share on WhatsApp</a><a class="btn sm ghost" href="/${v.file}" download="${v.id}-invitation.mp4">Download</a></div>`;
S.videos.filter(v=>v.featured).forEach(v=>{const c=el('article','vc',vid(v)+`<h3>${esc(v.title)}</h3><p>${esc(v.sub)}</p>`+btns(v));c.id=v.id;$('#featured').append(c)});
const gal=$('#vgal');
S.videos.filter(v=>!v.featured).forEach(v=>{const c=el('article','vc',vid(v)+`<h3>${esc(v.title)}</h3><p>${esc(v.sub)}</p>`+btns(v));c.id=v.id;gal.append(c)});
const mc=$('#msgcard');
if(mc&&S.invitationText){mc.innerHTML=`<div class="msg"><div><p class="eyebrow" style="color:#e8c777">Forward it</p><h2 class="sub-h" style="text-align:left;margin:6px 0 10px">The WhatsApp <span class="gold">invitation</span></h2><p class="lead" style="color:#d6d0ec;margin:0 0 18px">Copy the full message and paste it into any chat or group, or send it straight from here.</p><div class="btns"><button class="btn gold" id="cpmsg">Copy message</button><a class="btn ghost" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(S.invitationText)}">Send on WhatsApp</a></div></div><pre class="bubble" id="msgtxt"></pre></div>`;
 $('#msgtxt').textContent=S.invitationText;$('#cpmsg').onclick=()=>navigator.clipboard.writeText(S.invitationText).then(()=>window.$toast('Invitation message copied'),()=>window.$toast('Could not copy'))}
const hl=()=>{document.querySelectorAll('.vc.hl').forEach(n=>n.classList.remove('hl'));const t=location.hash&&document.querySelector(location.hash);if(t){t.classList.add('hl');t.scrollIntoView({behavior:'smooth',block:'center'})}};addEventListener('hashchange',hl);setTimeout(hl,300);
document.addEventListener('play',e=>{document.querySelectorAll('video').forEach(v=>{if(v!==e.target)v.pause()})},true);
})();
