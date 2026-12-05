(function(){
const S=window.SITE,$=s=>document.querySelector(s),el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
window.$toast=m=>{const t=$('#toast');if(!t)return;t.textContent=m;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),3200)};
/* nav */
const nav=$('#nav'),links=$('#links');
const sc=()=>nav.classList.toggle('solid',scrollY>30);sc();addEventListener('scroll',sc,{passive:true});
$('#burger').onclick=()=>links.classList.toggle('open');links.onclick=e=>{if(e.target.tagName==='A')links.classList.remove('open')};
/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
const reveal=()=>document.querySelectorAll('.rv:not(.in)').forEach(n=>io.observe(n));
const fmtDate=d=>new Date(d+'T00:00:00').toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
const IC={cal:'<svg viewBox="0 0 24 24" fill="none" stroke="#8f6a22" stroke-width="2"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
 pin:'<svg viewBox="0 0 24 24" fill="none" stroke="#8f6a22" stroke-width="2"><path d="M12 22s7-6.3 7-12a7 7 0 10-14 0c0 5.7 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
 shirt:'<svg viewBox="0 0 24 24" fill="none" stroke="#8f6a22" stroke-width="2"><path d="M8 3L3 6l2 5 3-1v11h8V10l3 1 2-5-5-3a4 4 0 01-8 0z"/></svg>'};
/* ics */
function ics(ev){const v=S.venues[ev.venue]||{};const p=n=>String(n).padStart(2,'0');
 const [h,m]=ev.time.split(':').map(Number),d=ev.date.replace(/-/g,'');const end=h+(ev.durationHrs||3);
 const endD=end>=24?String(+d+1):d,eh=end%24;
 const t=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Shaadi Cab//EN','BEGIN:VEVENT','UID:'+ev.id+'@shaadicab',
 'DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').split('.')[0]+'Z',
 `DTSTART;TZID=Asia/Kolkata:${d}T${p(h)}${p(m)}00`,`DTEND;TZID=Asia/Kolkata:${endD}T${p(eh)}${p(m)}00`,
 `SUMMARY:${ev.name} · Hemanth & Uma Lakshmi Sai`,`LOCATION:${(v.name||'')+(v.address?', '+v.address:'')}`,
 `DESCRIPTION:Dress code: ${ev.dress}. Map: ${v.link||''}`,'END:VEVENT','END:VCALENDAR'].join('\r\n');
 const a=el('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/calendar'}));a.download=ev.id+'.ics';a.click();$toast('Added to your calendar file')}
