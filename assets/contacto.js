/* Formulario de contacto (Formspree). Para activarlo, sustituir FORM_ID en el atributo action de index.html y en.html. */
(function(){
const f=document.getElementById('contacto-form');if(!f)return;
const EN=document.documentElement.lang==='en',st=document.getElementById('contacto-estado');
const T=EN?{off:'The contact form will be available soon.',env:'Sending…',ok:'Thank you. Your message has been sent.',err:'The message could not be sent. Please try again later.'}
          :{off:'El formulario de contacto estará disponible pronto.',env:'Enviando…',ok:'Gracias. Tu mensaje ha sido enviado.',err:'No se pudo enviar el mensaje. Inténtalo más tarde.'};
if(f.action.indexOf('FORM_ID')>-1){f.querySelectorAll('input,textarea,button').forEach(e=>e.disabled=true);st.textContent=T.off;return}
f.addEventListener('submit',async e=>{
 e.preventDefault();const b=f.querySelector('button');b.disabled=true;st.textContent=T.env;
 try{const r=await fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}});
  if(r.ok){f.reset();st.textContent=T.ok}else{st.textContent=T.err}}catch(_){st.textContent=T.err}
 b.disabled=false;
});
})();
