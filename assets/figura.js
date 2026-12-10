/* Figura «Disociaciones parciales de las tres relaciones». Datos del preprint (§3 y §4). */
(function(){
const tb=document.getElementById('f3-tb');if(!tb)return;
const EN=document.documentElement.lang==='en';
const R=EN?[
 {n:'Ordinary wakefulness',s:'reference',g:['f','f','f'],c:'—',ref:1,x:'The three relations are given together: experience appears from the body, matters to the organism and is present before a witness, prior to any reflection on it.',src:'Preprint, §1–2'},
 {n:'Pain asymbolia',s:'insular lesion',g:['i','e','f'],c:'Insula',x:'The patient perceives, localizes and describes the painful stimulus but shows no distress and no avoidance: the “for” is absent or strongly attenuated. That the “from” remains intact is a plausible inference: the patient’s standpoint was not measured.',src:'Berthier, Starkstein & Leiguarda, 1988 · §3.1'},
 {n:'Opioid analgesia',s:'graded version',g:['i','h','f'],c:'Mu-opioid system',x:'“The pain is still there, but it no longer bothers me.” Activation of the mu-opioid system reduces sensory and affective pain ratings separately, as a distinct regulation of the two dimensions requires.',src:'Zubieta et al., 2001 · §3.1'},
 {n:'Empathy for pain',s:'watching a partner in pain',g:['f','f','f'],gs:['','no bodily location',''],c:'Anterior insula and anterior cingulate; not somatosensory cortex',x:'Another’s pain matters and is unpleasant without being felt anywhere in one’s own body. What dissociates from the “for” is the bodily location of the content, not the “from”: with asymbolia it forms a double dissociation between location and affect.',src:'Singer et al., 2004 · §3.2'},
 {n:'Out-of-body experience',s:'spontaneous or induced',g:['d','f','f'],c:'Temporoparietal junction',x:'The scene is perceived from outside the physical body while contents, valence and awareness continue. The “from” is displaced without being lost, and its position can be manipulated experimentally.',src:'Blanke & Metzinger, 2009; Ionta et al., 2011 · §3.3'},
 {n:'Athymhormia',s:'loss of psychic self-activation',g:['f','e','f'],gs:['','with drive',''],c:'Basal ganglia, bilateral',x:'Hours without spontaneous thought, action or affect; the patient responds when prompted and describes the state afterwards. The witness does not depend on anything mattering, and losing the “for” is not losing consciousness.',src:'Habib & Poncet, 1988; Laplane et al., 1989 · §3.4'},
 {n:'Open-monitoring meditation',s:'experienced practitioners',g:['w','h','f'],c:'Reduced posterior cingulate activity',x:'The “from” widens rather than being lost, the “for” quiets and the “before” remains: a presence without an apparent owner. It separates the witness from self-reference.',src:'Lutz et al., 2008; Brewer et al., 2011 · §3.5'},
 {n:'Dissociative anesthesia (ketamine)',s:'unresponsive, with experience',g:['n','n','f'],gs:['','','disconnected from surroundings'],c:'Perturbational complexity preserved',x:'The patient does not respond, yet cortical complexity is preserved and vivid experiences are reported on waking, sometimes unrelated to what the body did. The “before” was present to another content: presence and connection are separate questions.',src:'Sarasso et al., 2015; Sanders et al., 2012 · §3.6'},
 {n:'Hydranencephaly',s:'no cortex, intact brainstem',g:['f','f','q'],c:'Subcortical structures',x:'Wakefulness, emotional responsiveness and discrimination among caregivers without cerebral cortex. It places the roots of the “from” and the “for” below the cortex; whether a minimal “before” shares that location is undecided.',src:'Merker, 2007 · §3.7'},
 {n:'Sleepwalking',s:'partial arousal from slow-wave sleep',g:['q','h','x'],gs:['bodily orientation','behavioral response',''],c:'Motor and cingulate cortex active; frontoparietal cortex asleep',x:'Avoiding obstacles shows bodily orientation, not a lived “from”; absence of recall does not show absence of a witness. Questioned right after non-REM parasomnia episodes, 56% reported a conscious experience. The “before” is intermittent.',src:'Bassetti et al., 2000; Terzaghi et al., 2009; Cataldi et al., 2024 · §3.8'},
 {n:'What the model forbids',s:'refutation criterion',g:['e','n','f'],c:'—',forb:1,x:'A stable presence with no perspectival origin of any kind. If a trained reporter rejected every spatial question about the state and still reported having been present, the model would be refuted in its current form.',src:'§4.2'}
]:[
 {n:'Vigilia ordinaria',s:'referencia',g:['f','f','f'],c:'—',ref:1,x:'Las tres relaciones se dan juntas: la experiencia aparece desde el cuerpo, importa al organismo y está presente ante un testigo, antes de cualquier reflexión sobre ella.',src:'Preprint, §1–2'},
 {n:'Asimbolia del dolor',s:'lesión insular',g:['i','e','f'],c:'Ínsula',x:'El paciente percibe, localiza y describe el estímulo doloroso, pero no muestra malestar ni evitación: el «para» falta o está muy atenuado. Que el «desde» siga intacto es una inferencia plausible: el punto de vista del paciente no se midió.',src:'Berthier, Starkstein y Leiguarda, 1988 · §3.1'},
 {n:'Analgesia con opioides',s:'versión graduada',g:['i','h','f'],c:'Sistema opioide μ',x:'«El dolor sigue ahí, pero ya no molesta». La activación del sistema opioide μ reduce por separado las valoraciones sensorial y afectiva del dolor, como exige una regulación distinta de ambas dimensiones.',src:'Zubieta et al., 2001 · §3.1'},
 {n:'Empatía por el dolor',s:'observar el dolor de la pareja',g:['f','f','f'],gs:['','sin localización corporal',''],c:'Ínsula anterior y cingulado anterior; no corteza somatosensorial',x:'El dolor ajeno importa y resulta desagradable sin sentirse en ningún lugar del propio cuerpo. Lo que se separa del «para» es la localización corporal del contenido, no el «desde»: junto con la asimbolia forma una doble disociación entre localización y afecto.',src:'Singer et al., 2004 · §3.2'},
 {n:'Experiencia extracorporal',s:'espontánea o inducida',g:['d','f','f'],c:'Unión temporoparietal',x:'La escena se percibe desde fuera del cuerpo físico mientras continúan los contenidos, la valencia y la conciencia. El «desde» se desplaza sin perderse, y su posición puede manipularse experimentalmente.',src:'Blanke y Metzinger, 2009; Ionta et al., 2011 · §3.3'},
 {n:'Atimhormia',s:'pérdida de autoactivación psíquica',g:['f','e','f'],gs:['','con el impulso',''],c:'Ganglios basales, bilateral',x:'Horas sin pensamiento, acción ni afecto espontáneos; el paciente responde cuando se le estimula y después describe su estado. El testigo no depende de que algo importe, y perder el «para» no es perder la conciencia.',src:'Habib y Poncet, 1988; Laplane et al., 1989 · §3.4'},
 {n:'Meditación de monitoreo abierto',s:'practicantes expertos',g:['w','h','f'],c:'Menor actividad del cingulado posterior',x:'El «desde» se ensancha en lugar de perderse, el «para» se aquieta y el «ante» permanece: una presencia sin dueño aparente. Separa al testigo de la autorreferencia.',src:'Lutz et al., 2008; Brewer et al., 2011 · §3.5'},
 {n:'Anestesia disociativa (ketamina)',s:'sin respuesta, con experiencia',g:['n','n','f'],gs:['','','desconectado del entorno'],c:'Complejidad perturbacional preservada',x:'El paciente no responde, pero la complejidad cortical se conserva y al despertar refiere experiencias vívidas, a veces sin relación con lo que el cuerpo hizo. El «ante» estuvo presente ante otro contenido: presencia y conexión son preguntas distintas.',src:'Sarasso et al., 2015; Sanders et al., 2012 · §3.6'},
 {n:'Hidranencefalia',s:'sin corteza, tronco intacto',g:['f','f','q'],c:'Estructuras subcorticales',x:'Vigilia, respuesta emocional y discriminación de cuidadores sin corteza cerebral. Sitúa las raíces del «desde» y del «para» por debajo de la corteza; que el «ante» mínimo comparta esa localización no está decidido.',src:'Merker, 2007 · §3.7'},
 {n:'Sonambulismo',s:'despertar parcial del sueño lento',g:['q','h','x'],gs:['orientación corporal','respuesta conductual',''],c:'Cortezas motora y cingulada activas; frontoparietal en sueño',x:'Esquivar obstáculos prueba orientación corporal, no un «desde» vivido; no recordar no prueba la ausencia de testigo. Interrogados justo después de episodios de parasomnia no REM, el 56 % refirió una experiencia consciente. El «ante» es intermitente.',src:'Bassetti et al., 2000; Terzaghi et al., 2009; Cataldi et al., 2024 · §3.8'},
 {n:'Lo que el modelo prohíbe',s:'criterio de refutación',g:['e','n','f'],c:'—',forb:1,x:'Una presencia estable sin origen perspectival de ningún tipo. Si un informante entrenado rechazara toda pregunta espacial sobre su estado y aun así afirmara haber estado presente, el modelo quedaría refutado en su forma actual.',src:'§4.2'}
];
const L=EN?{f:'preserved',i:'preserved (inferred)',h:'attenuated',e:'absent',d:'displaced',w:'widened',x:'intermittent',q:'unconfirmed',n:'not assessed'}
          :{f:'conservado',i:'conservado (inferido)',h:'atenuado',e:'ausente',d:'desplazado',w:'ensanchado',x:'intermitente',q:'no confirmado',n:'no evaluado'};
const H=EN?['From','For','Before']:['Desde','Para','Ante'];
const COL=['var(--f-d)','var(--f-p)','var(--f-a)'];
function glyph(k,c){
 const r=9,o='<svg width="34" height="26" viewBox="-17 -13 34 26" aria-hidden="true">';
 const g={f:`<circle r="${r}" fill="${c}"/>`,
  i:`<circle r="${r}" fill="${c}" opacity=".45"/><circle r="${r}" fill="none" stroke="${c}" stroke-width="2" stroke-dasharray="3 2"/>`,
  h:`<circle r="${r}" fill="none" stroke="${c}" stroke-width="2"/><path d="M0,-${r}A${r},${r} 0 0 0 0,${r}Z" fill="${c}"/>`,
  e:`<circle r="${r}" fill="none" stroke="${c}" stroke-width="2"/>`,
  d:`<circle cx="-7" r="${r-2}" fill="none" stroke="${c}" stroke-width="1.5" stroke-dasharray="2 2"/><circle cx="7" r="${r-2}" fill="${c}"/><path d="M-3,0H3" stroke="${c}" stroke-width="2"/>`,
  w:`<circle r="5" fill="${c}"/><circle r="${r+2}" fill="none" stroke="${c}" stroke-width="1.5"/>`,
  x:`<circle r="${r}" fill="none" stroke="${c}" stroke-width="2.5" stroke-dasharray="4 3.2"/><circle r="3.5" fill="${c}"/>`,
  q:`<circle r="${r}" fill="none" stroke="${c}" stroke-width="1.5" stroke-dasharray="1.5 2.5"/><text y="4.5" text-anchor="middle" style="font:700 12px system-ui;fill:${c}">?</text>`,
  n:`<path d="M-7,0H7" stroke="var(--muted)" stroke-width="2"/>`}[k];
 return o+g+'</svg>';
}
tb.innerHTML=R.map((r,i)=>`<tr tabindex="0" data-i="${i}" aria-selected="false" class="${r.ref?'ref':''}${r.forb?' forb':''}"><td class="cond"><b>${r.n}</b><span>${r.s}</span></td>${r.g.map((k,j)=>`<td class="g" data-l="${H[j]}">${glyph(k,COL[j])}<small>${(r.gs&&r.gs[j])||L[k]}</small></td>`).join('')}<td class="corr">${r.c}</td></tr>`).join('');
document.getElementById('f3-lg').innerHTML=Object.entries(L).map(([k,v])=>`<li>${glyph(k,'var(--ink)')}${v}</li>`).join('');
function sel(i){const r=R[i];[...tb.rows].forEach((t,k)=>t.setAttribute('aria-selected',String(k===i)));
 document.getElementById('f3-dt').textContent=r.n;document.getElementById('f3-dx').textContent=r.x;document.getElementById('f3-ds').textContent=r.src}
tb.addEventListener('click',e=>{const t=e.target.closest('tr');if(t)sel(+t.dataset.i)});
tb.addEventListener('keydown',e=>{const t=e.target.closest('tr');if(!t)return;const i=+t.dataset.i;
 if(e.key==='Enter'||e.key===' '){e.preventDefault();sel(i)}
 else if(e.key==='ArrowDown'&&i<R.length-1){e.preventDefault();tb.rows[i+1].focus();sel(i+1)}
 else if(e.key==='ArrowUp'&&i>0){e.preventDefault();tb.rows[i-1].focus();sel(i-1)}});
sel(1);
/* Panel B: esquema cualitativo de la predicción del §4.3 */
const P=d=>d<.05?1:Math.max(0,1-(d-.05)/.3);
const A=d=>d<.8?1:Math.max(0,1-(d-.8)/.18);
const D=d=>A(d)===0?0:d<.3?1:d<.8?1-.65*(d-.3)/.5:.35*A(d);
const F=[[H[0],D,'var(--f-d)'],[H[1],P,'var(--f-p)'],[H[2],A,'var(--f-a)']];
const T=EN?{full:'full',w0:'wakefulness',deep:'deep sedation',deepS:'deep',axis:'anesthetic depth →',pci:'PCI threshold (predicted)',pciS:'PCI*'}
          :{full:'plena',w0:'vigilia',deep:'sedación profunda',deepS:'profunda',axis:'profundidad anestésica →',pci:'umbral del PCI (predicho)',pciS:'PCI*'};
const ch=document.getElementById('f3-ch'),dp=document.getElementById('f3-dp');
function draw(){
 const W=ch.clientWidth,Hh=ch.clientHeight;if(!W||!Hh)return;
 const m={l:44,r:14,t:22,b:40},w=W-m.l-m.r,h=Hh-m.t-m.b,X=d=>m.l+d*w,Y=v=>m.t+(1-v)*h,d0=+dp.value/100,small=W<480;
 let o=`<line x1="${m.l}" y1="${Y(0)}" x2="${m.l+w}" y2="${Y(0)}" stroke="var(--ink)"/><line x1="${m.l}" y1="${m.t}" x2="${m.l}" y2="${Y(0)}" stroke="var(--ink)"/>`;
 o+=`<text x="${m.l-8}" y="${Y(1)+4}" text-anchor="end">${T.full}</text><text x="${m.l-8}" y="${Y(0)+4}" text-anchor="end">0</text>`;
 o+=`<text x="${m.l}" y="${Y(0)+20}">${T.w0}</text><text x="${m.l+w}" y="${Y(0)+20}" text-anchor="end">${small?T.deepS:T.deep}</text><text x="${m.l+w/2}" y="${Y(0)+34}" text-anchor="middle">${T.axis}</text>`;
 const xt=X(.98);o+=`<line x1="${xt}" y1="${m.t}" x2="${xt}" y2="${Y(0)}" stroke="var(--muted)" stroke-dasharray="4 4"/><text x="${xt-6}" y="${Y(.5)}" text-anchor="end">${small?T.pciS:T.pci}</text>`;
 F.forEach(([n,f,c],k)=>{let p='';for(let i=0;i<=120;i++){const d=i/120;p+=(i?'L':'M')+X(d).toFixed(1)+','+Y(f(d)).toFixed(1)}
  o+=`<path d="${p}" fill="none" stroke="${c}" stroke-width="2.5"/>`;
  const lx=[.42,.12,.6][k];o+=`<text class="lab" x="${X(lx)+6}" y="${Y(f(lx))+(k===2?20:-8)}" style="fill:${c}">${n}</text>`});
 o+=`<line x1="${X(d0)}" y1="${m.t}" x2="${X(d0)}" y2="${Y(0)}" stroke="var(--ink)" stroke-width="1.5"/>`;
 F.forEach(([,f,c])=>{o+=`<circle cx="${X(d0)}" cy="${Y(f(d0))}" r="5" fill="${c}" stroke="#fff" stroke-width="2"/>`});
 ch.innerHTML=o;
}
new ResizeObserver(draw).observe(ch);
const rd=document.getElementById('f3-rd');rd.innerHTML=F.map(([n,,c],k)=>`<li><b>${n}</b><span class="bar"><i id="f3-r${k}" style="background:${c}"></i></span><span class="v" id="f3-v${k}"></span></li>`).join('');
const ST=EN?['All three relations have been lost together: there is no experience and the index falls below its threshold.','The “before” is fading; the “from” only accompanies its last stretch.','The “for” has been lost; the “from” loses definition and the “before” is still present.','The “for” begins to fade: distress yields before experience does.','Wakefulness: all three relations full.']
           :['Las tres relaciones se han perdido juntas: no hay experiencia y el índice queda bajo su umbral.','El «ante» se desvanece; el «desde» ya solo acompaña su último tramo.','El «para» se ha perdido; el «desde» pierde definición y el «ante» sigue presente.','El «para» comienza a desvanecerse: el malestar cede antes que la experiencia.','Vigilia: las tres relaciones plenas.'];
function upd(){const d=+dp.value/100;document.getElementById('f3-dpo').textContent=dp.value;
 F.forEach(([,f],k)=>{const v=f(d);document.getElementById('f3-r'+k).style.width=(v*100).toFixed(0)+'%';document.getElementById('f3-v'+k).textContent=(v*100).toFixed(0)});
 const a=A(d),p=P(d);document.getElementById('f3-rs').textContent=a===0?ST[0]:a<1?ST[1]:p===0?ST[2]:p<1?ST[3]:ST[4];draw()}
dp.addEventListener('input',upd);upd();
})();
