
/* === Logo animé Clipia (sphère + anneaux + arborescences) ===
   Injecté ici, EN TÊTE du fichier partagé, pour s'exécuter sur toutes les
   pages avant le reste du script (sur telechargements.html, #player est
   absent et le code historique ci-dessous s'arrête : le logo doit donc
   être posé avant). Remplace l'ancien <img> logo.png (image opaque qui
   formait le « carré ») par un SVG 100 % transparent et animé en CSS.
   Aucun fond, aucune bordure, aucune ombre sur le conteneur. */
(function(){
  var a=document.querySelector('.nav .logo');
  if(!a||a.querySelector('svg'))return;
  a.setAttribute('aria-label','Clipia X10 Ultra — Accueil');
  a.innerHTML=
  '<svg class="lg-svg" viewBox="0 0 230 64" role="img" aria-label="Clipia X10 Ultra" xmlns="http://www.w3.org/2000/svg">'
  +'<defs>'
  +'<radialGradient id="lgCore" cx="38%" cy="34%" r="80%">'
  +'<stop offset="0%" stop-color="#BFF3FF"/><stop offset="35%" stop-color="#00D9FF"/>'
  +'<stop offset="72%" stop-color="#8055FF"/><stop offset="100%" stop-color="#3D1E9E"/>'
  +'</radialGradient>'
  +'<radialGradient id="lgHalo" cx="50%" cy="50%" r="50%">'
  +'<stop offset="0%" stop-color="#00D9FF" stop-opacity=".55"/>'
  +'<stop offset="55%" stop-color="#8055FF" stop-opacity=".28"/>'
  +'<stop offset="100%" stop-color="#8055FF" stop-opacity="0"/>'
  +'</radialGradient>'
  +'<linearGradient id="lgBranch" x1="0" y1="0" x2="1" y2="0">'
  +'<stop offset="0%" stop-color="#00D9FF"/><stop offset="100%" stop-color="#B45CFF"/>'
  +'</linearGradient>'
  +'<linearGradient id="lgRing" x1="0" y1="0" x2="1" y2="1">'
  +'<stop offset="0%" stop-color="#00D9FF"/><stop offset="100%" stop-color="#8055FF"/>'
  +'</linearGradient>'
  +'</defs>'
  /* Arborescences : branches lumineuses vers la droite (direction de la navigation) */
  +'<g class="lg-branches" stroke="url(#lgBranch)">'
  +'<path class="lg-branch" d="M48 32 C 82 29, 122 29, 178 26"/>'
  +'<path class="lg-branch b2" d="M50 27 C 86 17, 132 13, 184 9"/>'
  +'<path class="lg-branch b3" d="M50 37 C 86 47, 132 51, 184 55"/>'
  +'<path class="lg-branch b4" d="M118 29 C 138 22, 156 18, 176 12"/>'
  +'<path class="lg-branch b5" d="M116 48 C 136 53, 154 56, 172 59"/>'
  +'<path class="lg-branch b6" d="M96 20 C 112 12, 128 8, 148 5"/>'
  +'</g>'
  +'<g fill="#00D9FF">'
  +'<circle class="lg-node" cx="178" cy="26" r="2.6"/>'
  +'<circle class="lg-node d1" cx="184" cy="9" r="2.2" fill="#B45CFF"/>'
  +'<circle class="lg-node d2" cx="184" cy="55" r="2.2" fill="#B45CFF"/>'
  +'<circle class="lg-node d3" cx="176" cy="12" r="1.8"/>'
  +'<circle class="lg-node d4" cx="172" cy="59" r="1.8"/>'
  +'<circle class="lg-node d2" cx="148" cy="5" r="1.6"/>'
  +'<circle class="lg-node d1" cx="205" cy="24" r="2"/>'
  +'<circle class="lg-node d3" cx="212" cy="40" r="1.7" fill="#B45CFF"/>'
  +'<path class="lg-branch b3" stroke="url(#lgBranch)" fill="none" d="M178 26 C 192 24, 200 24, 205 24"/>'
  +'<path class="lg-branch b5" stroke="url(#lgBranch)" fill="none" d="M184 55 C 196 50, 204 45, 212 40"/>'
  +'</g>'
  /* Halo + sphère centrale pulsante */
  +'<circle class="lg-halo" cx="34" cy="32" r="21" fill="url(#lgHalo)"/>'
  +'<circle class="lg-core" cx="34" cy="32" r="12.5" fill="url(#lgCore)"/>'
  +'<circle cx="29.5" cy="27" r="3.6" fill="#FFFFFF" opacity=".75"/>'
  /* Anneaux en rotation continue, inclinaisons et vitesses différentes */
  +'<g class="lg-ring r1"><ellipse cx="34" cy="32" rx="25" ry="9" transform="rotate(-18 34 32)" fill="none" stroke="url(#lgRing)" stroke-width="1.7"/></g>'
  +'<g class="lg-ring r2"><ellipse cx="34" cy="32" rx="27" ry="10.5" transform="rotate(24 34 32)" fill="none" stroke="url(#lgRing)" stroke-width="1.3" opacity=".85"/></g>'
  +'<g class="lg-ring r3"><ellipse cx="34" cy="32" rx="23" ry="8" transform="rotate(64 34 32)" fill="none" stroke="#00D9FF" stroke-width="1.1" opacity=".65"/></g>'
  +'</svg>';
})();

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
