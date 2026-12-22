const COL=['#0F2D59','#4BACC6','#8064A2','#F79646','#4F81BD','#6E9B2E','#C0504D'],K3='wf_cfg_v3',DEFAULT=window.WF_CONFIG;
const $a=q=>[...document.querySelectorAll(q)],$i=id=>document.getElementById(id);
const esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const txt=h=>h.replace(/<[^>]*>/g,'').replace(/&nbsp;/g,' ').trim();
const stepDone=s=>[...s.querySelectorAll('input')].every(i=>i.checked);
const item=(g,h,c)=>{const t='<label><input type="checkbox"'+(c?' checked':'')+'><span>'+h+'</span></label>';return g?t:'<li>'+t+'</li>'};
const cardHTML=(i,t,items,ck)=>'<section class="step" id="s'+(i+1)+'" data-n="'+(i+1)+'"><div class="hd"><span class="num" style="background:'+COL[i%COL.length]+'">'+(i+1)+'</span><h2>'+esc(t)+'</h2></div><ul class="chk">'+items.map((h,j)=>item(false,h,ck[j])).join('')+'</ul></section>';
const validCfg=c=>!!c&&Array.isArray(c.c)&&c.c.length>0&&c.c.every(x=>x&&typeof x.t==='string'&&x.t.trim()&&Array.isArray(x.i)&&x.i.length>0&&x.i.every(v=>typeof v==='string'&&txt(v)))&&Array.isArray(c.q)&&c.q.length>0&&c.q.every(v=>typeof v==='string'&&txt(v));
function renumber(){$a('.step').forEach((s,i)=>{s.id='s'+(i+1);s.dataset.n=i+1;const n=s.querySelector('.num');n.textContent=i+1;n.style.background=COL[i%COL.length]});flow()}
function flow(){
 const cs=$a('.step');let y=50,n='<g class="fn ends" data-step="0" data-go="cards"><rect x="200" y="10" width="200" height="40" rx="20"/><text x="300" y="30">▶ Início da OS</text></g>',a='';
 const ar=b=>{a+='<path class="ln" d="M300 '+y+'V'+(y+b)+'" marker-end="url(#ar)"/>';y+=b};
 cs.forEach((s,i)=>{const c=COL[i%COL.length],t=s.querySelector('h2').textContent.trim(),k=s.querySelectorAll('.chk label').length,tt=esc(t.length>24?t.slice(0,23)+'…':t),last=i===cs.length-1;
  ar(22);
  n+='<g class="fn" style="--c:'+c+'" data-step="'+(i+1)+'" data-go="s'+(i+1)+'"><rect class="card" x="150" y="'+y+'" width="300" height="64" rx="12"/><rect class="bar" x="150" y="'+y+'" width="8" height="64" rx="4"/><circle cx="188" cy="'+(y+32)+'" r="17" fill="'+c+'"/><text class="bn" x="188" y="'+(y+32)+'">'+(i+1)+'</text><text class="t" x="216" y="'+(y+27)+'">'+tt+'</text><text class="sub" x="216" y="'+(y+45)+'">'+k+' tópico'+(k>1?'s':'')+'</text><text class="st" x="436" y="'+(y+37)+'"></text></g>';
  y+=64;ar(22);
  n+='<g class="fn gate" '+(last?'data-end="1"':'data-step="'+(i+1)+'"')+'><rect x="205" y="'+y+'" width="190" height="28" rx="14"/><text x="300" y="'+(y+14)+'">'+(last?'🔓 Libera checklist rápido':'🔓 Libera etapa '+(i+2))+'</text></g>';y+=28});
 ar(22);n+='<g class="fn ends" data-end="1" data-go="final"><rect x="190" y="'+y+'" width="220" height="40" rx="20"/><text x="300" y="'+(y+20)+'">✅ Margem do dia correta</text></g>';y+=40;
 $i('flowbox').innerHTML='<svg viewBox="0 0 700 '+(y+10)+'" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fluxograma do checklist"><defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#8A94A6"/></marker></defs><g stroke-linecap="round">'+a+'</g>'+n+'</svg>';
}
function render(cfg){
 const old=$a('.step').map(s=>({k:[...s.querySelectorAll('.chk input')].map(i=>i.checked),st:(s.querySelector('.stamp')||{}).textContent||''})),oq=$a('#final input').map(i=>i.checked);
 $i('cards').innerHTML=cfg.c.map((c,i)=>cardHTML(i,c.t,c.i,c.k||(old[i]&&old[i].k)||[])).join('');
 $a('.step').forEach((s,i)=>{const st=cfg.c[i].st!==undefined?cfg.c[i].st:(old[i]&&old[i].st);if(st){const sp=document.createElement('span');sp.className='stamp';sp.textContent=st;s.querySelector('.hd').appendChild(sp)}});
 $i('final').querySelector('.grid').innerHTML=cfg.q.map((h,j)=>item(true,h,oq[j])).join('');
 flow();upd();if(window.WF&&WF.after)WF.after();
}
function upd(){
  const all=$a('.step input[type=checkbox]'),st=$a('.step'),q=$a('#final input'),fin=$i('final');
  let ok=true,seen=false;
  all.forEach(b=>{if(seen)b.checked=false;b.disabled=!ok;if(!b.checked){ok=false;seen=true}});
  let cur=st.findIndex(s=>!stepDone(s));const allDone=cur===-1;if(allDone)cur=st.length;
  st.forEach((s,i)=>{s.classList.toggle('locked',i>cur);s.classList.toggle('done',i<cur);s.classList.toggle('current',i===cur)});
  fin.classList.toggle('locked',!allDone);
  q.forEach(x=>{x.disabled=!allDone;if(!allDone)x.checked=false});
  const d=all.filter(b=>b.checked).length;
  $i('fill').style.width=(all.length?d/all.length*100:0)+'%';
  $i('ptxt').textContent=d+' de '+all.length+' itens conferidos';
  document.querySelectorAll('.fn').forEach(g=>{
    g.classList.remove('done','cur','lock');let c;
    if(g.dataset.end)c=allDone?'done':'lock';
    else{const k=+g.dataset.step-1;c=k<cur?'done':(k===cur&&!g.classList.contains('gate'))?'cur':'lock'}
    g.classList.add(c);const ic=g.querySelector('.st');if(ic)ic.textContent=c==='done'?'✔':c==='cur'?'▶':'🔒';
  });
}
document.addEventListener('change',e=>{const b=e.target;
  if(b.matches('.step input[type=checkbox]')){const all=$a('.step input[type=checkbox]');if(!b.checked)all.slice(all.indexOf(b)+1).forEach(x=>x.checked=false);
    const s=b.closest('.step');upd();
    if(b.checked&&stepDone(s)){const nx=s.nextElementSibling;if(nx&&nx.classList.contains('step'))setTimeout(()=>nx.scrollIntoView({behavior:'smooth',block:'center'}),250)}}
  else if(b.matches('#final input'))upd()});
document.addEventListener('click',e=>{const g=e.target.closest('.fn');if(!g)return;const t=$i(g.dataset.go);if(t)t.scrollIntoView({behavior:'smooth',block:'center'})});
function tip(t){let e=$i('tip');if(!e){e=document.createElement('div');e.id='toast';e.style.bottom='90px';document.body.appendChild(e)}e.id='toast';e.textContent=t;e.classList.add('on');clearTimeout(tip.t);tip.t=setTimeout(()=>e.classList.remove('on'),2200)}
document.addEventListener('click',e=>{const l=e.target.closest('.chk label,#final .grid label');if(!l)return;const i=l.querySelector('input');if(i&&i.disabled)tip(l.closest('#final')?'Conclua todas as etapas para liberar o checklist rápido':'Marque o item anterior para liberar este')});
window.WF={COL,DEFAULT,item,cardHTML,render,renumber,flow,txt,validCfg,K:K3};
try{localStorage.removeItem(K3)}catch(e){}
render(DEFAULT);
