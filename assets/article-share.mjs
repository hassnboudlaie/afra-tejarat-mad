const local={
 fa:{heading:'هم‌رسانی این صفحه',analysis:'هم‌رسانی این تحلیل',wa:'واتس‌اپ',copy:'کپی پیوند',done:'پیوند کپی شد.',manual:'پیوند را انتخاب و کپی کنید.',url:'پیوند صفحه'},
 en:{heading:'Share this page',analysis:'Share this analysis',wa:'WhatsApp',copy:'Copy link',done:'Link copied.',manual:'Select and copy the link.',url:'Page link'},
 ar:{heading:'مشاركة هذه الصفحة',analysis:'مشاركة هذا التحليل',wa:'واتساب',copy:'نسخ الرابط',done:'تم نسخ الرابط.',manual:'حدد الرابط وانسخه.',url:'رابط الصفحة'},
 tr:{heading:'Bu sayfayı paylaş',analysis:'Bu analizi paylaş',wa:'WhatsApp',copy:'Bağlantıyı kopyala',done:'Bağlantı kopyalandı.',manual:'Bağlantıyı seçip kopyalayın.',url:'Sayfa bağlantısı'},
 zh:{heading:'分享此页面',analysis:'分享此分析',wa:'WhatsApp',copy:'复制链接',done:'链接已复制。',manual:'请选择并复制链接。',url:'页面链接'}
};
const dialogLabels={
 fa:{trigger:'اشتراک‌گذاری',close:'بستن',telegram:'تلگرام',more:'گزینه‌های دیگر'},en:{trigger:'Share',close:'Close',telegram:'Telegram',more:'More apps'},ar:{trigger:'مشاركة',close:'إغلاق',telegram:'تيليجرام',more:'مزيد من التطبيقات'},tr:{trigger:'Paylaş',close:'Kapat',telegram:'Telegram',more:'Diğer uygulamalar'},zh:{trigger:'分享',close:'关闭',telegram:'Telegram',more:'更多应用'}
};
const locale=document.documentElement.lang.toLowerCase().split('-')[0],l=local[locale];
const ui=dialogLabels[locale];
const canonical=document.querySelector('link[rel=canonical]')?.href;
function publicPath(){
 if(!canonical||!l)return '';
 const u=new URL(canonical),p=u.pathname.replace(/^\/afra-tejarat-mad\//,'/');
 if(!['aframad.com','hassnboudlaie.github.io'].includes(u.hostname)||u.search||u.hash)return '';
 const path=p.replace(/^\/(en|ar|tr|zh)\//,'/');
 if(!/^\/(?:products\/(?:mahle-2294100|epiroc|caterpillar|komatsu|smartroc-d65)|about\/(?:ghadar-boudaghi|hasan-boudlaie)|news\/(?:iapex-tehran-2026|tehran-advertising-export-exhibition-1405|tehran-bitumen-asphalt-exhibition-1405|afra-agricultural-export-initiative|guides\/(?:smartroc-d65-parts|exhibitions-industrial-export)))\/$/.test(path))return '';
 return p;
}
const path=publicPath(),url=path?'https://aframad.com'+path:'';
const icon=(name,body)=>`<span class="evt-share-icon evt-icon-${name}" aria-hidden="true"><svg viewBox="0 0 24 24" aria-hidden="true">${body}</svg></span>`;
const icons={
 telegram:icon('telegram','<path fill="currentColor" d="M22 4.7 18.6 20c-.25 1.08-.9 1.35-1.82.84l-5.2-3.85-2.5 2.4c-.28.28-.5.5-1.03.5l.37-5.29 9.63-8.7c.42-.37-.09-.58-.65-.21L5.5 13.2.38 11.6c-1.1-.35-1.12-1.1.23-1.63l20.02-7.7c.93-.35 1.75.23 1.37 2.43Z"/>'),
 more:icon('more','<g fill="currentColor"><circle cx="5" cy="12" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="19" cy="12" r="1.9"/></g>'),
 linkedin:icon('linkedin','<path fill="currentColor" d="M20.45 2H3.54C2.69 2 2 2.67 2 3.5v17c0 .83.69 1.5 1.54 1.5h16.91c.85 0 1.55-.67 1.55-1.5v-17c0-.83-.7-1.5-1.55-1.5ZM7.93 18.75H4.97V9.2h2.96v9.55ZM6.45 7.9a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12.3 10.85h-2.96V14.1c0-1.1-.02-2.53-1.55-2.53-1.55 0-1.79 1.21-1.79 2.45v4.73H9.5V9.2h2.84v1.3h.04c.39-.75 1.36-1.54 2.8-1.54 2.99 0 3.55 1.97 3.55 4.53v5.26Z"/>'),
 whatsapp:icon('whatsapp','<path fill="currentColor" d="M20.52 3.48A11.93 11.93 0 0 0 12.02 0C5.4 0 .02 5.38.02 12c0 2.12.55 4.18 1.6 6L0 24l6.16-1.62A12 12 0 0 0 12.02 24C18.62 24 24 18.62 24 12c0-3.2-1.24-6.21-3.48-8.52ZM12.02 21.97a9.97 9.97 0 0 1-5.08-1.39l-.36-.21-3.66.96.98-3.56-.24-.37A9.93 9.93 0 0 1 2.05 12c0-5.5 4.47-9.97 9.98-9.97 2.66 0 5.17 1.04 7.05 2.92A9.9 9.9 0 0 1 22 12c0 5.5-4.48 9.97-9.98 9.97Zm5.47-7.47c-.3-.15-1.77-.87-2.04-.97-.28-.1-.48-.15-.68.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.47-2.41-1.49-.89-.8-1.49-1.78-1.67-2.08-.17-.3-.02-.46.13-.61.13-.14.3-.35.45-.53.15-.17.2-.3.3-.5.1-.2.05-.38-.03-.53-.07-.15-.67-1.62-.92-2.22-.24-.58-.48-.5-.67-.51-.17-.01-.37-.01-.57-.01s-.53.07-.8.37c-.27.3-1.05 1.02-1.05 2.49s1.08 2.9 1.23 3.1c.15.2 2.11 3.23 5.11 4.53.71.31 1.27.49 1.71.63.72.23 1.38.2 1.9.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"/>'),
 copy:icon('copy','<g fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></g>'),
 done:icon('done','<path fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" d="m5 12 4.5 4.5L19 7"/>')
};
function control(tag,icon,text){
 const e=document.createElement(tag);e.className='evt-share-link evt-channel-'+icon;e.innerHTML=icons[icon];e.setAttribute('aria-label',text);e.title=text;return e;
}
function mount(){
 if(!url||document.querySelector('.evt-share'))return;
 const main=document.querySelector('main'),h1=main?.querySelector('h1');if(!main||!h1)return;
 const title=h1.textContent.trim().replace(/\s+/g,' ');if(!title)return;
 const section=document.createElement('div');section.className='evt-share';
 const trigger=document.createElement('button');trigger.type='button';trigger.className='evt-share-trigger';trigger.setAttribute('aria-label',ui.trigger);trigger.title=ui.trigger;trigger.setAttribute('aria-haspopup','dialog');trigger.setAttribute('aria-expanded','false');trigger.setAttribute('aria-controls','share-dialog');
 trigger.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 2 9.5 14.5M22 2l-7.8 20-4.7-7.5L2 9.8 22 2Z"/></svg>';
 const dialog=document.createElement('dialog');dialog.id='share-dialog';dialog.className='evt-share-dialog';dialog.setAttribute('aria-labelledby','share-title');
 const header=document.createElement('div');header.className='evt-share-header';
 const h2=document.createElement('h2');h2.id='share-title';h2.className='evt-share-sr';h2.textContent=path.includes('/exhibitions-industrial-export/')?l.analysis:l.heading;
 const close=document.createElement('button');close.type='button';close.className='evt-share-close';close.setAttribute('aria-label',ui.close);close.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>';header.append(h2,close);
 const actions=document.createElement('div');actions.className='evt-share-actions';
 const linkedin=control('a','linkedin','LinkedIn');linkedin.href='https://www.linkedin.com/sharing/share-offsite/?url='+encodeURIComponent(url);
 const wa=control('a','whatsapp',l.wa);wa.href='https://wa.me/?text='+encodeURIComponent(title+' '+url);
 const telegram=control('a','telegram',ui.telegram);telegram.href='https://t.me/share/url?url='+encodeURIComponent(url)+'&text='+encodeURIComponent(title);
 for(const a of [linkedin,wa,telegram]){a.target='_blank';a.rel='noopener noreferrer';}
 const button=control('button','copy',l.copy);button.type='button';button.dataset.copyUrl=url;
 const status=document.createElement('p');status.className='evt-share-status';status.setAttribute('role','status');status.setAttribute('aria-live','polite');
 const manual=document.createElement('input');manual.type='url';manual.className='evt-share-manual';manual.readOnly=true;manual.hidden=true;manual.value=url;manual.setAttribute('aria-label',l.url);
 button.addEventListener('click',async()=>{
  let copied=false;
  try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(url);copied=true;}}catch{}
  if(!copied){manual.hidden=false;manual.focus();manual.select();try{copied=document.execCommand('copy');}catch{}}
  if(copied){manual.hidden=true;status.textContent=l.done;button.innerHTML=icons.done;button.classList.add('evt-copy-done');button.focus();}
  else{manual.hidden=false;manual.focus();manual.select();status.textContent=l.manual;}
 });
 function reset(){trigger.setAttribute('aria-expanded','false');manual.hidden=true;status.textContent='';button.innerHTML=icons.copy;button.classList.remove('evt-copy-done');trigger.focus({preventScroll:true});}
 function dismiss(){if(!dialog.open)return;if(typeof dialog.close==='function')dialog.close();else{dialog.removeAttribute('open');reset();}}
 trigger.addEventListener('click',()=>{if(dialog.open)return;if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','');trigger.setAttribute('aria-expanded','true');(actions.querySelector('a')||button).focus();});
 close.addEventListener('click',dismiss);
 dialog.addEventListener('close',reset);
 dialog.addEventListener('cancel',e=>{e.preventDefault();dismiss();});
 dialog.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();dismiss();}});
 dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss();});
 if(locale==='en')actions.append(linkedin,wa,telegram,button);else actions.append(wa,telegram,linkedin,button);
 const payload={title,url};
 let nativeSupported=false;try{nativeSupported=typeof navigator.share==='function'&&(!navigator.canShare||navigator.canShare(payload));}catch{}
 if(nativeSupported){const more=control('button','more',ui.more);more.type='button';more.classList.add('evt-share-more');more.addEventListener('click',async()=>{try{await navigator.share(payload);dismiss();}catch(e){if(e.name!=='AbortError')more.focus();}});actions.append(more);}
 dialog.append(header,actions,status,manual);section.append(trigger,dialog);
 const meta=path.includes('/news/')?main.querySelector('.ag-meta,.ian-meta'):null;
 const anchor=meta||h1,row=document.createElement('div');row.className='evt-share-anchor'+(meta?' evt-share-anchor-meta':' evt-share-anchor-title');anchor.before(row);row.append(anchor,section);
}
if(url){
 if(document.getElementById('site')&&document.body.dataset.ready!=='true'){
  const observer=new MutationObserver(()=>{if(document.body.dataset.ready==='true'){mount();observer.disconnect();}});
  observer.observe(document.body,{attributes:true,attributeFilter:['data-ready']});
  setTimeout(()=>{if(document.body.dataset.ready!=='true')mount();},1800);
 }else mount();
}
