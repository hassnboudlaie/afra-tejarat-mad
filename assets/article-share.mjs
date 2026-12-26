const local={
 fa:{heading:'هم‌رسانی این صفحه',analysis:'هم‌رسانی این تحلیل',wa:'واتس‌اپ',copy:'کپی پیوند',done:'پیوند کپی شد.',manual:'پیوند را انتخاب و کپی کنید.',url:'پیوند صفحه'},
 en:{heading:'Share this page',analysis:'Share this analysis',wa:'WhatsApp',copy:'Copy link',done:'Link copied.',manual:'Select and copy the link.',url:'Page link'},
 ar:{heading:'مشاركة هذه الصفحة',analysis:'مشاركة هذا التحليل',wa:'واتساب',copy:'نسخ الرابط',done:'تم نسخ الرابط.',manual:'حدد الرابط وانسخه.',url:'رابط الصفحة'},
 tr:{heading:'Bu sayfayı paylaş',analysis:'Bu analizi paylaş',wa:'WhatsApp',copy:'Bağlantıyı kopyala',done:'Bağlantı kopyalandı.',manual:'Bağlantıyı seçip kopyalayın.',url:'Sayfa bağlantısı'},
 zh:{heading:'分享此页面',analysis:'分享此分析',wa:'WhatsApp',copy:'复制链接',done:'链接已复制。',manual:'请选择并复制链接。',url:'页面链接'}
};
const dialogLabels={
 fa:{trigger:'اشتراک‌گذاری',close:'بستن'},en:{trigger:'Share',close:'Close'},ar:{trigger:'مشاركة',close:'إغلاق'},tr:{trigger:'Paylaş',close:'Kapat'},zh:{trigger:'分享',close:'关闭'}
};
const locale=document.documentElement.lang.toLowerCase().split('-')[0],l=local[locale];
const ui=dialogLabels[locale];
const canonical=document.querySelector('link[rel=canonical]')?.href;
function publicPath(){
 if(!canonical||!l)return '';
 const u=new URL(canonical),p=u.pathname.replace(/^\/afra-tejarat-mad\//,'/');
 if(!['aframad.com','hassnboudlaie.github.io'].includes(u.hostname)||u.search||u.hash)return '';
 const path=p.replace(/^\/(en|ar|tr|zh)\//,'/');
 if(!/^\/(?:products\/(?:mahle-2294100|epiroc|caterpillar|komatsu|smartroc-d65|categories\/(?:mining|heavy-equipment|industrial|piping|chemicals|refractories|rail|mahle|special))|about(?:\/(?:ghadar-boudaghi|hasan-boudlaie))?|news\/(?:iapex-tehran-2026|tehran-advertising-export-exhibition-1405|guides\/(?:smartroc-d65-parts|exhibitions-industrial-export)))\/$/.test(path))return '';
 return p;
}
const path=publicPath(),url=path?'https://aframad.com'+path:'';
const icons={
 linkedin:'<span class="evt-share-icon evt-linkedin" aria-hidden="true">in</span>',
 whatsapp:'<span class="evt-share-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11.6a8 8 0 0 1-11.9 7L4 20l1.4-4.1A8 8 0 1 1 20 11.6Z"/><path d="M9 8.3c.4-.2.5 0 .8.5l.8 1.7-.7.8c.7 1.3 1.6 2 3 2.7l.8-.8 1.7.7c.5.2.6.4.4.8-.6 1.4-2.1 1.7-3.8 1C9 14.5 7.3 12 7.5 10c.1-.8.6-1.4 1.5-1.7Z"/></svg></span>',
 copy:'<span class="evt-share-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg></span>'
};
function control(tag,icon,text){
 const e=document.createElement(tag);e.className='evt-share-link';e.innerHTML=icons[icon];const label=document.createElement('span');label.textContent=text;e.append(label);return e;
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
 const h2=document.createElement('h2');h2.id='share-title';h2.textContent=path.includes('/exhibitions-industrial-export/')?l.analysis:l.heading;
 const close=document.createElement('button');close.type='button';close.className='evt-share-close';close.setAttribute('aria-label',ui.close);close.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>';header.append(h2,close);
 const actions=document.createElement('div');actions.className='evt-share-actions';
 const linkedin=control('a','linkedin','LinkedIn');linkedin.href='https://www.linkedin.com/sharing/share-offsite/?url='+encodeURIComponent(url);
 const wa=control('a','whatsapp',l.wa);wa.href='https://wa.me/?text='+encodeURIComponent(title+' '+url);
 for(const a of [linkedin,wa]){a.target='_blank';a.rel='noopener noreferrer';}
 const button=control('button','copy',l.copy);button.type='button';button.dataset.copyUrl=url;
 const status=document.createElement('p');status.className='evt-share-status';status.setAttribute('role','status');status.setAttribute('aria-live','polite');
 const manual=document.createElement('input');manual.type='url';manual.className='evt-share-manual';manual.readOnly=true;manual.hidden=true;manual.value=url;manual.setAttribute('aria-label',l.url);
 button.addEventListener('click',async()=>{
  let copied=false;
  try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(url);copied=true;}}catch{}
  if(!copied){manual.hidden=false;manual.focus();manual.select();try{copied=document.execCommand('copy');}catch{}}
  if(copied){manual.hidden=true;status.textContent=l.done;button.focus();}
  else{manual.hidden=false;manual.focus();manual.select();status.textContent=l.manual;}
 });
 function reset(){trigger.setAttribute('aria-expanded','false');manual.hidden=true;status.textContent='';trigger.focus({preventScroll:true});}
 function dismiss(){if(!dialog.open)return;if(typeof dialog.close==='function')dialog.close();else{dialog.removeAttribute('open');reset();}}
 trigger.addEventListener('click',()=>{if(dialog.open)return;if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','');trigger.setAttribute('aria-expanded','true');wa.focus();});
 close.addEventListener('click',dismiss);
 dialog.addEventListener('close',reset);
 dialog.addEventListener('cancel',e=>{e.preventDefault();dismiss();});
 dialog.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();dismiss();}});
 dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss();});
 actions.append(wa,linkedin,button);dialog.append(header,actions,status,manual);section.append(trigger,dialog);
 (main.querySelector('article')||main).append(section);
}
if(url){
 if(document.getElementById('site')&&document.body.dataset.ready!=='true'){
  const observer=new MutationObserver(()=>{if(document.body.dataset.ready==='true'){mount();observer.disconnect();}});
  observer.observe(document.body,{attributes:true,attributeFilter:['data-ready']});
  setTimeout(()=>{if(document.body.dataset.ready!=='true')mount();},1800);
 }else mount();
}
