(function(){
const $=id=>document.getElementById(id),nm=$('opName'),os=$('opOS');
const hhmm=()=>new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});
function tick(){const d=new Date();$('clock').textContent=d.toLocaleTimeString('pt-BR');$('date').textContent=d.toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'})}
setInterval(tick,1000);tick();
try{nm.value=localStorage.getItem('wf_name')||''}catch(e){}
function hint(){
 const st=[...document.querySelectorAll('.step')],i=st.findIndex(s=>!s.classList.contains('done')),h=$('hint');let t,c='';
 if(!nm.value.trim()||!os.value.trim()){t='✍ Informe seu nome e o nº da OS (saem no PDF) e siga as etapas';c=''}
 else if(i<0){t='✅ Tudo confirmado — compartilhe o PDF com o supervisor';c='ok'}
 else{const s=st[i];t='▶ '+nm.value.trim()+', siga a etapa '+(i+1)+' ('+s.querySelectorAll('input:checked').length+'/'+s.querySelectorAll('input').length+')'}
 h.textContent=t;h.className='hint '+c;
}
function stamp(){document.querySelectorAll('.step').forEach(s=>{let t=s.querySelector('.stamp');const d=s.classList.contains('done');
 if(d&&!t){t=document.createElement('span');t.className='stamp';t.textContent='🕒 '+hhmm();s.querySelector('.hd').appendChild(t)}else if(!d&&t)t.remove()})}
const _u=window.upd;window.upd=function(){_u();hint();stamp()};
[nm,os].forEach(i=>i.addEventListener('input',()=>{try{localStorage.setItem('wf_name',nm.value)}catch(e){}window.upd()}));
window.upd();
})();
