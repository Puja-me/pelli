(function(){
const $=s=>document.querySelector(s);if(!$('#wform'))return;
const list=$('#wlist'),note=$('#wnote'),COL=['#6b1a3c','#e2457e','#b8913f','#28a05a','#3a5fc8','#c8681f'];
let preview=false;const LS='shaadi_wishes_preview';
const ago=t=>{const s=(Date.now()-new Date(t))/1e3;if(s<60)return'just now';if(s<3600)return Math.floor(s/60)+' min ago';if(s<86400)return Math.floor(s/3600)+' h ago';return new Date(t).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})};
const color=n=>COL[[...n].reduce((a,c)=>a+c.charCodeAt(0),0)%COL.length];
function card(w,fresh){const d=document.createElement('article');d.className='w';
 const h=document.createElement('header'),av=document.createElement('div');av.className='av';av.style.setProperty('--c',color(w.name));av.textContent=(w.name.trim()[0]||'?').toUpperCase();
 const m=document.createElement('div'),b=document.createElement('b'),s=document.createElement('small');b.textContent=w.name;s.textContent=(w.relation?w.relation+' · ':'')+ago(w.created_at);m.append(b,s);h.append(av,m);
 const p=document.createElement('p');p.textContent=w.message;d.append(h,p);return d}
function render(ws){list.innerHTML='';if(!ws.length){list.innerHTML='<div class="empty">Be the first to leave a blessing for the couple.</div>';return}ws.forEach(w=>list.append(card(w)))}
const local=()=>{try{return JSON.parse(localStorage.getItem(LS)||'[]')}catch{return[]}};
function showNote(t){note.textContent=t;note.classList.add('show')}
async function load(){try{const r=await fetch('/api/wishes',{headers:{accept:'application/json'}});if(!r.ok)throw new Error(r.status);const j=await r.json();render(j.wishes||[])}
 catch(e){preview=true;showNote('Preview mode: the guest book database is not connected yet, so wishes are only saved in this browser.');render(local())}}
$('#wm').addEventListener('input',e=>$('#wc').textContent=e.target.value.length);
try{const n=localStorage.getItem('shaadi_name');if(n)$('#wn').value=n}catch{}
$('#wform').addEventListener('submit',async e=>{e.preventDefault();const btn=$('#wbtn'),body={name:$('#wn').value.trim(),relation:$('#wr').value,message:$('#wm').value.trim(),website:$('#wh').value};
 if(!body.name||!body.message)return;btn.disabled=true;btn.textContent='Sending…';
 try{let w;
  if(!preview){const r=await fetch('/api/wishes',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)});const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.error||r.status);w=j.wish||{...body,created_at:new Date().toISOString()};if(j.pending)window.$toast('Thank you! Your wish will appear once approved.');else window.$toast('Thank you! Your wish has been delivered ♥')}
  else{w={...body,created_at:new Date().toISOString()};const a=[w,...local()];localStorage.setItem(LS,JSON.stringify(a.slice(0,50)));window.$toast('Saved in preview mode')}
  try{localStorage.setItem('shaadi_name',body.name)}catch{}
  if(!(w&&w.pending)){const em=list.querySelector('.empty');if(em)em.remove();list.prepend(card(w))}
  $('#wm').value='';$('#wc').textContent='0'}
 catch(err){window.$toast(err.message==='429'?'Too many wishes, please wait a minute.':'Could not send. Please try again.')}
 btn.disabled=false;btn.textContent='Send wishes'});
load();setInterval(()=>{if(!preview&&!document.hidden)load()},60000);
})();
