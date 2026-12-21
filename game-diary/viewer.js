export function bindViewer(){
const shots=[...document.querySelectorAll('.shot')],viewer=document.getElementById('viewer'),lightimg=document.getElementById('lightimg'),caption=document.getElementById('lightcaption');
let active=0,focusBefore=null;

function render(i){active=(i+shots.length)%shots.length;
const s=shots[active],im=s.querySelector('img');
lightimg.src=s.dataset.original;
document.getElementById('original').href=lightimg.src;
lightimg.alt=im.alt;
document.getElementById('lightcount').textContent=(active+1)+' / '+shots.length;
caption.replaceChildren(document.createTextNode(s.dataset.caption));
let detail=document.createElement('small');
detail.textContent=s.querySelector('small').textContent;
caption.append(detail);
}
shots.forEach((s,i)=>s.addEventListener('click',()=>{focusBefore=s;
render(i);
viewer.showModal();
document.body.style.overflow='hidden'}));
document.getElementById('close').onclick=()=>viewer.close();
document.getElementById('prev').onclick=()=>render(active-1);
document.getElementById('next').onclick=()=>render(active+1);
viewer.addEventListener('close',()=>{document.body.style.overflow='';
lightimg.removeAttribute('src');
focusBefore?.focus()});
viewer.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')render(active-1);
if(e.key==='ArrowRight')render(active+1)});

}