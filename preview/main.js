// Menu mobile
const btn=document.querySelector('.menu-btn'),menu=document.getElementById('menu');
btn?.addEventListener('click',()=>{const a=menu.classList.toggle('aberto');btn.setAttribute('aria-expanded',a)});

// Demo do hero: roda uma vez ao carregar
const msgs=[...document.querySelectorAll('.demo .msg')],res=document.querySelector('.reserva'),vet=document.querySelector('.vetor');
const reduz=matchMedia('(prefers-reduced-motion: reduce)').matches;
function desenhaVetor(){
  const d=document.querySelector('.demo'),a=document.querySelector('.zap'),b=document.querySelector('.agenda');
  if(!d||!a||!b)return;
  const r=d.getBoundingClientRect(),ra=a.getBoundingClientRect(),rb=b.getBoundingClientRect();
  const x1=ra.right-r.left-28,y1=ra.bottom-r.top,x2=rb.left-r.left+rb.width*.5,y2=rb.top-r.top;
  vet.setAttribute('viewBox',`0 0 ${r.width} ${r.height}`);
  vet.innerHTML=`<path pathLength="1" d="M${x1} ${y1} C ${x1} ${y1+22}, ${x2} ${y2-22}, ${x2} ${y2}"/><circle cx="${x1}" cy="${y1}" r="6"/><circle cx="${x2}" cy="${y2}" r="6"/>`;
}
desenhaVetor();addEventListener('resize',desenhaVetor);
if(reduz){msgs.forEach(m=>m.classList.add('on'));res?.classList.add('on');vet?.classList.add('on')}
else{
  msgs.forEach((m,i)=>setTimeout(()=>m.classList.add('on'),500+i*1100));
  setTimeout(()=>vet.classList.add('on'),500+msgs.length*1100);
  setTimeout(()=>res.classList.add('on'),500+msgs.length*1100+900);
}
