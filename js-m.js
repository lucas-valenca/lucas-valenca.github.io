/* motor de scroll: cenas presas, sequência de quadros e revelações */
(()=>{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const S=[];let H=innerHeight;
const M=window.M={calm,cl,
  fx:(p,a,b)=>{const t=cl((p-a)/(b-a));return t*t*(3-2*t)},
  cena(el,fn){const s={el,fn,p:-1,t:0};S.push(s);med(s);return s},
  seq(cv,dir,n){
    const im=[],c=cv.getContext('2d');let last=-1,pos=0;
    const draw=()=>{const i=Math.round(pos*(n-1));let k=-1;for(let d=0;d<n&&k<0;d++){if(im[i-d]?.ok)k=i-d;else if(im[i+d]?.ok)k=i+d}
      if(k<0||k===last)return;last=k;const g=im[k];if(cv.width!==g.naturalWidth){cv.width=g.naturalWidth;cv.height=g.naturalHeight}
      c.clearRect(0,0,cv.width,cv.height);c.drawImage(g,0,0);cv.classList.add('ok')};
    /* um arquivo por animação, com os quadros em ordem de prioridade; desenha conforme chega */
    (async()=>{const r=(await fetch(dir)).body.getReader();let buf=new Uint8Array(0),ix=null,k=0;
      for(;;){const{done,value}=await r.read();if(value){const t=new Uint8Array(buf.length+value.length);t.set(buf);t.set(value,buf.length);buf=t}
        for(;;){const d=new DataView(buf.buffer,buf.byteOffset,buf.byteLength);
          if(!ix){if(buf.length<2||buf.length<2+n*6)break;ix=[...Array(n)].map((_,j)=>[d.getUint16(2+j*6),d.getUint32(4+j*6)]);buf=buf.slice(2+n*6);continue}
          if(k>=n||buf.length<ix[k][1])break;const[i,z]=ix[k++],g=im[i]=new Image;g.onload=()=>{g.ok=1;last=-1;draw()};g.src=URL.createObjectURL(new Blob([buf.slice(0,z)],{type:'image/webp'}));buf=buf.slice(z)}
        if(done)break}})().catch(()=>{});
    return p=>{pos=cl(p);draw()}
  },
  aviso(t,m){let d=document.getElementById('aviso');if(!d){d=document.createElement('dialog');d.id='aviso';d.innerHTML='<form method="dialog"><b></b><p class="msg"></p><p class="nt">Esta é uma página de amostra. Na versão do cliente, este botão abre o WhatsApp da loja com a mensagem acima já escrita.</p><button autofocus>Entendi</button></form>';document.body.append(d);d.addEventListener('click',e=>{if(e.target===d)d.close()})}
    d.querySelector('b').textContent=t;d.querySelector('.msg').textContent=m;d.showModal()}
};
function med(s){const r=s.el.getBoundingClientRect();s.y=r.top+scrollY;s.h=Math.max(1,r.height-H)}
const all=()=>{H=innerHeight;S.forEach(med)};
addEventListener('resize',all);addEventListener('load',all);document.fonts?.ready.then(all);new ResizeObserver(all).observe(document.documentElement);
(function f(){for(const s of S){s.t=cl((scrollY-s.y)/s.h);const d=s.t-s.p;if(s.p<0||calm)s.p=s.t;else if(Math.abs(d)>.0004)s.p+=d*.14;else if(s.q===s.p)continue;s.q=s.p;s.el.style.setProperty('--p',s.p.toFixed(4));s.fn&&s.fn(s.p)}requestAnimationFrame(f)})();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15,rootMargin:'0px 0px -6% 0px'});
document.documentElement.classList.add('js');document.querySelectorAll('[data-r]').forEach(e=>io.observe(e));
})();
