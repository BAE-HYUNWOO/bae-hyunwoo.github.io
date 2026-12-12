(() => {
  'use strict';
  const profile = '.v120-profile-photo';
  const proof = 'a.v8-proof.available, a.v8-proof[href]';
  const dialog = document.createElement('dialog');
  dialog.className = 'v141-lightbox';
  dialog.setAttribute('aria-label','Image preview');
  const image = document.createElement('img');
  const close = document.createElement('button');
  close.type='button'; close.className='v141-close'; close.textContent='×';
  close.setAttribute('aria-label','Close image preview');
  dialog.append(image,close); document.body.append(dialog);
  let previous = null, oldOverflow = '';
  function show(url, alt, trigger) {
    if(dialog.open) return;
    previous=trigger; oldOverflow=document.body.style.overflow;
    image.removeAttribute('src'); image.alt=alt || 'Image preview'; image.src=url;
    dialog.showModal(); document.body.style.overflow='hidden'; close.focus();
  }
  close.addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog) dialog.close();});
  dialog.addEventListener('close',()=>{document.body.style.overflow=oldOverflow; image.removeAttribute('src'); if(previous?.isConnected) previous.focus({preventScroll:true}); previous=null;});
  function activate(e){
    if(!(e.target instanceof Element)) return;
    const p=e.target.closest(profile), a=e.target.closest(proof);
    if(!p && !a) return;
    const url=p ? (p.currentSrc || p.src) : a.href;
    if(!url || !/\.(png|jpe?g|webp|gif|avif|svg)(?:[?#].*)?$/i.test(url)) return;
    e.preventDefault(); e.stopPropagation();
    show(url,p?.alt || a?.getAttribute('title') || 'Certificate',p || a);
  }
  document.addEventListener('click',activate,true);
  document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ') && e.target instanceof Element && e.target.matches(profile)) activate(e);});
  function enhance(){document.querySelectorAll(profile).forEach(p=>{if(!p.hasAttribute('tabindex'))p.tabIndex=0;if(!p.hasAttribute('role'))p.setAttribute('role','button');});}
  enhance(); new MutationObserver(records=>{for(const r of records)for(const n of r.addedNodes)if(n.nodeType===1&&(n.matches(profile)||n.querySelector(profile))){enhance();return;}}).observe(document.body,{childList:true,subtree:true});
})();
