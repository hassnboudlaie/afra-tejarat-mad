/* One-week seasonal header only. The original logo remains the HTML and SEO default. */
(() => {
  'use strict';
  const start = Date.parse('2026-12-31T23:10:00+03:30');
  const end = Date.parse('2027-01-08T00:00:00+03:30');
  const now = Date.now();
  if (now < start || now >= end) return;

  const regular = /afra-logo-industrial\.svg(?:\?[^#]*)?$/;
  const seasonal = /afra-logo-seasonal-2027\.svg(?:\?[^#]*)?$/;
  const original = new Map();
  const failed = new WeakSet();
  let active = true;
  const style = document.createElement('style');
  style.textContent = `
html.af-seasonal-2027 body #site .site-header .header-inner>.brand{flex:0 1 295px!important;max-inline-size:72%!important;min-inline-size:0}
html.af-seasonal-2027 body #site .site-header .header-inner>.brand img{width:295px!important;height:auto!important;max-inline-size:100%!important;max-height:none!important;display:block}
@media(max-width:1120px){
 html.af-seasonal-2027 body #site .site-header .header-inner>.brand{flex:0 1 265px!important;max-inline-size:min(72%,calc(100% - 60px))!important}
 html.af-seasonal-2027 body #site .site-header .header-inner>.brand img{width:265px!important}
}
html.af-seasonal-2027 body header.intl-header a:has(>img[src*="afra-logo-seasonal-2027"]),html.af-seasonal-2027 body header.ag-head a:has(>img[src*="afra-logo-seasonal-2027"]),html.af-seasonal-2027 body header.ian-header a:has(>img[src*="afra-logo-seasonal-2027"]){max-inline-size:70%;min-inline-size:0}
html.af-seasonal-2027 body header.intl-header img[src*="afra-logo-seasonal-2027"],html.af-seasonal-2027 body header.ag-head img[src*="afra-logo-seasonal-2027"],html.af-seasonal-2027 body header.ian-header img[src*="afra-logo-seasonal-2027"]{width:clamp(207px,65vw,295px);max-inline-size:100%;height:auto}
`;
  document.head.append(style);
  document.documentElement.classList.add('af-seasonal-2027');
  let timer;
  let observer;
  const dynamic = Array.from(document.scripts).some(script => /(?:^|\/)site\.mjs(?:\?|$)/.test(script.src));
  let ready = !dynamic || document.body.dataset.ready === 'true';

  function restore() {
    if (!active) return;
    active = false;
    observer?.disconnect();
    clearTimeout(timer);
    window.removeEventListener('pageshow', refresh);
    window.removeEventListener('load', onLoad);
    document.removeEventListener('visibilitychange', refresh);
    for (const [img, src] of original) {
      if (img.isConnected && seasonal.test(img.getAttribute('src') || '')) img.setAttribute('src', src);
    }
    original.clear();
    document.documentElement.classList.remove('af-seasonal-2027');
    style.remove();
  }

  function refresh() {
    if (!active) return;
    if (Date.now() < start || Date.now() >= end) {
      restore();
      return;
    }
    if (document.body.dataset.ready === 'true') ready = true;
    if (!ready) return;
    for (const img of document.querySelectorAll('header img')) {
      const src = img.getAttribute('src') || '';
      if (!regular.test(src) || failed.has(img)) continue;
      original.set(img, src);
      const replacement = src.replace(regular, 'afra-logo-seasonal-2027.svg?v=2027-r3');
      // Keep the original in place if the optional art cannot be fetched.
      img.addEventListener('error', () => {
        failed.add(img);
        if (seasonal.test(img.getAttribute('src') || '')) img.setAttribute('src', src);
      }, {once: true});
      img.setAttribute('src', replacement);
    }
    for (const img of original.keys()) if (!img.isConnected) original.delete(img);
  }

  function onLoad() {
    // A render module may fail to start; the pre-rendered header still works.
    ready = true;
    refresh();
  }

  observer = new MutationObserver(refresh);
  observer.observe(document.body, {subtree: true, childList: true, attributes: true, attributeFilter: ['data-ready']});
  window.addEventListener('pageshow', refresh);
  window.addEventListener('load', onLoad, {once: true});
  document.addEventListener('visibilitychange', refresh);
  timer = setTimeout(restore, end - now);
  if (document.readyState === 'complete') onLoad();
  else refresh();
})();
