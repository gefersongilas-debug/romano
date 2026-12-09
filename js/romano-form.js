/* Romano — envio independente da interface exportada; nenhuma navegação antes da confirmação. */
(() => {
  'use strict';
  const THANKS = '/obrigado/';
  const fields = ['utm_source','utm_medium','utm_campaign','utm_term','utm_content','utm_group','gclid','fbclid'];
  const aliases = {source:'utm_source',medium:'utm_medium',campaign:'utm_campaign',group:'utm_group',term:'utm_term',gclid:'gclid'};
  const busy = new WeakSet();
  function utms() {
    let data = {};
    try { data = JSON.parse(sessionStorage.getItem('_wa_utms') || '{}') || {}; } catch (_) {}
    const q = new URLSearchParams(location.search);
    const result = {};
    for (const key of fields) { const val = q.get(key) || data[key]; if (val) result[key] = val; }
    return result;
  }
  function phoneDigits(value) {
    let n = String(value || '').replace(/\D/g,'');
    if ((n.length === 12 || n.length === 13) && n.startsWith('55')) n = n.slice(2);
    return n;
  }
  function formatPhone(value) {
    const n = phoneDigits(value);
    return `(${n.slice(0,2)}) ${n.slice(2,-4)}-${n.slice(-4)}`;
  }
  function identify(form) { return form && (form.matches('form.e_formulario') || form.id === 'wa-form'); }
  function errorBox(form) {
    let el = form.querySelector('.romano-submit-status');
    if (!el) { el = document.createElement('p'); el.className = 'romano-submit-status'; el.setAttribute('role','status'); el.setAttribute('aria-live','polite'); el.style.cssText = 'font-size:14px;line-height:1.35;color:#b00020;background:#fff;padding:8px;border-radius:5px;margin:8px 0;position:relative;z-index:60;'; el.hidden = true; form.append(el); }
    return el;
  }
  function message(form,text) { const el = errorBox(form); el.hidden = !text; el.textContent = text; }
  function validate(form) {
    const modal = form.id === 'wa-form';
    const name = form.querySelector(modal ? '#wa-nome' : '[name="nome"]');
    const phone = form.querySelector(modal ? '#wa-tel' : '[name="telefone-com-ddd"]');
    const selection = modal ? null : form.querySelector('[name="selecione"]:checked');
    const digits = phoneDigits(phone.value);
    const badName = name.value.trim().length < 2;
    const badPhone = !/^[1-9][0-9][0-9]{8,9}$/.test(digits) || /^(\d)\1+$/.test(digits);
    name.setAttribute('aria-invalid',String(badName)); phone.setAttribute('aria-invalid',String(badPhone));
    if (badName || badPhone || (!modal && !selection)) {
      message(form,badName ? 'Informe seu nome.' : badPhone ? 'Informe um telefone válido com DDD.' : 'Selecione Atendimento particular.');
      (badName ? name : badPhone ? phone : form.querySelector('[name="selecione"]')).focus(); return null;
    }
    return {nome:name.value.trim(), telefone:formatPhone(phone.value), selecione:selection?.value};
  }
  async function post(url,payload) {
    const controller = new AbortController(); const timer = setTimeout(()=>controller.abort(),12000);
    try { return await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),keepalive:true,signal:controller.signal}); }
    finally { clearTimeout(timer); }
  }
  function gpPayload(form,lead,params) {
    const campos = {}; let i = 0;
    for (const row of form.querySelectorAll('.gpc_campos')) {
      const label = row.querySelector('.gpc_campos-titulo label');
      const input = row.querySelector('input,select,textarea');
      if (!label || !input) continue;
      let valor = input.name === 'nome' ? lead.nome : input.name === 'telefone-com-ddd' ? lead.telefone : input.name === 'selecione' ? lead.selecione : (params[aliases[input.name]] || input.value || '');
      const field = {id:label.htmlFor,titulo:label.textContent.trim().replace(/^\*/,''),valor};
      if (input.name === 'telefone-com-ddd') field.tipo='telefone';
      campos[i++] = field;
    }
    campos[i++] = {id:'input_referral_source',titulo:'Referral source',valor:document.referrer || 'Acesso direto'};
    campos[i++] = {id:'input_mobile',titulo:'Dispositivo',valor:/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)?'Mobile':'Desktop'};
    campos[i++] = {id:'input_uri',titulo:'URL',valor:location.href};
    return {campos,elemento:form.closest('.gpc-e')?.id,eid:'GPages.'+Math.random().toString().slice(-4)+Date.now(),enav:typeof c==='undefined'?'':c,eclid:typeof fbclid==='undefined'?'':fbclid,euser:typeof u==='undefined'?'':u};
  }
  async function submit(form) {
    if (busy.has(form)) return;
    const lead = validate(form); if (!lead) return;
    const modal = form.id === 'wa-form', btn = form.querySelector(modal?'#wa-submit':'.gpc_botao');
    busy.add(form); message(form,''); btn.setAttribute('aria-disabled','true'); btn.setAttribute('aria-busy','true'); btn.style.pointerEvents='none'; if (modal) {btn.disabled=true;btn.classList.add('loading');}
    const params = utms(); const payload = {...lead,origem:location.href,data:new Date().toISOString(),...params};
    try {
      let response;
      if (modal) { response = await post('/romano-lead',payload); }
      else {
        response = await post('/conversion',gpPayload(form,lead,params));
        // Explicit missing/rejected route only. Never retry an ambiguous network error or timeout, to avoid duplicate leads.
        if ([404,405,410,403].includes(response.status)) response = await post('/romano-lead',payload);
      }
      if (!response.ok) throw new Error('HTTP '+response.status);
      // A static HTML fallback is not a successful submission response.
      if ((response.headers.get('content-type')||'').includes('text/html')) {
        if (modal) throw new Error('Unexpected HTML response');
        response = await post('/romano-lead',payload);
        if (!response.ok || (response.headers.get('content-type')||'').includes('text/html')) throw new Error('Invalid webhook response');
      }
      try {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({event:modal?'whatsapp_lead':'form_submit',lead_nome:lead.nome,lead_telefone:lead.telefone,lead_origem:location.href,...params});
        if (!modal && typeof elementos_botoes_evento!=='undefined') {
          const event = elementos_botoes_evento[form.closest('.gpc-e')?.id];
          if (event && typeof event.conteudo==='function') event.conteudo();
        }
      } catch (e) { console.warn('Romano tracking:',e); }
      location.assign(THANKS);
    } catch (e) {
      console.warn('Romano envio:',e); message(form,'Não conseguimos confirmar seu cadastro. Tente novamente.');
      busy.delete(form); btn.removeAttribute('aria-disabled');btn.removeAttribute('aria-busy');btn.style.pointerEvents='';if(modal){btn.disabled=false;btn.classList.remove('loading');}
    }
  }
  // Capture before legacy GreatPages delegated handlers; click, keyboard and native submit all use one path.
  document.addEventListener('click',event=>{const btn=event.target.closest('.gpc_botao,#wa-submit');const form=btn?.closest('form');if(!identify(form))return;event.preventDefault();event.stopImmediatePropagation();submit(form);},true);
  document.addEventListener('submit',event=>{if(!identify(event.target))return;event.preventDefault();event.stopImmediatePropagation();submit(event.target);},true);
  document.addEventListener('keydown',event=>{const btn=event.target.closest('.gpc_botao[role="button"]');if(!btn || !identify(btn.closest('form')) || !['Enter',' '].includes(event.key))return;event.preventDefault();event.stopImmediatePropagation();submit(btn.closest('form'));},true);
  document.addEventListener('focusout',event=>{if(event.target.matches('form.e_formulario .gpc_campo'))event.stopImmediatePropagation();},true);
})();
