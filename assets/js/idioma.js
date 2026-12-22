/* Quien no tiene el navegador en español abre la versión inglesa de la misma página. Los buscadores ven cada dirección tal cual. */
(function(){
  if(document.documentElement.lang!=='es'||/bot|crawl|spider|slurp|google|bing|gpt|claude|perplexity|facebookexternalhit|whatsapp|preview/i.test(navigator.userAgent))return;
  var g=null;try{g=localStorage.getItem('nv-idioma')}catch(e){}
  if(/[?&]lang=es/.test(location.search))g='es';else if(/[?&]lang=en/.test(location.search))g='en';
  var n=((navigator.languages&&navigator.languages[0])||navigator.language||'es').toLowerCase();
  var a=document.querySelector('link[hreflang="en"]');
  if(a&&(g||(n.indexOf('es')===0?'es':'en'))==='en')location.replace(new URL(a.href).pathname+location.hash);
})();
