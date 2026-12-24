(()=>{
 const toc=document.querySelector('.simple-academy-sidebar .simple-academy-toc');
 if(!toc)return;
 const items=[...toc.querySelectorAll('a[href^="#"]')].map(a=>{
   const id=decodeURIComponent(a.hash.slice(1));
   return {a,section:document.getElementById(id)};
 }).filter(x=>x.section);
 if(!items.length)return;
 let pending=false;
 function update(){
   pending=false;
   const marker=Math.min(180,window.innerHeight*0.3);
   let current=items[0];
   for(const item of items){if(item.section.getBoundingClientRect().top<=marker)current=item;else break;}
   if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-4)current=items[items.length-1];
   for(const item of items){if(item===current)item.a.setAttribute('aria-current','location');else item.a.removeAttribute('aria-current');}
 }
 function schedule(){if(!pending){pending=true;requestAnimationFrame(update);}}
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);
 addEventListener('load',schedule);schedule();
})();
