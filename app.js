const root=document.documentElement;document.querySelector('#theme').onclick=()=>{root.classList.toggle('light');try{localStorage.theme=root.classList.contains('light')?'light':'dark'}catch(e){}};fetch('profile.json').then(r=>r.json()).then(p=>{document.querySelectorAll('[data-apps]').forEach(e=>e.textContent=p.apps);document.querySelector('#play').href=p.playStore}).catch(()=>{});

(() => {
 const el = document.getElementById('tagline');
 if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
 const phrases = ['Senior Full Stack Developer','Hands-on Software Architect','Java & Spring Boot Specialist','Microservices Architect','Cloud Integration Engineer'];
 let i=0, n=0, deleting=false;
 function tick(){
   const phrase=phrases[i];
   n += deleting ? -1 : 1;
   el.textContent=phrase.slice(0,n);
   let delay=deleting?40:75;
   if(!deleting && n===phrase.length){deleting=true;delay=1800;}
   else if(deleting && n===0){deleting=false;i=(i+1)%phrases.length;delay=300;}
   setTimeout(tick,delay);
 }
 el.textContent=''; tick();
})();
