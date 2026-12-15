(function(){
 const overlay=()=>document.getElementById('ewPageLoader');
 function show(){const el=overlay();if(!el)return;el.classList.add('is-visible');el.setAttribute('aria-hidden','false');}
 function hide(){const el=overlay();if(!el)return;el.classList.remove('is-visible');el.setAttribute('aria-hidden','true');}
 window.showEastleighLoader=show;window.hideEastleighLoader=hide;
 document.addEventListener('DOMContentLoaded',()=>{
   const isProduct=document.documentElement.classList.contains('ew-product-loading');
   if(isProduct)show();else hide();
   document.addEventListener('click',e=>{
     const a=e.target.closest('a[href]');if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target==='_blank'||a.hasAttribute('download'))return;
     const raw=a.getAttribute('href')||'';if(!raw||raw.startsWith('#')||raw.startsWith('mailto:')||raw.startsWith('tel:')||raw.startsWith('javascript:'))return;
     let u;try{u=new URL(a.href,location.href)}catch(_){return;}
     if(u.origin!==location.origin)return;
     if(u.pathname===location.pathname&&u.search===location.search&&u.hash)return;
     show();
   },true);
 });
})();
