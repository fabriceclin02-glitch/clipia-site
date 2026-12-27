
const dlg=document.getElementById('player');
function openVideo(src,titre,desc,dl){
  const v=document.getElementById('pv');v.src=src;
  document.getElementById('pt').textContent=titre;
  document.getElementById('pd').textContent=desc;
  const a=document.getElementById('pdl');a.href=dl;
  dlg.showModal();v.play().catch(()=>{});
}
function closeVideo(){const v=document.getElementById('pv');v.pause();v.removeAttribute('src');v.load();dlg.close();}
dlg.addEventListener('click',e=>{if(e.target===dlg)closeVideo();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&dlg.open)closeVideo();});
function filtre(cat,btn){
  document.querySelectorAll('.chip').forEach(c=>c.classList.remove('act'));btn.classList.add('act');
  const q=(document.getElementById('q')||{value:''}).value.toLowerCase();
  document.querySelectorAll('.fiche').forEach(f=>{
    const ok=(cat==='toutes'||f.dataset.cat===cat)&&(!q||f.dataset.txt.includes(q));
    f.style.display=ok?'':'none';});
  const vide=document.getElementById('vide');
  if(vide){const any=[...document.querySelectorAll('.fiche')].some(f=>f.style.display!=='none');vide.style.display=any?'none':'';}
}
function cherche(){const act=document.querySelector('.chip.act');filtre(act?act.dataset.cat:'toutes',act||document.querySelector('.chip'));}
