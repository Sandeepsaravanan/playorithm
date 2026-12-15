/* Playorithm: Mobile menu drawer and top bar behaviour. */
const Layout=(()=>{
  const body=document.body,btn=document.getElementById('menuBtn'),scrim=document.getElementById('scrim'),title=document.getElementById('topTitle');
  const open=()=>{body.classList.add('menu-open');btn.setAttribute('aria-expanded','true')};
  const close=()=>{body.classList.remove('menu-open');btn.setAttribute('aria-expanded','false')};
  btn.addEventListener('click',()=>body.classList.contains('menu-open')?close():open());
  scrim.addEventListener('click',close);
  document.addEventListener('keydown',ev=>{if(ev.key==='Escape')close()});
  matchMedia('(min-width:801px)').addEventListener('change',close);
  return{open,close,sync(n){title.textContent=n==='Sorting'?'Sorting Algorithms':n;close()}};
})();
