(function(){
const btns=[...document.querySelectorAll('[data-share]')];let busy=false;
async function share(){
 if(busy)return;busy=true;
 btns.forEach(b=>{b.dataset.t=b.textContent;b.textContent='⏳ Gerando PDF…'});
 try{
  const cv=await html2canvas(document.body,{scale:1.5,backgroundColor:'#fff',windowWidth:1000,onclone:d=>d.body.classList.add('exporting')});
  const {jsPDF}=window.jspdf;const pdf=new jsPDF({unit:'pt',format:'a4'});
  const W=pdf.internal.pageSize.getWidth(),H=pdf.internal.pageSize.getHeight(),ph=Math.floor(cv.width*H/W);
  for(let y=0,i=0;y<cv.height;y+=ph,i++){
   const h=Math.min(ph,cv.height-y),c=document.createElement('canvas');c.width=cv.width;c.height=h;
   const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,h);x.drawImage(cv,0,y,cv.width,h,0,0,cv.width,h);
   if(i)pdf.addPage();pdf.addImage(c.toDataURL('image/jpeg',.85),'JPEG',0,0,W,h*W/cv.width);
  }
  const blob=pdf.output('blob'),name='Checklist_Custos_Rota_IXC_Webfoco.pdf',file=new File([blob],name,{type:'application/pdf'});
  let done=false;
  if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:'Checklist de Custos e Rota — IXC'});done=true}catch(e){if(e&&e.name==='AbortError')done=true}}
  if(!done){let dl=null;try{dl=window.claude?await claude.use('downloads'):null}catch(e){}
   if(dl){try{await dl.save({filename:name,data:blob})}catch(e){}}else{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove()}}
 }catch(e){window.print()}
 btns.forEach(b=>b.textContent=b.dataset.t);busy=false;
}
btns.forEach(b=>b.onclick=share);
})();
