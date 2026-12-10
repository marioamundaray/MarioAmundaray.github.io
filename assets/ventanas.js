/* Animación «La conciencia y sus ventanas». Requiere en la página:
   #vent-esc (svg), #vent-ctr, #vent-ct, #vent-cx, #vent-cl, #vent-cq, #vent-cap. */
(function(){
const EN=document.documentElement.lang==='en';
const S=EN?[
 {b:'La cosa',t:'La cosa',x:'Behind everything there is a continuous field, without shapes or colours of its own, that belongs to no one: a givenness with no place from which it appears, no concern to which it matters and no witness before whom it is present. It lacks the point, the warmth and the ring that will appear inside each window.',q:'la cosa is what lies on the other side of the glass and what makes the glass',p:'La cosa, manuscript, p. 12'},
 {b:'Windows',t:'Consciousness in each window',x:'Organized bodies appear that maintain themselves. What is given inside each of them is consciousness: the same givenness, now someone’s. Each window forms its own perspective on the same field rather than filtering an experience already made on the other side. A cell membrane is only a first sketch.',q:'Consciousness is givenness in a window, that is, experience insofar as it is someone’s; la cosa is that same givenness without a window.',p:'La cosa, manuscript, p. 17'},
 {b:'From, for, before',t:'The three relations',x:'Inside a window, givenness becomes someone’s through three fused relations: the place from which it appears (the point and its fan), the one for whom it matters (the warmth) and the witness before whom it is present (the ring).',q:'givenness, which the window does not supply, becomes someone’s through the place from which it appears, the one for whom it matters and the witness before whom it is present',p:'La cosa, manuscript, p. 60'},
 {b:'One by one',t:'The three, one by one',x:'The same three relations, taken apart so that each can be seen on its own. In ordinary experience they never appear like this: they are given fused.',
  sub:[
   {l:'From · the point and its fan: the place from which the experience appears.',q:'An experience appears from somewhere: it has a location, a point of origin given with it, normally the body.',p:'Three relations in the for-me-ness of experience, §1'},
   {l:'For · the warmth: the one to whom it matters.',q:'An experience matters to someone: it carries a valence for the organism whose regulation it concerns.',p:'Three relations in the for-me-ness of experience, §1'},
   {l:'Before · the ring: the witness before whom it is present.',q:'An experience is present before someone: there is a witness, a taking-in of what is given, prior to any reflection upon it.',p:'Three relations in the for-me-ness of experience, §1'}]},
 {b:'Separate changes',t:'They change separately',x:'In the clinic each relation can change while the other two persist. The “before” is never simply removed while experience continues: it fades or flickers.',
  sub:[
   {l:'Pain asymbolia: the “for” goes dark; the place and the witness remain.',q:'it hurts, but I don’t care',p:'La cosa, manuscript, p. 7'},
   {l:'Out-of-body experience: the “from” moves elsewhere.',q:'What is displaced there is the “from”, with the “for” and the “before” in place',p:'La cosa, manuscript, p. 60'},
   {l:'Sleepwalking: the “before” flickers; the body keeps orienting and reacting.',q:'the before is intermittent across episodes and sometimes within them',p:'Three relations in the for-me-ness of experience, §3.8'}]},
 {b:'Transparent window',t:'The transparent window',x:'The frame thins until it is almost invisible, yet it does not break: it no longer stands in the way, and there is still someone looking.',q:'A transparent window is still a window, with its frame and its courtyard',p:'La cosa, manuscript, p. 117'},
 {b:'Knowing itself',t:'Knowing itself',x:'Each time the window looks, the field changes: what it knows already includes that knowing. This is the condition of retroprogression.',q:'all knowing happens within what it knows and transforms it in knowing it',p:'La cosa, manuscript, p. 32'}
]:[
 {b:'La cosa',t:'La cosa',x:'Detrás de todo hay un campo continuo, sin formas ni colores propios, que no es de nadie: un darse sin lugar desde el que aparezca, sin interés al que importe y sin testigo ante el que se presente. Le faltan el punto, el calor y el anillo que aparecerán dentro de cada ventana.',q:'la cosa es lo que hay al otro lado del cristal y lo que hace el cristal',p:'La cosa, manuscrito, pág. 12'},
 {b:'Ventanas',t:'La conciencia en cada ventana',x:'Aparecen cuerpos organizados que se mantienen a sí mismos. Lo que se da dentro de cada uno es la conciencia: el mismo darse, ya de alguien. Cada ventana forma su propia perspectiva del mismo campo en lugar de filtrar una experiencia ya hecha al otro lado. La membrana de una célula es apenas un primer trazo.',q:'La conciencia es el darse en una ventana, es decir, la experiencia en cuanto es de alguien; la cosa es ese mismo darse sin ventana.',p:'La cosa, manuscrito, pág. 17'},
 {b:'Desde, para, ante',t:'Las tres relaciones',x:'Dentro de una ventana el darse se vuelve de alguien por tres relaciones fundidas: el lugar desde el que aparece (el punto y su abanico), a quien le importa (el calor) y el testigo ante el que se presenta (el anillo).',q:'el darse, que no lo pone la ventana, se vuelve de alguien mediante el lugar desde el que aparece, a quien le importa y el testigo ante el que se presenta',p:'La cosa, manuscrito, pág. 60'},
 {b:'Una por una',t:'Las tres, una por una',x:'Las mismas tres relaciones, separadas para ver cada una por sí sola. En la experiencia ordinaria nunca aparecen así: se dan fundidas.',
  sub:[
   {l:'Desde · el punto y su abanico: el lugar desde el que aparece la experiencia.',q:'Una experiencia aparece desde algún lugar: tiene una ubicación, un punto de origen dado con ella, normalmente el cuerpo.',p:'Three relations in the for-me-ness of experience, §1'},
   {l:'Para · el calor: a quien le importa.',q:'Una experiencia le importa a alguien: tiene una valencia para el organismo cuya regulación concierne.',p:'Three relations in the for-me-ness of experience, §1'},
   {l:'Ante · el anillo: el testigo ante el que se presenta.',q:'Una experiencia está presente ante alguien: hay un testigo, una recepción de lo dado, previa a toda reflexión sobre ello.',p:'Three relations in the for-me-ness of experience, §1'}]},
 {b:'Se alteran por separado',t:'Se alteran por separado',x:'En la clínica cada relación puede alterarse mientras las otras dos siguen. El «ante» nunca desaparece del todo mientras hay experiencia: se atenúa o se vuelve intermitente.',
  sub:[
   {l:'Asimbolia del dolor: se apaga el «para»; quedan el lugar y el testigo.',q:'me duele, pero no me importa',p:'La cosa, manuscrito, pág. 7'},
   {l:'Experiencia extracorporal: el «desde» se desplaza.',q:'Lo que ahí se desplaza es el «desde», con el «para» y el «ante» en su sitio',p:'La cosa, manuscrito, pág. 60'},
   {l:'Sonambulismo: el «ante» se vuelve intermitente; el cuerpo sigue orientándose y reaccionando.',q:'el «ante» es intermitente entre episodios y a veces dentro de ellos',p:'Three relations in the for-me-ness of experience, §3.8'}]},
 {b:'Ventana transparente',t:'La ventana transparente',x:'El marco se adelgaza hasta casi no verse, pero no se rompe: deja de interponerse y sigue habiendo alguien que mira.',q:'Una ventana transparente sigue siendo una ventana con su marco y su patio',p:'La cosa, manuscrito, pág. 117'},
 {b:'Conocerse',t:'Conocerse',x:'Cada vez que la ventana mira, el campo cambia: lo que conoce ya incluye ese conocer. Es la condición de retroprogresión.',q:'todo conocer ocurre dentro de lo que conoce y lo transforma al conocerlo',p:'La cosa, manuscrito, pág. 32'}
];
const L=EN?{cosa:'la cosa',ventana:'window',conciencia:'consciousness',membrana:'membrane, first sketch',desde:'from',para:'for',ante:'before',pausa:'Pause',seguir:'Play'}
          :{cosa:'la cosa',ventana:'ventana',conciencia:'conciencia',membrana:'membrana, primer trazo',desde:'desde',para:'para',ante:'ante',pausa:'Pausa',seguir:'Seguir'};
const s=document.getElementById('vent-esc'),ctr=document.getElementById('vent-ctr'),box=s.closest('.vent'),cap=document.getElementById('vent-cap');
if(!s||!ctr)return;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let step=0,sub=0,playing=!reduce,visible=false,timer;
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
ctr.innerHTML=S.map((o,i)=>`<button type="button" id="vent-b${i}" data-i="${i}" aria-pressed="false">${esc(o.b)}</button>`).join('')+`<button type="button" class="vent-play" id="vent-play"></button>`;
const arch=(x,y,w,h)=>{const r=w/2;return `M${x},${y+r}A${r},${r} 0 0 1 ${x+w},${y+r}L${x+w},${y+h}L${x},${y+h}Z`};
function field(W,H,op,cols){
 const band=H/6.5,Lw=Math.max(W/2,360);let r='';
 for(let i=0;i<8;i++){const y=band*i-band*.2,a=band*.42;let d=`M0,${y} Q${Lw/4},${y-a} ${Lw/2},${y}`;for(let x=Lw;x<=W+2*Lw+.1;x+=Lw/2)d+=` T${x},${y}`;
  r+=`<path d="${d}" fill="none" stroke-linecap="round" style="stroke:${cols[i%3]};stroke-width:${band*1.3}px"/>`}
 return `<g opacity="${op}"><g class="drift" style="--dx:${-Lw}px">${r}</g></g>`;
}
function draw(){
 const W=s.clientWidth,H=s.clientHeight;if(!W||!H)return;
 const nar=W<560,ww=Math.min(W*(nar?.44:.27),H*.54),wh=Math.min(ww*1.32,H*.78),cx=W*(nar?.4:.44),x0=cx-ww/2,y0=Math.max(H*(nar?.3:.08),H-wh-H*.12),cy=y0+wh*.66;
 const small=(nar?[[.7,.06,.2]]:[[.08,.5,.11],[.76,.14,.09],[.8,.58,.12]]).map(([fx,fy,fw])=>{const w=W*fw;return{x:W*fx,y:H*fy,w,h:w*1.32}});
 let o=`<defs><radialGradient id="vent-gp"><stop offset="0" stop-color="var(--v-para)" stop-opacity=".95"/><stop offset=".55" stop-color="var(--v-para)" stop-opacity=".45"/><stop offset="1" stop-color="var(--v-para)" stop-opacity="0"/></radialGradient><clipPath id="vent-cv"><path d="${arch(x0,y0,ww,wh)}"/></clipPath>${small.map((v,i)=>`<clipPath id="vent-cs${i}"><path d="${arch(v.x,v.y,v.w,v.h)}"/></clipPath>`).join('')}</defs>`;
 o+=`<rect width="${W}" height="${H}" style="fill:var(--v-luz)" opacity=".7"/>`+field(W,H,.45,['var(--v-bg)'])+`<text x="16" y="30" style="font-weight:600">${L.cosa}</text>`;
 o+=`<g class="ventanas">`;
 const ords=[['var(--v-a2)','var(--v-a3)','var(--v-a1)'],['var(--v-a3)','var(--v-a1)','var(--v-a2)'],['var(--v-a1)','var(--v-a3)','var(--v-a2)']],angs=[-18,14,28];
 small.forEach((v,i)=>{o+=`<g clip-path="url(#vent-cs${i})"><rect x="${v.x}" y="${v.y}" width="${v.w}" height="${v.h}" style="fill:var(--v-glass)" opacity=".7"/><g transform="rotate(${angs[i]} ${v.x+v.w/2} ${v.y+v.h/2})">${field(W,H,.6,ords[i])}</g><circle cx="${v.x+v.w/2}" cy="${v.y+v.h*.66}" r="3.5" style="fill:var(--v-ink)"/></g><path d="${arch(v.x,v.y,v.w,v.h)}" fill="none" style="stroke:var(--v-ink)" stroke-width="3"/><rect x="${v.x-5}" y="${v.y+v.h}" width="${v.w+10}" height="5" style="fill:var(--v-ink)"/>`});
 if(!nar){const mx=W*.08,my=H*.2;o+=`<circle cx="${mx}" cy="${my}" r="15" style="fill:var(--v-glass)" opacity=".5"/><circle cx="${mx}" cy="${my}" r="15" fill="none" style="stroke:var(--v-ink)" stroke-width="1.5" stroke-dasharray="3 4"/><text x="${mx+22}" y="${my+5}">${L.membrana}</text>`}
 o+=`</g>`;
 const rays=[];for(let k=0;k<9;k++){const a=(-160+k*17.5)*Math.PI/180;rays.push(`<line x1="${cx}" y1="${cy}" x2="${cx+Math.cos(a)*ww}" y2="${cy+Math.sin(a)*ww}"/>`)}
 const ra=ww*.37,rp=ww*.24,k=(Math.hypot(W,H)/ra).toFixed(2);
 o+=`<g class="ventanas"><g clip-path="url(#vent-cv)"><rect x="${x0}" y="${y0}" width="${ww}" height="${wh}" style="fill:var(--v-glass)" opacity=".75"/><g class="dentro">${field(W,H,.6,['var(--v-a1)','var(--v-a2)','var(--v-a3)'])}</g>
  <g class="rel"><g class="para"><circle class="pulso" cx="${cx}" cy="${cy}" r="${rp}" fill="url(#vent-gp)" style="transform-origin:${cx}px ${cy}px"/></g>
  <g class="ante"><circle class="giro" cx="${cx}" cy="${cy}" r="${ra}" fill="none" style="stroke:var(--v-ante);transform-origin:${cx}px ${cy}px" stroke-width="2.5" stroke-dasharray="5 7"/></g>
  <g class="desde" style="transform-origin:${cx}px ${cy}px"><g style="stroke:var(--v-ink)" stroke-width="1.2" opacity=".45">${rays.join('')}</g><circle cx="${cx}" cy="${cy}" r="6.5" style="fill:var(--v-ink)"/></g></g></g>
  <path class="marco" d="${arch(x0,y0,ww,wh)}" fill="none" style="stroke:var(--v-ink)" stroke-width="6"/><rect class="base" x="${x0-12}" y="${y0+wh}" width="${ww+24}" height="9" rx="2" style="fill:var(--v-ink)"/>
  <circle class="ola" cx="${cx}" cy="${cy}" r="${ra}" fill="none" style="stroke:var(--v-ante);transform-origin:${cx}px ${cy}px;--k:${k}" stroke-width="2"/><circle class="ola b" cx="${cx}" cy="${cy}" r="${ra}" fill="none" style="stroke:var(--v-ante);transform-origin:${cx}px ${cy}px;--k:${k}" stroke-width="2"/></g>`;
 const lx=x0+ww+18,a1=-40*Math.PI/180,pa=[cx+ra*Math.cos(a1),cy+ra*Math.sin(a1)],ya=Math.min(pa[1],cy-ww*.3),yp=cy-ww*.04,yd=cy+ww*.22;
 o+=`<text class="lab-v" x="${cx}" y="${Math.min(H-8,y0+wh+30)}" text-anchor="middle">${L.ventana}</text>`;
 const lcy=nar?y0-16:y0+wh*.28;
 o+=`<g class="lab-v" style="stroke:var(--v-mute)" stroke-width="1"><line x1="${nar?cx:x0-10}" y1="${nar?y0-10:lcy-5}" x2="${nar?cx:x0+ww*.2}" y2="${nar?y0+ww*.2:lcy-5}"/><text x="${nar?cx:x0-16}" y="${lcy}" text-anchor="${nar?'middle':'end'}" style="stroke:var(--v-bg);font-weight:600">${L.conciencia}</text></g>`;
 o+=`<g class="rel" style="stroke:var(--v-mute)" stroke-width="1"><g class="l-ante"><line x1="${pa[0]}" y1="${pa[1]}" x2="${lx-4}" y2="${ya}"/><text x="${lx}" y="${ya+5}" style="stroke:var(--v-bg)">${L.ante}</text></g><g class="l-para"><line x1="${cx+rp*.75}" y1="${cy-rp*.3}" x2="${lx-4}" y2="${yp}"/><text x="${lx}" y="${yp+5}" style="stroke:var(--v-bg)">${L.para}</text></g><g class="l-desde"><line x1="${cx+8}" y1="${cy+4}" x2="${lx-4}" y2="${yd}"/><text x="${lx}" y="${yd+5}" style="stroke:var(--v-bg)">${L.desde}</text></g></g>`;
 o+=despiece(W,H,nar,cx,cy);
 s.innerHTML=o;
}
function despiece(W,H,nar,cx,cy){
 const N=EN?[['from','where it appears from'],['for','to whom it matters'],['before','before whom it is present']]:[['desde','desde dónde aparece'],['para','a quién le importa'],['ante','ante quién se presenta']];
 let cards=[],o=`<g class="desp"><rect width="${W}" height="${H}" style="fill:var(--v-bg)" opacity=".86"/>`;
 for(let i=0;i<3;i++){let c;
  if(!nar){const cw=Math.min(W*.27,250),ch=Math.min(H*.56,250),gap=(W-3*cw)/4,x=gap+i*(cw+gap),y=(H-ch)/2,r=Math.min(cw,ch)*.2;c={x,y,w:cw,h:ch,ix:x+cw/2,iy:y+ch*.4,r,lx:x+cw/2,ly:y+ch*.78,sy:y+ch*.78+24,anc:'middle'}}
  else{const ch=(H-40)/3-8,cw=W-32,x=16,y=20+i*(ch+12),r=ch*.3;c={x,y,w:cw,h:ch,ix:x+ch*.55,iy:y+ch/2,r,lx:x+ch*1.1+10,ly:y+ch/2-2,sy:y+ch/2+20,anc:'start'}}
  cards.push(c)}
 cards.forEach((c,i)=>{
  let ic='';
  if(i===0){const rays=[];for(let k=0;k<7;k++){const a=(-150+k*20)*Math.PI/180;rays.push(`<line x1="${c.ix}" y1="${c.iy+c.r*.5}" x2="${(c.ix+Math.cos(a)*c.r*1.5).toFixed(1)}" y2="${(c.iy+c.r*.5+Math.sin(a)*c.r*1.5).toFixed(1)}"/>`)}
   ic=`<g style="stroke:var(--v-ink)" stroke-width="1.4" opacity=".55">${rays.join('')}</g><circle cx="${c.ix}" cy="${c.iy+c.r*.5}" r="7" style="fill:var(--v-ink)"/>`}
  else if(i===1){ic=`<circle class="pulso" cx="${c.ix}" cy="${c.iy}" r="${c.r*1.05}" fill="url(#vent-gp)" style="transform-origin:${c.ix}px ${c.iy}px"/>`}
  else{ic=`<circle class="giro" cx="${c.ix}" cy="${c.iy}" r="${c.r}" fill="none" style="stroke:var(--v-ante);transform-origin:${c.ix}px ${c.iy}px" stroke-width="3" stroke-dasharray="6 8"/>`}
  o+=`<rect x="${c.x}" y="${c.y}" width="${c.w}" height="${c.h}" rx="12" style="fill:var(--v-glass);stroke:var(--v-line)"/><g class="dc dc${i+1}">${ic}<text class="big" x="${c.lx}" y="${c.ly}" text-anchor="${c.anc}">${N[i][0]}</text><text class="sm" x="${c.lx}" y="${c.sy}" text-anchor="${c.anc}">${N[i][1]}</text></g>`});
 return o+'</g>';
}
new ResizeObserver(draw).observe(s);
function show(){
 const o=S[step];s.setAttribute('class',`st${step+1} sub${sub+1}`);
 document.getElementById('vent-ct').textContent=o.t;document.getElementById('vent-cx').textContent=o.x;
 document.getElementById('vent-cl').innerHTML=o.sub?o.sub.map((v,i)=>`<li class="${i===sub?'on':''}">${esc(v.l)}</li>`).join(''):'';
 const q=o.sub?o.sub[sub]:o,oq=EN?'“':'«',cq=EN?'”':'»';
 document.getElementById('vent-cq').innerHTML=`${oq}${esc(q.q)}${cq}<cite>${esc(q.p)}</cite>`;
 S.forEach((_,i)=>document.getElementById('vent-b'+i).setAttribute('aria-pressed',String(i===step)));
 document.getElementById('vent-play').textContent=playing?L.pausa:L.seguir;
}
function tick(){clearTimeout(timer);if(!playing||!visible)return;timer=setTimeout(()=>{advance();show();tick()},S[step].sub?4200:7000)}
/* Solo anunciar cambios al lector de pantalla cuando los provoca la persona, no en la reproducción automática. */
function user(){if(cap)cap.setAttribute('aria-live','polite')}
ctr.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;user();visible=true;if(b.id==='vent-play'){playing=!playing;if(playing)advance()}else{step=+b.dataset.i;sub=0}show();tick()});
/* Al pulsar Seguir se avanza en el acto, sin esperar el intervalo. */
function advance(){const o=S[step];if(o.sub&&sub<o.sub.length-1)sub++;else{step=(step+1)%S.length;sub=0}}
box.addEventListener('keydown',e=>{visible=true;if(e.key==='ArrowRight'){step=(step+1)%S.length;sub=0}else if(e.key==='ArrowLeft'){step=(step+S.length-1)%S.length;sub=0}else return;user();show();tick()});
/* Avanza sola solo mientras está a la vista. */
if('IntersectionObserver' in window){new IntersectionObserver(es=>{visible=es[0].isIntersecting;tick()},{threshold:.3}).observe(s)}else{visible=true}
show();tick();
})();
