(function(){
const $=id=>document.getElementById(id),M=document.createElement('div');
M.id='modal';M.innerHTML='<div class="mb"><h3>Reiniciar o checklist?</h3><p>Todas as marcações serão desmarcadas.</p><div class="mbt"><button data-c>Cancelar</button><button class="pri" data-o>Reiniciar</button></div></div>';document.body.appendChild(M);
$('reset').onclick=()=>M.classList.add('on');
M.querySelector('[data-c]').onclick=()=>M.classList.remove('on');
M.querySelector('[data-o]').onclick=()=>{M.classList.remove('on');$a('.step input[type=checkbox],#final input').forEach(b=>b.checked=false);$a('.stamp').forEach(x=>x.remove());upd();window.scrollTo({top:0,behavior:'smooth'})};
})();
