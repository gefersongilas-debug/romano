/* TFBuilder V2 — Fastnet motion adapted to native APIs; form validation and webhook integration. */
(()=>{'use strict';const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],reduce=matchMedia('(prefers-reduced-motion: reduce)');const menu=$('#menu'),toggle=$('.menu-toggle'),header=$('.header'),bar=$('.scroll-progress');
function menuState(open){if(!menu||!toggle)return;menu.classList.toggle('is-open',open);toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Fechar menu':'Abrir menu')}
if(toggle&&menu){toggle.addEventListener('click',()=>menuState(toggle.getAttribute('aria-expanded')!=='true'));menu.addEventListener('click',e=>{if(e.target.closest('a'))menuState(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){menuState(false);toggle.focus()}});document.addEventListener('pointerdown',e=>{if(toggle.getAttribute('aria-expanded')==='true'&&!header.contains(e.target))menuState(false)});matchMedia('(min-width:901px)').addEventListener('change',()=>menuState(false))}
const navLinks=$$('#menu a[href^="#"]'),targets=navLinks.map(a=>[a,$(a.getAttribute('href'))]).filter(x=>x[1]);let frame=0;function progress(){frame=0;const total=Math.max(1,document.documentElement.scrollHeight-innerHeight);if(bar)bar.style.transform=`scaleX(${Math.min(1,Math.max(0,scrollY/total))})`;if(header)header.classList.toggle('scrolled',scrollY>25);let active=null;for(const [a,t] of targets){if(t.getBoundingClientRect().top<=(header?.offsetHeight||0)+110)active=a}for(const a of navLinks){if(a===active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')}}function queue(){if(!frame)frame=requestAnimationFrame(progress)}addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue,{passive:true});progress();
for(const form of $$('form[data-webhook]')){
 const phone=$('input[type=tel]',form),name=$('[name=nome]',form),city=$('[name=cidade]',form),other=$('#romano-outra-cidade',form),otherWrap=$('#romano-outra-cidade-wrap',form),submit=$('button[type=submit]',form);
 const fields=$$('input,select,textarea',form),status=$('[role="status"]',form),label=submit?.firstChild,originalLabel=label?.nodeValue||'Enviar';
 const ddds=new Set('11 12 13 14 15 16 17 18 19 21 22 24 27 28 31 32 33 34 35 37 38 41 42 43 44 45 46 47 48 49 51 53 54 55 61 62 63 64 65 66 67 68 69 71 73 74 75 77 79 81 82 83 84 85 86 87 88 89 91 92 93 94 95 96 97 98 99'.split(' '));
 const phoneDigits=value=>{let d=value.replace(/\D/g,'');if(d.startsWith('55')&&(d.length===12||d.length===13))d=d.slice(2);return d};
 const maskPhone=value=>{const d=phoneDigits(value);if(d.length>11)return d;if(d.length<=2)return d;const local=d.slice(2),split=local[0]==='9'?5:4;return `(${d.slice(0,2)}) ${local.length<=split?local:local.slice(0,split)+'-'+local.slice(split)}`};
 const phoneValid=value=>{const d=phoneDigits(value);return ddds.has(d.slice(0,2))&&/^(?:[2-5]\d{7}|9\d{8})$/.test(d.slice(2))};
 const clean=value=>value.trim().replace(/\s+/g,' ');
 const syncCity=()=>{const custom=city.value==='__outra__';otherWrap.hidden=!custom;other.disabled=!custom;other.required=custom;other.setCustomValidity('');other.removeAttribute('aria-invalid')};
 const validate=el=>{if(el.disabled)return;let message='';if(el===phone){message=phoneValid(el.value)?'':'Informe um telefone válido com DDD (10 ou 11 dígitos).'}else if(el===city){message=el.value?'':'Selecione sua cidade.'}else if(el===name||el===other){message=clean(el.value).length>=2&&/\p{L}/u.test(el.value)?'':(el===name?'Informe seu nome.':'Informe sua cidade.')}el.setCustomValidity(message);if(message)el.setAttribute('aria-invalid','true');else el.removeAttribute('aria-invalid')};
 fields.forEach(el=>{for(const event of ['input','change'])el.addEventListener(event,()=>{el.setCustomValidity('');el.removeAttribute('aria-invalid')});el.addEventListener('invalid',()=>el.setAttribute('aria-invalid','true'))});
 phone.addEventListener('input',()=>{const cursor=phone.selectionStart??phone.value.length;const atEnd=cursor===phone.value.length;const before=phone.value.slice(0,cursor).replace(/\D/g,'').length;const next=maskPhone(phone.value);if(next!==phone.value){phone.value=next;if(!atEnd){let i=0,n=0;while(i<next.length&&n<before){if(/\d/.test(next[i]))n++;i++}phone.setSelectionRange(i,i)}}});
 phone.addEventListener('blur',()=>{phone.value=maskPhone(phone.value)});
 city.addEventListener('change',()=>{syncCity();if(!other.disabled)other.focus()});syncCity();
 const show=message=>{status.textContent=message;status.hidden=!message};
 const reset=()=>{delete form.dataset.submitting;form.removeAttribute('aria-busy');submit.disabled=false;if(label)label.nodeValue=originalLabel};
 reset();
 form.addEventListener('submit',async e=>{
  e.preventDefault();if(form.dataset.submitting==='true')return;
  phone.value=maskPhone(phone.value);fields.forEach(validate);if(!form.reportValidity())return;
  const payload=new URLSearchParams({nome:clean(name.value),telefone:phone.value,cidade:city.value==='__outra__'?clean(other.value):city.value});
  form.dataset.submitting='true';form.setAttribute('aria-busy','true');submit.disabled=true;if(label)label.nodeValue='Enviando...';show('');
  const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),20000);
  try{
   const response=await fetch(form.dataset.webhook,{method:'POST',body:payload,credentials:'omit',referrerPolicy:'no-referrer',signal:controller.signal,redirect:'error'});
   if(!response.ok)throw new Error('HTTP '+response.status);
   location.assign(new URL(form.getAttribute('action'),document.baseURI).href);
  }catch(error){show('Não foi possível confirmar o envio. Fale conosco pelo WhatsApp antes de tentar novamente.');reset()}
  finally{clearTimeout(timer)}
 });
 addEventListener('pageshow',e=>{if(e.persisted){reset();syncCity()}});
}
for(const details of $$('.faq details')){const summary=$('summary',details);let animation=null,pendingOpen=null;summary.addEventListener('click',e=>{if(reduce.matches||!details.animate)return;e.preventDefault();if(animation){animation.cancel();animation=null;details.open=pendingOpen;details.style.height='';details.style.overflow=''}const opening=!details.open;pendingOpen=opening;const start=details.getBoundingClientRect().height;details.open=true;const expanded=details.getBoundingClientRect().height;const collapsed=summary.getBoundingClientRect().height+2;details.style.overflow='hidden';const end=opening?expanded:collapsed;animation=details.animate([{height:`${start}px`},{height:`${end}px`}],{duration:opening?340:280,easing:'cubic-bezier(.22,.78,.2,1)'});animation.onfinish=()=>{details.open=opening;details.style.height='';details.style.overflow='';animation=null;queue()}});details.addEventListener('toggle',queue)}
if('IntersectionObserver'in window){let hasScrolled=false;addEventListener('scroll',()=>{hasScrolled=true},{passive:true,once:true});const reveal=new IntersectionObserver(entries=>{for(const entry of entries){if(!entry.isIntersecting)continue;const el=entry.target;if(el.classList.contains('timeline'))el.classList.add('is-visible');else if(!reduce.matches&&el.animate&&hasScrolled&&entry.boundingClientRect.top>0){el.animate([{transform:'translateY(10px)'},{transform:'translateY(0)'}],{duration:440,easing:'cubic-bezier(.22,.78,.2,1)',fill:'none'})}reveal.unobserve(el)}},{threshold:.12});for(const group of $$('.cards,.timeline')){$$('.tile',group).forEach((el,i)=>{el.dataset.stagger=String(Math.min(i,3)*65);reveal.observe(el)});if(group.classList.contains('timeline'))reveal.observe(group)}for(const el of $$('.section h2,.benefit-photo,.specialist,.structure,.contact .form'))reveal.observe(el)}else for(const el of $$('.timeline'))el.classList.add('is-visible');
})();

(()=>{const link=document.querySelector('[data-privacy-dialog]'),dialog=document.querySelector('#privacy-dialog');if(link&&dialog&&dialog.showModal){link.addEventListener('click',e=>{e.preventDefault();dialog.showModal()});dialog.querySelector('.privacy-close').addEventListener('click',()=>dialog.close())}})();