/* events */
const g=$('#evgrid');
const MON=['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
if(g){S.events.forEach(ev=>{const v=S.venues[ev.venue],tbc=!ev.date,past=!!ev.past,c=el('article','ev rv'+(past?' past':''));c.style.setProperty('--c',ev.color);c.dataset.id=ev.id;
 const dd=tbc?'<b>?</b><span>SOON</span>':`<b>${+ev.date.slice(8)}</b><span>${MON[+ev.date.slice(5,7)-1]}</span>`;
 c.innerHTML=`${past?'<div class="done">COMPLETED ✓</div>':''}<div class="evhead"><div class="dbadge">${dd}</div><div><span class="tag">${esc(ev.tag)}</span><h3>${esc(ev.name)}</h3></div></div><div class="evb"><p class="blurb">${esc(ev.blurb)}</p>
 <div class="facts"><div class="fact ${tbc?'tbc':''}"><small>DATE</small><b>${tbc?'To be announced':fmtDate(ev.date).replace(/^\w+, /,'')}</b></div><div class="fact ${tbc?'tbc':''}"><small>${past?'STATUS':'TIME'}</small><b>${esc(ev.timeLabel||'To be announced')}</b></div></div>
 ${past?'':`<div class="row">${IC.pin}<div><b>${v?esc(v.name):'Venue to be announced'}</b><small>${v?esc(v.address):'We will share it here and on WhatsApp'}</small></div></div>
 <div class="row">${IC.shirt}<div><small>DRESS CODE</small><b style="font-weight:600">${esc(ev.dress)}</b></div></div>`}
 ${ev.warn?`<div class="warn">⚠️ ${esc(ev.warn)}</div>`:''}
 <div class="meme"><small>MEME OF THE DAY</small>${esc(ev.meme)}</div><div class="btns"></div></div>`;
 const b=c.querySelector('.btns');
 if(v){const a=el('a','btn sm','Open map');a.href=v.link;a.target='_blank';a.rel='noopener';b.append(a)}
 if(!tbc&&!past){const k=el('button','btn sm ghost','Add to calendar');k.onclick=()=>ics(ev);b.append(k)}
 g.append(c)})}
const ac=$('#acards');
if(ac)(S.attractions||[]).forEach(a=>ac.append(el('div','ac rv',`<q>${esc(a.quote)}</q><span>${esc(a.who)}</span>`)));
/* venues */
const vg=$('#vgrid');
if(vg){Object.values(S.venues).forEach(v=>{const c=el('article','venue rv');
 c.innerHTML=`<iframe loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Map of ${esc(v.name)}" src="https://www.google.com/maps?q=${encodeURIComponent(v.embedQuery)}&output=embed"></iframe>
 <div class="in"><span class="for">${esc(v.hosts)}</span><h3>${esc(v.name)}</h3><p>${esc(v.address)}</p><p>Plus code: <code>${esc(v.plus)}</code></p><div class="btns"><a class="btn sm" target="_blank" rel="noopener" href="${esc(v.link)}">Open in Google Maps</a><a class="btn sm ghost" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(v.embedQuery)}">Get directions</a></div></div>`;vg.append(c)})}
/* ticket */
const tk=$('#ticket');
if(tk){const hl=S.events.filter(e=>e.date&&!e.past);const row=e=>{const v=S.venues[e.venue];return `<li style="--c:${e.color}"><b>${esc(e.name)}</b><br>${new Date(e.date+'T00:00:00').toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short',year:'numeric'})} · ${esc(e.timeLabel)}<br>${esc(v.name)}<br><a target="_blank" rel="noopener" href="${esc(v.link)}">${esc(v.link.replace('https://',''))}</a></li>`};
 tk.innerHTML=`<div class="top"><span>RIDE RECEIPT · E-TICKET</span><span class="ok">CONFIRMED</span></div><h3>Haldi, Sangeet, Muhurtham &amp; Dinner</h3>
 <p class="sub">Passengers: you and your whole family.<br>Hosts: ${esc(S.couple.groom)} and ${esc(S.couple.bride)}.</p><ul class="tl">${hl.map(row).join('')}</ul><div class="tear"></div>
 <div class="two"><div><small>FARE</small><b>Your blessings and a few selfies</b></div><div><small>PAYMENT</small><b>Gifts optional, hugs mandatory</b></div></div>
 <div class="cancel"><small>CANCELLATION POLICY</small><b>None. The food is non-refundable.</b></div>
 <div class="wa"><div><small>RSVP ON WHATSAPP</small><b>${esc(S.whatsapp.display)}</b></div><span>Tell us how many are<br>riding with you</span></div><div class="bar"></div><p class="scan">SCAN AT THE BUFFET COUNTER</p>`}
const rev=$('#rev');
if(rev){S.events.filter(e=>!e.past).forEach(e=>{const l=el('label','',`<input type="checkbox" value="${esc(e.name)}" ${e.date?'checked':''}> ${esc(e.name)}`);rev.append(l)});
 $('#rsvpform').onsubmit=ev=>{ev.preventDefault();const ch=[...rev.querySelectorAll('input:checked')].map(i=>i.value).join(', ')||'—';
  const msg=`Hi ${S.couple.groom} & ${S.couple.bride}! RSVP for the wedding celebrations.\n\nName: ${$('#rn').value.trim()}\nGuests: ${$('#rg').value}\nEvents: ${ch}${$('#rm').value.trim()?'\nNote: '+$('#rm').value.trim():''}`;
  open(`https://wa.me/${S.whatsapp.number}?text=${encodeURIComponent(msg)}`,'_blank','noopener');$toast('Opening WhatsApp…')}}
/* countdown */
const cd=$('#count');
if(cd){const first=S.events.find(e=>e.date&&!e.past);const T=new Date(`${first.date}T${first.time}:00+05:30`).getTime();
 const tick=()=>{let d=T-Date.now();if(d<=0){cd.innerHTML='<b class="gold" style="font-family:var(--serif);font-size:2.2rem">The celebrations are on!</b>';$('#countnote').textContent='Hop in. We are on our way.';return}
  const D=Math.floor(d/864e5),h=Math.floor(d%864e5/36e5),m=Math.floor(d%36e5/6e4),s=Math.floor(d%6e4/1e3);
  cd.innerHTML=[[D,'Days'],[h,'Hours'],[m,'Mins'],[s,'Secs']].map(([n,l])=>`<div><b>${String(n).padStart(2,'0')}</b><small>${l}</small></div>`).join('');
  const t=`Maps says: ${D} day${D===1?'':'s'} to the party.`;$('#countnote').textContent=t};tick();setInterval(tick,1000)}
/* festive decor */
const gl=$('#garland');
if(gl){const cols=['#ffb703','#ff8a1f','#f7b500','#ff6b1a','#e2457e'];const n=Math.round(innerWidth/70);
 for(let i=0;i<n;i++){const st=el('div','strand');st.style.left=(i/(n-1)*100)+'%';st.style.animationDelay=(-Math.random()*4)+'s';st.style.animationDuration=(3.8+Math.random()*2)+'s';
  const len=3+Math.floor(Math.random()*(innerWidth<600?5:8)),sz=innerWidth<600?15:20;for(let j=0;j<len;j++){const b=el('b');b.style.setProperty('--s',(sz-(j>len-3?4:0))+'px');b.style.setProperty('--c',cols[(i+j)%cols.length]);st.append(b)}gl.append(st)}}
const pt=$('#petals');
if(pt&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const cols=['#ff9f1c','#ffcf3a','#e2457e','#ffb4c8'];
 for(let i=0;i<16;i++){const p=el('i');p.style.left=Math.random()*100+'%';p.style.setProperty('--w',(8+Math.random()*9)+'px');p.style.setProperty('--c',cols[i%4]);p.style.setProperty('--d',(9+Math.random()*9)+'s');p.style.setProperty('--l',(-Math.random()*14)+'s');p.style.setProperty('--x',(Math.random()*160-80)+'px');pt.append(p)}}
const hv=$('#hv'),sn=$('#snd');
if(hv&&sn){sn.onclick=()=>{hv.muted=!hv.muted;sn.textContent=hv.muted?'🔇 Tap for sound':'🔊 Sound on';if(!hv.muted)hv.play()};hv.play&&hv.play().catch(()=>{})}
reveal();
})();
