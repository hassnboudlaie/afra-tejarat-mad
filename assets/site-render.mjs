import {asphaltNews,asphaltSlug} from './asphalt-news-data.mjs';
import {agriculturalNews,agriculturalSlug} from './agricultural-news-data.mjs';
import editorialNews from "../content/editorial-news.mjs";
export const pages = ['mahlePiston','network','gb','hb','epiroc','cat','komatsu','home','products','detail','d65','capabilities','trade','process','markets','about','contact','credits','privacy','news'];
export const routes = {mahlePiston:'products/mahle-2294100/',network:'markets/network/',gb:'about/ghadar-boudaghi/',hb:'about/hasan-boudlaie/',epiroc:'products/epiroc/',cat:'products/caterpillar/',komatsu:'products/komatsu/',home:'',products:'products/',detail:'products/detail.html',d65:'products/smartroc-d65/',capabilities:'capabilities/',trade:'capabilities/trade-services/',process:'how-we-work/',markets:'markets/',about:'about/',contact:'contact-us/',quote:'request-quote/',credits:'credits/',privacy:'privacy/',news:'news/'};
export const esc = v => String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function safeAsset(p){ const v=String(p||'').replace(/^\/+/, '').replace(/^afra-tejarat-mad\//,''); return /^(assets\/)[\p{L}a-zA-Z0-9_./ -]+$/u.test(v)&&!v.includes('..') ? v : 'assets/photos/components.webp'; }
const icons={play:'<path d="m9 5 11 7-11 7V5Z"/>',pause:'<path d="M9 5v14m6-14v14"/>',arrow:'<path d="M5 12h14m-6-6 6 6-6 6"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18Z"/>',search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',layers:'<path d="m12 3 10 6-10 6L2 9Zm-9 11 9 5 9-5M3 18l9 5 9-5"/>',check:'<path d="M20 7 10 17l-5-5"/><path d="M20 13v7H4V4h10"/>',truck:'<path d="M2 5h12v12H2Zm12 5h4l4 4v3h-8"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="19" r="2"/>',menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>',phone:'<path d="M5 3h4l2 5-3 2a16 16 0 0 0 6 6l2-3 5 2v4c0 3-4 3-6 2A22 22 0 0 1 3 9c-1-2-1-6 2-6Z"/>',pin:'<path d="M19 10c0 6-7 12-7 12S5 16 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/>'};
export const icon=(name)=>`<svg class="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]||icons.arrow}</svg>`;
export const playbackIcons = `<span data-play-icon>${icon('play')}</span><span data-pause-icon>${icon('pause')}</span>`;

export const d65Reference = {
 id: 'smartroc-d65',
 category: 'mining',
 model: 'Epiroc SmartROC D65',
 name: {fa:'حسگر تعویض میله', en:'Rod changer sensor'},
 title: {fa:'حسگر تعویض میلهٔ SmartROC D65', en:'SmartROC D65 rod changer sensor'},
 aliases: 'Epiroc اپیراک اپیروک اپيراك SmartROC Smart ROC اسمارت راک اسمارت‌راک D65 D 65 دی ۶۵ دی۶۵ ۶۵ rod changer rod changing sensor حسگر سنسور راد تعویض میله قطعات حفاری پارت نامبر',
 photos: [
  {file:'d65-reference-tip', alt:{fa:'نمای سر حسگر و بدنهٔ رزوه‌دار',en:'Sensor tip and threaded body'}},
  {file:'d65-reference-connector', alt:{fa:'نمای اتصال حسگر',en:'Sensor connector end'}}
 ],
 summary: {
  fa:'حسگر دستگاهتان را با این تصاویر مقایسه کنید. شماره فنی یا مشخصات دستگاه را بفرستید تا قطعه مناسب را بررسی کنیم.',
  en:'Compare these two photos with the sensor on your machine. Send the part number or machine details so we can check the right part.'
 }
};

export function normalizeSearch(value) {
 return String(value??'').normalize('NFKC').toLowerCase()
  .replace(/[يى]/g,'ی').replace(/ك/g,'ک')
  .replace(/[۰-۹٠-٩]/g,d=>String(d.charCodeAt(0)%16))
  .replace(/[\p{P}\p{Z}\u200c\u200d]+/gu,' ').trim();
}

const labels={
 fa:{network:'شبکه همکاری‌های تجاری',home:'خانه',products:'محصولات و صنایع',detail:'حوزه تأمین',capabilities:'توانمندی‌ها',process:'نحوه همکاری',markets:'بازارهای بین‌المللی',about:'درباره افرا',quote:'درخواست استعلام',credits:'حقوق تصاویر',privacy:'حریم خصوصی',skip:'رفتن به محتوای اصلی',menu:'بازکردن منو',close:'بستن منو',explore:'مشاهده حوزه‌های فعالیت',more:'بیشتر درباره افرا',all:'همه حوزه‌های فعالیت',discover:'بررسی این حوزه',start:'درخواست شما، نقطه شروع ماست.',cta:'مشخصات را بفرستید. مسیر تأمین را با هم روشن کنیم.',ctaBody:'شماره فنی، مشخصات یا شرح نیازتان را آماده کنید؛ از همین‌جا شروع کنید.',independent:'افرا تأمین‌کنندهٔ مستقل قطعات صنعتی است و نمایندگی رسمی برندها را ندارد.',illustration:'تصاویر، نمونه‌ای از صنعت و تجهیزات هستند و موجودی یا پروژه‌های اجراشده افرا را نشان نمی‌دهند.',photoCredit:'عکس حفاری: W.carter · CC BY 4.0',introLabel:'افرا تجارت ماد',focusLabel:'حوزه‌های تخصصی',marketsLabel:'ارتباطات بین‌المللی',processLabel:'از استعلام تا تحویل',navLabel:'راهبری اصلی',language:'English',contact:'اطلاعات تماس',phone:'دفتر تهران',mobile:'مدیریت',email:'ایمیل شرکت',address:'نشانی',ceo:'مدیرعامل',rep:'مشاور و نماینده شرکت',scope:'نمونه کالاها',needed:'برای خرید چه اطلاعاتی لازم است؟',scopeNote:'برای اطلاع از موجودی و زمان تحویل، مشخصات کالا و تعداد را بفرستید.',brandContext:'نمونه کاربرد و سازندگان',brandNote:'درخواست‌های مرتبط با تجهیزاتی از Komatsu، Liebherr، Epiroc، Sandvik بر اساس مشخصات بررسی می‌شوند. نام برند صرفاً برای شناخت کاربرد است.',marketNote:'این کشورها بازارها و ارتباطات تأمین ما را نشان می‌دهند؛ نشانی دفاتر افرا محسوب نمی‌شوند.',search:'جست‌وجوی حوزه یا محصول',searchPh:'مثلاً فیلتر، قطعه، لوله…',noResults:'حوزه‌ای مطابق جست‌وجوی شما پیدا نشد.',clear:'پاک‌کردن جست‌وجو',rfqTitle:'نیاز صنعتی شما چیست؟',rfqIntro:'یک درخواست کوتاه ثبت کنید؛ پیش از ارسال، متن آماده‌شده را بررسی می‌کنید.',name:'نام و نام خانوادگی',company:'شرکت / سازمان',contactEmail:'ایمیل تماس',category:'حوزه درخواست',item:'نام کالا / مشخصات اصلی',part:'شماره فنی (اختیاری)',qty:'تعداد / مقدار و واحد',notes:'توضیحات فنی و مقصد تحویل (اختیاری)',select:'انتخاب کنید',review:'پیش‌نمایش استعلام',required:'ضروری',formNotice:'پیش‌نویس در همین مرورگر می‌ماند؛ پس از بررسی، خودتان از طریق واتساپ یا ایمیل ارسال کنید.',reviewTitle:'پیش‌نمایش استعلام',reviewNote:'هنوز پیامی ارسال نشده است.',wa:'ادامه در واتساپ',sendMail:'بازکردن در ایمیل',copy:'کپی متن درخواست',download:'دریافت متن درخواست',copied:'متن درخواست کپی شد.',copyFailed:'کپی خودکار ممکن نشد؛ از گزینه دریافت متن استفاده کنید.',edit:'ویرایش درخواست',attach:'نقشه یا فایل فنی را در واتساپ یا ایمیل پیوست کنید.',support:'ارتباط مستقیم',valid:'لطفاً موارد ضروری را کامل و ایمیل را بررسی کنید.',specTitle:'برای شروع چه اطلاعاتی لازم است؟',specBody:'شماره فنی یا نقشه، تعداد، مدل دستگاه یا گرید متریال و مقصد تحویل را بفرستید تا بررسی را شروع کنیم.',aboutWork:'مبنای همکاری',aboutPeople:'مدیریت و ارتباطات',notFound:'این حوزه یافت نشد.',backProducts:'بازگشت به حوزه‌ها',privacyTitle:'اطلاعات شما در این سایت',privacyBody:'این وب‌سایت ابزار تحلیل بازدید یا کوکی تبلیغاتی ندارد. انتخاب زبان و پیش‌نویس فرم در حافظه محلی مرورگر شما نگهداری می‌شود. اطلاعات فرم به سرور افرا ارسال یا در آن ذخیره نمی‌شود. با انتخاب واتساپ یا ایمیل، اطلاعات در اختیار سرویس مربوط قرار می‌گیرد و ارسال نهایی با شماست. پیش‌نویس را می‌توانید با دکمه پاک‌کردن حذف کنید.',reset:'پاک‌کردن پیش‌نویس',draftCleared:'پیش‌نویس پاک شد.',rights:'افرا تجارت ماد. تمامی حقوق محفوظ است.',creditTitle:'حقوق و مجوز تصاویر',creditIntro:'تصاویر سه برند در صفحهٔ نخست و صفحات برندها با هوش مصنوعی ساخته شده‌اند و مدل یا موجودی مشخصی را نشان نمی‌دهند. مشخصات و مجوز عکس‌های صنعتی را در ادامه می‌بینید.',source:'صفحه منبع',license:'مجوز',changes:'تغییرات: تغییر اندازه، تبدیل به WebP و برش نمایشی متناسب با قاب.',values:['مشخصات روشن','مقایسه مستند','پیگیری منظم'],quoteSubject:'درخواست استعلام | افرا تجارت ماد',languageSwitch:'تغییر زبان به انگلیسی'},
 en:{network:'Business Network',home:'Home',products:'Products & Industries',detail:'Sourcing Category',capabilities:'Capabilities',process:'How We Work',markets:'International Markets',about:'About Afra',quote:'Request a Quote',credits:'Image Credits',privacy:'Privacy',skip:'Skip to main content',menu:'Open menu',close:'Close menu',explore:'Explore our industries',more:'Meet Afra',all:'Explore all industries',discover:'Explore this category',start:'Your requirement. Our starting point.',cta:'Your next sourcing conversation starts here.',ctaBody:'Bring a part number, specification or project requirement. Let’s clarify the next step.',independent:'Afra is an independent industrial sourcing company. Brand references do not imply authorised dealership or endorsement.',illustration:'Industry photographs illustrate equipment and applications; they do not represent Afra inventory or completed projects.',photoCredit:'Drilling photo: W.carter · CC BY 4.0',introLabel:'MEET AFRA',focusLabel:'OUR SOURCING FOCUS',marketsLabel:'INTERNATIONAL CONNECTIONS',processLabel:'FROM INQUIRY TO HANDOVER',navLabel:'Main navigation',language:'فارسی',contact:'Contact details',phone:'Tehran office',mobile:'Management',email:'Company email',address:'Address',ceo:'CEO',rep:'Advisor & Company Representative',scope:'Example products',needed:'What to send',scopeNote:'Send the specifications and quantity to check availability and lead time.',brandContext:'Equipment & application references',brandNote:'Requirements for Komatsu, Liebherr, Epiroc and Sandvik equipment, are reviewed against specifications. Brand names identify applications only.',marketNote:'These countries describe markets and sourcing connections; they are not a list of Afra offices.',search:'Search industries or products',searchPh:'Try filters, components, pipes…',noResults:'No categories match your search.',clear:'Clear search',rfqTitle:'What do you need to source?',rfqIntro:'Share a short requirement. You can review the prepared message before choosing how to send it.',name:'Full name',company:'Company / organisation',contactEmail:'Contact email',category:'Requirement category',item:'Item / main specification',part:'Part number (optional)',qty:'Quantity and unit',notes:'Technical notes & delivery destination (optional)',select:'Please select',review:'Preview inquiry',required:'Required',formNotice:'Your draft stays in this browser. Review it, then send it through WhatsApp or email.',reviewTitle:'Inquiry preview',reviewNote:'Nothing has been sent yet.',wa:'Continue in WhatsApp',sendMail:'Open in email',copy:'Copy request',download:'Download request',copied:'Request copied.',copyFailed:'Automatic copy is unavailable. Please download the request instead.',edit:'Edit request',attach:'Attach drawings or technical files in WhatsApp or email.',support:'Talk to Afra',valid:'Please complete the required fields and check your email address.',specTitle:'What do you need to send?',specBody:'Send a part number or drawing, quantity, equipment model or material grade, and delivery location so we can begin our review.',aboutWork:'Our working approach',aboutPeople:'Management & contacts',notFound:'This category could not be found.',backProducts:'Back to all industries',privacyTitle:'Your information on this website',privacyBody:'This website uses no visitor analytics or advertising cookies. Your language preference and form draft are kept in your browser’s local storage. Form data is not submitted to or stored on an Afra server. Choosing WhatsApp or email passes the message to that service; you control the final send. Use Clear draft to remove the saved draft.',reset:'Clear draft',draftCleared:'Draft cleared.',rights:'Afra Tejarat Mad. All rights reserved.',creditTitle:'Image licences and credits',creditIntro:'The three brand illustrations are AI-generated and do not depict specific models or actual stock. Photo credits and licences are listed below.',source:'Source page',license:'Licence',changes:'Changes: resized, converted to WebP and cropped in display to fit the layout.',values:['Clear specifications','Documented comparison','Consistent follow-through'],quoteSubject:'RFQ | Afra Tejarat Mad',languageSwitch:'Switch language to Persian'}
};
labels.fa.news="آرشیو اخبار";
labels.fa.trade="خدمات بازرگانی";
labels.en.trade="Trade services";
labels.en.news="News archive";
export const getLabels = lang => labels[lang==='en'?'en':'fa'];
// Five destinations, shared by prerendered pages, article templates and the live CMS.
export function mobileNav(lang,root,page){
 const labels={
  fa:['خانه','کالاها','بازارها','اخبار','تماس','دسترسی سریع'],
  en:['Home','Products','Markets','News','Contact','Quick navigation'],
  ar:['الرئيسية','المنتجات','الأسواق','الأخبار','اتصال','التنقل السريع'],
  zh:['首页','产品','市场','新闻','联系','快捷导航'],
  tr:['Ana sayfa','Ürünler','Pazarlar','Haberler','İletişim','Hızlı erişim']
 }[lang];
 const keys=['home','products','markets','news','contact'];
 const shapes=[
  '<path d="M3 10 12 3l9 7v10H15v-7H9v7H3z"/>',
  '<path d="m3 7 9-4 9 4v10l-9 4-9-4V7Zm0 0 9 4 9-4M12 11v10M7.5 5l9 4"/>',
  '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
  '<path d="M5 19V4h16v15a2 2 0 0 1-2 2H5a3 3 0 0 1-3-3V8h3M9 8h8M9 12h8M9 16h5"/>',
  icons.phone
 ];
 const active=['detail','d65','cat','komatsu','epiroc','mahlePiston'].includes(page)?'products':page==='network'?'markets':page==='article'?'news':page;
 const regional=!['fa','en'].includes(lang);
 const prefix=root+(lang==='fa'?'':lang+'/');
 return '<nav class="afra-dock" aria-label="'+labels[5]+'">'+keys.map((key,i)=>{
  const url=regional?(key==='news'?root+'en/news/':prefix+(key==='home'?'':'#'+key)):prefix+routes[key];
  const state=active===key?' aria-current="'+(page===key?'page':'location')+'"':'';
  return '<a class="afra-dock-link" data-dest="'+key+'"'+state+' href="'+url+'"><svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+shapes[i]+'</svg><span>'+labels[i]+'</span></a>';
 }).join('')+'</nav>';
}
// Public RFQ was retired; preserve useful catalogue links and direct contact.
export function retireRfq(html){
 html=html.replace(/<section\b[^>]*id="inquiry"[^>]*>[\s\S]*?<\/section>/gi,'')
  .replace(/<div class="af-contact-rfq">[\s\S]*?<\/div>/gi,'')
  .replace(/<section\b[^>]*class="cta-section"[^>]*>[\s\S]*?<\/section>/gi,section=>/href="[^"]*request-quote\//i.test(section)?'':section);
 html=html.replace(/<a\b([^>]*?)>([\s\S]*?)<\/a>/gi,(full,attrs,inner)=>{
  const href=attrs.match(/\bhref="([^"]*)"/i)?.[1]||'';
  if(href==='#inquiry')return '';
  if(/^mailto:/i.test(href)&&(/Teklif%20talebi|%D8%B7%D9%84%D8%A8%20%D8%B9%D8%B1%D8%B6%20%D8%B3%D8%B9%D8%B1|%E6%8F%90%E4%BA%A4%E8%AF%A2%E4%BB%B7/i.test(href)))return '';
  const route=href.match(/^(.*?)request-quote\/(.*)$/i);
  if(!route)return full;
  const prefix=route[1],query=route[2];
  const replaceHref=target=>'<a'+attrs.replace(/\bhref="[^"]*"/i,'href="'+prefix+target+'"')+'>'+inner+'</a>';
  if(/item=meiller/i.test(query))return replaceHref('products/categories/heavy-equipment/');
  if(/af-market-flag/.test(inner))return replaceHref('markets/');
  if(/Mining machinery filters|فیلتر ماشین‌آلات معدنی/.test(inner))return replaceHref('products/categories/mining/');
  if(/class="round-link"/.test(attrs))return replaceHref('contact-us/');
  return '';
 });
 return html.replace(/(assets\/(?:site|management|home-bodaghi|depth\/afra|international|brand-strip|compact-footer|company-news|event-article|buying-guides|holiday-greeting|commercial-type|article-share)\.css)(?:\?v=[^"']*)?(?=["'])/g,'$1?v=afra-studio-20261230a')
  .replace(/\sdata-quote="[^"]*"\sdata-action="[^"]*"/g,'')
  .replace('<p>شمارهٔ فنی یا مدل دستگاه را برای بررسی بفرستید.</p>','')
  .replace('<p>Include the part number or equipment model in your inquiry.</p>','')
  .replace(/(assets\/site\.mjs\?v=)[^"']+/g,'$1afra-customer-20270101')
  .replace(/(assets\/showcase\.mjs\?v=)[^"']+/g,'$1afra-studio-20261230a');
}
export function legacyRfqPage(lang){
 const en=lang==='en', title=en?'Contact Afra':'تماس با افرا',target='../contact-us/';
 return '<!doctype html><html lang="'+lang+'" dir="'+(en?'ltr':'rtl')+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url='+target+'"><link rel="canonical" href="'+target+'"><title>'+title+'</title></head><body><main><h1>'+title+'</h1><p><a href="'+target+'">'+title+'</a></p></main></body></html>\n';
}

// Older CMS snapshots may still contain prompts for the discontinued form.
const retiredPrompts = new Map([
 ['استعلام را آماده و ارسال کنید','نیاز پروژه را مشخص می‌کنیم'],
 ['Prepare and send your request','Identify project requirements'],
 ['کالا، تعداد و مقصد را وارد کنید؛ سپس پیام را در واتس‌اپ یا ایمیل ارسال کنید.','نوع کالا، تعداد و محل تحویل را با خریدار مشخص می‌کنیم.'],
 ['Enter item, quantity and destination, then send via WhatsApp or email.','We confirm the item, quantity and delivery destination with the buyer.'],
 ['پیگیری استعلام و هماهنگی تحویل.','هماهنگی خرید و تحویل قطعه.'],
 ['Inquiry follow-up and delivery coordination.','Purchasing and delivery coordination.'],
 ['استعلام مواد فرآوری و فلوتاسیون با مشخصات و بسته‌بندی روشن.','مواد فرآوری و فلوتاسیون با گرید و بسته‌بندی موردنیاز معدن.'],
 ['استعلام‌های چندقلم و پروژه‌ای','تأمین چند قلم کالا برای یک پروژه'],
 ['Multi-item and project RFQs','Multi-item project orders'],
 ['Drilling and excavation equipment inquiries','Drilling and excavation equipment']
]);
function catalogueText(value){return retiredPrompts.get(value)??value}
export function renderSite(d,lang,page,root='./',credits=[],categoryId=''){
 const l=labels[lang], t=o=>catalogueText(o?.[lang]??''), other=lang==='fa'?'en':'fa';
 const link=(p,loc=lang)=>root+(loc==='en'?'en/':'')+routes[p];
 const catLink=(id,loc=lang)=>root+(loc==='en'?'en/':'')+'products/categories/'+encodeURIComponent(id)+'/';
 const asset=p=>root+safeAsset(p);
 const arrow=icon('arrow');
 const fa=lang==='fa';
 const localized=(persian,english)=>fa?persian:english;
 const responsiveWidths={'assets/photos/afra-cat.webp':1100,'assets/photos/afra-epiroc.webp':1100,'assets/photos/wheel-loader.webp':1200,'assets/photos/drilling-rig.webp':1400,'assets/photos/afra-komatsu.webp':1100,'assets/photos/components.webp':1200,'assets/photos/pipes.webp':1200,'assets/photos/chemicals.webp':1200,'assets/photos/refractories.webp':1200,'assets/photos/rail.webp':1200,'assets/photos/industrial-piping.webp':1200};
 const responsive=src=>{const width=responsiveWidths[src];if(!width)return ''; const stem=src.slice(0,-5),sizes='(max-width: 700px) 90vw, (max-width: 1120px) 48vw, 600px';return ` srcset="${esc(asset(stem+'-480.webp'))} 480w, ${esc(asset(stem+'-800.webp'))} 800w, ${esc(asset(src))} ${width}w" sizes="${sizes}"`;};
 const img=(src,alt,cls='',eager=false)=>`<img class="${cls}" src="${esc(asset(src))}"${responsive(src)} alt="${esc(alt)}"${alt?'':' role="presentation"'} width="${['assets/photos/afra-cat.webp','assets/photos/afra-epiroc.webp'].includes(src)?1100:1200}" height="${['assets/photos/afra-cat.webp','assets/photos/afra-epiroc.webp'].includes(src)?733:src==='assets/photos/mercedes-2624-dump-truck.webp'?945:800}" ${eager?'fetchpriority="high" loading="eager"':'loading="lazy"'} decoding="async">`;
 const btn=(p,text,secondary=false)=>`<a class="button ${secondary?'button-light':'button-gold'}" href="${link(p)}">${esc(text)}${arrow}</a>`;
 const label=text=>`<p class="eyebrow">${esc(text)}</p>`;
 const heading=(k,title,description='')=>`<div class="section-heading">${label(k)}<h2>${esc(title).replace(/\n/g,'<br>')}</h2>${description?`<p>${esc(description)}</p>`:''}</div>`;
 const sectionHero=(title,desc,photo='assets/photos/industrial-piping.webp',showLabel=true)=>`<section class="page-hero"><div class="container page-hero-grid"><div>${showLabel?label(t(d.company.name)+' / '+l[page]):''}<h1>${esc(title).replace(/\n/g,'<br>')}</h1><p>${esc(desc)}</p></div>${img(photo,title,'page-hero-photo',true)}</div></section>`;
 const categoryCard=(c,i)=>`<a class="product-card" href="${catLink(c.id)}"><div class="card-photo">${img(c.image,t(c.title))}<span class="card-no">${String(i+1).padStart(2,'0')}</span></div><div class="card-content"><h3>${esc(t(c.title))}</h3><p>${esc(t(c.description))}</p><span class="text-link">${l.discover}${arrow}</span></div></a>`;
 const markets=(full=false)=>`<div class="market-grid">${d.markets.map(m=>`<a class="market-card" href="${link('markets')}#${esc(m.id)}" id="${full?esc(m.id):'market-'+esc(m.id)}"><span class="flag" role="img" aria-label="${esc(t(m.title))}">${esc(m.flag)}</span><span class="country-code" aria-hidden="true">${esc(m.id.toUpperCase())}</span><h3>${esc(t(m.title))}</h3><p class="market-role">${esc(t(m.role))}</p>${full?`<p>${esc(t(m.description))}</p>`:''}${arrow}</a>`).join('')}</div>`;
 const cta=()=>`<section class="cta-section"><div class="container cta-inner"><div><h2>${localized('استعلام قیمت و زمان تحویل','Get pricing and lead times')}</h2><p>${localized('نام یا شمارهٔ فنی کالا، تعداد و مقصد تحویل را بفرستید.','Send the product name or part number, quantity and delivery destination.')}</p></div>${btn('quote',l.quote)}</div></section>`;
 const header=`<a class="skip-link" href="#main">${l.skip}</a><div class="utility"><div class="container utility-inner"><span>${esc(lang==='fa'?'تأمین تخصصی تجهیزات، قطعات و مواد صنعتی':'EQUIPMENT · SPARE PARTS · INDUSTRIAL MATERIALS')}</span><a href="mailto:${esc(d.company.email)}" dir="ltr">${esc(d.company.email)}</a><a class="office-top" href="tel:${esc(d.company.phone.replace(/\s/g,''))}" dir="ltr">${esc(d.company.phone)}</a></div></div><header class="site-header"><div class="container header-inner"><a class="brand" href="${link('home')}" aria-label="${esc(t(d.company.name))} — ${l.home}"><img src="${root}assets/brand/afra-logo-industrial.svg" width="220" height="78" alt="${esc(t(d.company.name))}"></a><nav id="main-nav" class="main-nav" aria-label="${l.navLabel}">${['products','capabilities','process','markets','network','news','about','contact'].map(p=>`<a href="${link(p)}${lang==="fa"&&p==="network"?"#domestic-clients":""}" ${p===page||(p==='products'&&['detail','d65'].includes(page))?'aria-current="page"':''}>${p==='products'&&lang==='fa'?'محصولات و خدمات':p==='network'?localized('مشتریان افرا','Network'):p==='news'?localized('اخبار','News'):p==='contact'?localized('تماس','Contact'):l[p]}</a>`).join('')}</nav><div class="header-actions"><a class="language-switch" data-language-switch href="${page==='detail'&&categoryId?catLink(categoryId,other):link(page,other)}" lang="${other}" dir="${other==='en'?'ltr':'rtl'}" aria-label="${l.languageSwitch}"><span aria-hidden="true">${icon('globe')}</span>${other==='en'?'EN':'FA'}</a><a class="header-rfq" href="${link('quote')}">${l.quote}${arrow}</a><button class="menu-toggle" type="button" aria-controls="main-nav" aria-expanded="false" aria-label="${l.menu}">${icon('menu')}</button></div></div></header>`;
 const officeTel='tel:'+d.company.phone.replace(/[^+\d]/g,'');
 const contactNumber=(number)=>`<a href="tel:${esc(number.replace(/[^+\d]/g,''))}" dir="ltr">${esc(number)}</a>`;
 const officePhones=[d.company.phone,d.company.phoneSecondary].filter(Boolean);
 const officeMail='mailto:'+d.company.email;
 const officeMap='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(d.company.address.fa);
 const contactTitle=localized('تماس با افرا','Contact Afra');
 const referenceHref=link('d65');
 const mahleHref=link('mahlePiston');
 const referenceQuote=link('quote')+'?reference='+d65Reference.id;
 const referenceLink=(extraClass='')=>`<a class="text-link ${extraClass}" href="${referenceHref}">${localized('مشخصات قطعه','Part specifications')}${arrow}</a>`;
 const storySection=(archive,latestOnly=false)=>{
  const companyStory=["2026-12-18","۲۷ آذر ۱۴۰۵","18 Dec 2026","بازدید دکتر قادر بوداغی از نمایشگاه بین‌المللی قطعات خودرو ۱۴۰۵","Dr. Ghadar Boudaghi visits Tehran Auto Parts Exhibition 2026","اخبار افرا تجارت ماد","Afra Tejarat Mad company news","news/iapex-tehran-2026/","iapex-2026-cover","رویدادها","Industry events","دکتر قادر بوداغی، مدیرعامل افرا تجارت ماد، در دومین روز بیست‌ویکمین نمایشگاه بین‌المللی قطعات، لوازم و مجموعه‌های خودرو تهران از غرفه‌های نمایشگاه بازدید کرد.","Dr. Ghadar Boudaghi, CEO of Afra Tejarat Mad, visited the 21st International Exhibition of Auto Parts, Components and Assemblies in Tehran on 18 December 2026."];
  const eventStory=["2026-12-26","۵ دی ۱۴۰۵","26 Dec 2026","نمایشگاه تبلیغات، برندسازی و زنجیره صادرات تهران ۱۴۰۵؛ زمان، ساعات و سالن انجمن","Tehran Advertising, Branding and Export Chain Exhibition 2026: dates, hours and association stand","اخبار صنعت افرا","Afra industry news","news/tehran-advertising-export-exhibition-1405/","afra-tehran-fairground-archive-2010","رویدادها","Industry events","بیست‌ودومین نمایشگاه تبلیغات و زنجیره صادرات؛ ۴ تا ۷ دی، ساعت ۸ تا ۱۵؛ انجمن مدیریت کسب‌وکار ایران در سالن ۸، غرفه ۴.","The 22nd exhibition runs 25–28 December, 08:00–15:00; Iran Business Management Association is in Hall 8, stand 4."];
  const agriculturalStory=['2026-12-28','۷ دی ۱۴۰۵','28 Dec 2026',agriculturalNews.fa.title,agriculturalNews.en.title,'اخبار افرا تجارت ماد','Afra Tejarat Mad company news',agriculturalSlug,'afra-maragheh-red-apples-2014','توسعه کسب‌وکار','Business development',agriculturalNews.fa.summary,agriculturalNews.en.summary];
  const asphaltStory=['2026-12-31','۱۰ دی ۱۴۰۵','31 Dec 2026',asphaltNews.fa.title,asphaltNews.en.title,'اخبار صنعت افرا','Afra industry news',asphaltSlug,'afra-asphalt-road-paving','رویدادها','Industry events',asphaltNews.fa.summary,asphaltNews.en.summary];
  const stories=[asphaltStory,...(archive?[agriculturalStory]:[]),eventStory,companyStory,...(archive?editorialNews:[]),...(d.industryNews||[])].filter(item=>item[7]===asphaltSlug||item[7]===agriculturalSlug||item[7]===companyStory[7]||item[7]===eventStory[7]||/^https:\/\//.test(item[7])).sort((a,b)=>b[0].localeCompare(a[0]));
  if(latestOnly){
   const label=localized('اخبار افرا','Afra news');
   const entries=stories.slice(0,4).map(([, , ,ft,et, , ,url, ,fc,ec])=>{
    const href=/^https:\/\//.test(url)?url:root+(lang==='en'?'en/':'')+url;
    return `<a class="af-ticker-card" href="${esc(href)}"><span class="af-ticker-topic">${esc(localized(fc,ec))}</span><span class="af-ticker-title">${esc(localized(ft,et))}</span></a>`;
   }).join('');
   // Critical CSS belongs to this small component, including the CMS render path.
   const style=`#site .af-news-ticker{box-sizing:border-box;display:flex;align-items:center;gap:12px;isolation:isolate;position:relative;padding:7px max(2%,12px);background:var(--af-black,#141414);color:#fff;min-height:56px;border-block:1px solid var(--af-graphite,#26343D);overflow:hidden;font-family:inherit}
#site .af-news-ticker *{box-sizing:border-box}
#site .af-ticker-label{flex:none;position:relative;z-index:3;color:var(--af-yellow,#F5C621);text-decoration:none;font-size:12px;font-weight:750;display:flex;align-items:center;justify-content:center;min-height:48px;min-width:48px;background:var(--af-black,#141414);white-space:nowrap;gap:7px}
#site .af-ticker-label::before{content:'';display:block;width:6px;height:6px;background:var(--af-yellow,#F5C621);border-radius:50%;flex:none}
#site .af-ticker-label:hover{text-decoration:underline}
#site .af-ticker-viewport{flex:1;min-width:0;position:relative;z-index:0;contain:paint;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;overscroll-behavior-inline:contain}
#site .af-ticker-viewport::-webkit-scrollbar{display:none}
#site .af-ticker-track{display:flex;width:max-content;will-change:transform}
#site .af-ticker-group{display:flex;align-items:center;gap:10px;padding-inline-end:10px;flex:none}
#site .af-ticker-card{display:flex;flex:none;align-items:center;gap:12px;border:1px solid var(--af-muted,#4A5963);min-height:39px;padding:6px 15px;color:#fff;background:transparent;text-decoration:none;white-space:nowrap;line-height:1.55;border-radius:0;font-size:14px;font-weight:550}
#site .af-ticker-card:hover{border-color:var(--af-yellow,#F5C621);color:#fff;text-decoration:underline;text-underline-offset:3px}
#site .af-ticker-topic{font-size:11px;font-weight:700;color:var(--af-yellow,#F5C621)}
#site .af-ticker-toggle{width:48px;height:48px;min-width:48px;min-height:48px;display:grid;place-items:center;flex:0 0 48px;position:relative;z-index:4;padding:0;margin:0;background:var(--af-black,#141414);border:0;color:var(--af-yellow,#F5C621);font:600 16px/1 Arial,sans-serif;cursor:pointer}
#site .af-ticker-toggle[hidden],#site .af-ticker-group[hidden]{display:none!important}
#site .af-news-ticker :focus-visible{outline:2px solid var(--af-yellow,#F5C621);outline-offset:-2px}
#site .af-news-ticker[data-motion=on] .af-ticker-viewport{overflow:hidden}
#site .af-news-ticker[data-motion=on] .af-ticker-track{animation:afra-tick-left var(--af-ticker-duration,52s) linear infinite}
html[dir=rtl] #site .af-news-ticker[data-motion=on] .af-ticker-track{animation-name:afra-tick-right}
#site .af-news-ticker[data-motion=on]:hover .af-ticker-track,#site .af-news-ticker[data-motion=on]:focus-within .af-ticker-track{animation-play-state:paused}
@keyframes afra-tick-left{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@keyframes afra-tick-right{from{transform:translateX(0)}to{transform:translateX(50%)}}
#site .af-about-details{min-width:0;justify-self:stretch}
#site .af-about-details>summary{cursor:pointer;font-weight:650;font-size:15px;color:#343a39;padding:12px 0;list-style-position:inside;text-decoration:underline;text-underline-offset:4px}
#site .af-about-details .af-gallery{margin-top:8px}
body[data-page=home] #site .af-bod-about{grid-template-columns:minmax(0,1fr) minmax(0,1fr);padding-block:26px;align-items:start}
@media(max-width:840px){#site .af-news-ticker{padding:5px 8px;gap:8px;min-height:54px}#site .af-ticker-label{font-size:11px;gap:5px}#site .af-ticker-card{font-size:13px;padding:6px 11px;gap:8px;min-height:38px}#site .af-ticker-topic{font-size:10px}#site .af-ticker-toggle{width:48px;height:48px;min-width:48px;min-height:48px}body[data-page=home] #site .af-bod-about{grid-template-columns:1fr;gap:8px;padding-block:20px}}
@media(prefers-reduced-motion:reduce){#site .af-news-ticker .af-ticker-track{animation:none!important}#site .af-news-ticker[data-motion=on] .af-ticker-viewport{overflow-x:auto}}#site .af-ticker-toggle span{pointer-events:none}`;
   return `<section class="af-news-ticker" data-afra-ticker data-archive="${link('news')}" aria-label="${label}"><style>${style}</style><a class="af-ticker-label" href="${link('news')}">${label}</a><div class="af-ticker-viewport" tabindex="0" aria-label="${localized('آخرین خبرها؛ پیمایش افقی','Latest headlines; horizontal scrolling')}"><div class="af-ticker-track"><div class="af-ticker-group" data-ticker-original>${entries}</div></div></div><button class="af-ticker-toggle" type="button" aria-label="${localized('توقف حرکت خبرها','Pause headlines')}" hidden><span aria-hidden="true">Ⅱ</span></button></section>`;
  }
  const title=archive?localized('اخبار افرا و صنعت','Afra & industry news'):localized('اخبار صنعت و معدن','Industry & mining news');
  const monthFormat=new Intl.DateTimeFormat(fa?'fa-IR':'en-GB',{month:'long',year:'numeric',timeZone:'UTC'});
  const monthOf=iso=>monthFormat.format(new Date(iso+'T12:00:00Z'));
  const options=values=>[...new Set(values)].map(value=>`<option value="${esc(value)}">${esc(value)}</option>`).join('');
  const list=archive?stories:stories.slice(0,10);
  // Only credit commissioned editorial contributions. Keep the primary publisher separate.
  const author=localized('دکتر حسن بودلایی','Dr Hasan Boudlaie');
  const role=localized('مشاور مدیرعامل و نمایندهٔ توسعهٔ کسب‌وکار بین‌الملل شرکت افرا تجارت ماد','CEO Advisor and International Business Development Representative, Afra Tejarat Mad');
  const briefs=[
   ['cat-cs7-cp7-europe','CS7 و CP7 را چطور مقایسه کنیم؟','How should buyers compare the CS7 and CP7?',
   'اگر جنس خاک در طول مسیر تغییر می‌کند، هزینهٔ نصب و باز کردن روکش و زمان توقف غلتک را هم در مقایسه بیاورید. ممکن است تفاوت دو پیشنهاد در کارگاه روشن شود، نه در قیمت خرید.',
   'Where soil changes along the route, include the labour and downtime for fitting and removing the shell. Compare both options over the same work schedule.',
   'افرا تجارت ماد امکان تأمین قطعات غلتک را بررسی می‌کند. مدل، شماره سریال و عکس پلاک را بفرستید تا تطابق قطعه بررسی شود.',
   'Afra can assess roller parts sourcing. Send the model, serial number and a clear photo of the machine plate.',
   'استعلام قطعات کاترپیلار','Enquire about Cat parts','?category=heavy-equipment&brand=cat'],
   ['metso-tomra-ore-sorting','آزمون جداسازی چه چیزی را باید نشان دهد؟','What should a sorting trial demonstrate?',
   'حذف باطله وقتی ارزش دارد که بدانیم چه مقدار مادهٔ ارزشمند هم از مدار خارج می‌شود. از فروشنده بخواهید برای نمونه‌ای از معدن خودتان، عیار خوراک و دو جریان خروجی را همراه با وزن هرکدام گزارش کند.',
   'Rejecting more rock can also discard valuable mineral. Ask for the mass and grade of the feed and both output streams from a trial on representative samples from your mine.',
   'انتخاب تجهیزات فرآوری به نوع کانسنگ، دانه‌بندی و ظرفیت ساعتی خط بستگی دارد.',
   'Equipment selection depends on the ore type, particle size range and hourly throughput.',
   'استعلام تجهیزات فرآوری','Enquire about processing equipment',''],
   ['studio-sandvik-battery-power','در یک شیفت چند تن بار جابه‌جا می‌شود؟','How much ore moves in one shift?',
   'دو لودر را در مسیری با شیب و طول یکسان مقایسه کنید. زمان تعویض باتری، صف شارژ و توقف تعمیراتی را در محاسبهٔ تناژ هر شیفت لحاظ کنید.',
   'Compare loaders on the same gradient and haul distance. Include battery swaps, charging queues and maintenance stops when calculating tonnes per shift.',
   'برای بررسی تأمین قطعات لودر توسط افرا، مدل، ساعت کارکرد و شماره فنی قطعه را ارسال کنید.',
   'Afra can review loader parts requirements against the model, service hours and part number.',
   'استعلام قطعات لودر','Enquire about loader parts',''],
   ['sandvik-wins-two-major-underground','پیش از راه‌اندازی معدن چه قطعاتی را سفارش دهیم؟','Which spares should arrive before restart?',
   'برای هر ماشین، زمان تأمین قطعه را با حداکثر توقف قابل‌تحمل مقایسه کنید. یک قطعهٔ کم‌مصرف با زمان تحویل طولانی ممکن است پیش از اقلام مصرفی به سفارش نیاز داشته باشد.',
   'Compare the lead time of each part with the downtime the mine can tolerate. A rarely replaced component may need ordering before routine consumables.',
   'افرا امکان تأمین اقلام ناوگان را بررسی می‌کند. فهرست شماره‌های فنی، تعداد و تاریخ موردنیاز را بفرستید.',
   'Send Afra part numbers, quantities and required dates for a sourcing review of your fleet spares.',
   'استعلام قطعات ناوگان','Enquire about fleet spares','']
  ];
  function contextCard(url,storyId,source){
   if(!archive)return '';
   const b=briefs.find(x=>storyId===x[0]||url.includes(x[0]));
   if(!b)return '';
   const pick=i=>esc(b[fa?i:i+1]);
   return `<div class="af-insight">
    <a class="af-primary" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${localized('منبع اصلی','Original source')} · ${esc(source)} ↗</a>
    <div>${localized('خلاصه و تحلیل','Summary and analysis by')} <a rel="author" href="${link('hb')}">${author}</a></div>
    <details><summary>${pick(1)}</summary><div class="af-role">${role}</div><p>${pick(3)}</p>
     <p class="af-sourcing">${pick(5)}</p><a class="af-enquire" href="${esc(link('quote')+b[9])}">${pick(7)}</a></details></div>`;
  }
  const archiveNotes=[
   ['fulcrum-strengthens','فولکروم متالز برای خرید حقوق سطحی اراضی بیشتری در محدودهٔ باطله‌های تک‌هیوز در کرکلند لیکِ انتاریو توافق کرده است. دسترسی به زمین یکی از مقدمات بررسی بازیابی مواد از این باطله‌هاست.','Fulcrum Metals signed agreements for additional surface rights at Teck Hughes in Kirkland Lake, Ontario. Land access is one step in evaluating the recovery of minerals from the tailings.'],
   ['zijin-longking','به گزارش اینترنشنال ماینینگ، شرکت زیجین لانگ‌کینگ ناوگانی از کامیون‌های باتری‌دار مدل ZL150E را به مقصد معدن طلای آکیم در غنا ارسال کرد. برای مقایسهٔ این کامیون‌ها با ناوگان دیزلی، زمان شارژ و بار جابه‌جاشده در هر شیفت اهمیت دارد.','International Mining reported that Zijin Longking shipped ZL150E battery trucks to the Akyem gold mine in Ghana. Charging downtime and tonnes hauled per shift matter when comparing them with a diesel fleet.'],
   ['normet-to','نورمت برای گسترش تولید و خدمات خود در شهر ایسالمی فنلاند ۷ میلیون یورو سرمایه‌گذاری می‌کند. این شرکت در مجاورت کارخانهٔ فعلی، زمینی ده‌هکتاری با ساختمان تولیدی و اداری خریداری کرده است.','Normet is investing €7 million in production and service facilities in Iisalmi, Finland. It has purchased a ten-hectare site with factory and office space next to its existing plant.'],
   ['bhp-lundin','بی‌اچ‌پی و لوندین ماینینگ تصمیم نهایی سرمایه‌گذاری در مرحلهٔ نخست پروژهٔ مس و طلای ویکونیا را تصویب کردند. برآورد هزینهٔ این مرحله برای دو شریک در مجموع ۸٫۷ میلیارد دلار است.','BHP and Lundin Mining approved the investment decision for the first stage of the Vicuña copper and gold project. The two partners estimate the combined cost of this stage at $8.7 billion.'],
   ['3761688','وزارت صنعت، معدن و تجارت سند راهبردی کاربرد هوش مصنوعی را با ۱۴ پروژهٔ پیشران ابلاغ کرد. برای ارزیابی کاربرد این طرح‌ها در یک واحد صنعتی، باید مشخص شود چه داده‌ای لازم است و نتیجه با کدام شاخص عملیاتی سنجیده می‌شود.','Iran’s Ministry of Industry, Mine and Trade announced an AI strategy with 14 flagship projects. Plant managers evaluating an application can start by identifying the data it needs and the operating metric it should improve.'],
   ['4717295','وزیر صمت از تشکیل شرکت راهبرد معدن و صنایع شمال‌غرب خبر داد. هدف اعلام‌شده، تأمین مالی و اجرای طرح‌های معدنی، به‌ویژه در حوزهٔ طلا و مس، با مشارکت سرمایه‌گذاران مردمی است.','Iran’s industry minister announced a new company to finance and carry out mining projects in the northwest. The proposed model invites individual investors to participate, particularly in gold and copper projects.'],
   ['3742400','ادارهٔ کل صمت خراسان رضوی برنامهٔ برگزاری نخستین سمپوزیوم بین‌المللی معدن ایران را در مشهد اعلام کرد. گزارش تسنیم به معرفی این رویداد و برنامهٔ اعلام‌شده برای آن می‌پردازد.','The provincial industry authority in Razavi Khorasan announced plans for the first Iran International Mining Symposium in Mashhad. Tasnim’s report covers the event announcement and programme.']
  ];
  const entries=list.map(([iso,fd,ed,ft,et,fs,es,url,photo,fc,ec,summaryFa,summaryEn,storyId],index)=>{
   const topic=localized(fc,ec);
   const name=localized(ft,et);
   const source=localized(fs,es);
   const summary=localized(summaryFa,summaryEn);
   const month=monthOf(iso);
   const companyNews=url===companyStory[7];
   const eventNews=url===eventStory[7]||url===asphaltSlug;
   const fruitNews=url===agriculturalSlug;
   const storyHref=fruitNews?link('news')+'afra-agricultural-export-initiative/':companyNews?link('news')+'iapex-tehran-2026/':url===asphaltSlug?link('news')+'tehran-bitumen-asphalt-exhibition-1405/':eventNews?link('news')+'tehran-advertising-export-exhibition-1405/':url;
   if(archive && index>=2){
    const attrs=' data-news-topic="'+esc(topic)+'" data-news-month="'+esc(month)+'" data-news-text="'+esc([name,source,topic,summary||''].join(' '))+'"';
    if(companyNews||eventNews||fruitNews)return `<li${attrs}><a class="af-headline" href="${esc(storyHref)}">${esc(name)}</a></li>`;
    const note=archiveNotes.find(x=>url.includes(x[0]));
    const body=summary||(note&&note[fa?1:2])||'';
    const visual=photo||(url.includes('metso')?'components':'hero-excavator');
    const insight=contextCard(url,storyId,source).replace('<details>','<details open>');
    return `<li${attrs}${storyId?' id="'+esc(storyId)+'"':''}><details class="af-reader" name="af-archive">
     <summary class="af-headline">${esc(name)}</summary>
     <div class="af-reading"><time datetime="${esc(iso)}">${esc(localized(fd,ed))}</time>
      <figure><img src="${esc(asset('assets/photos/'+visual+'.webp'))}" loading="lazy" decoding="async" alt="" role="presentation"><figcaption>${localized('تصویر موضوعی','Illustrative photo')}</figcaption></figure>
      <p>${esc(body)}</p>
      ${insight||`<a class="af-primary" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${localized('متن کامل در','Full story at')} ${esc(source)} ↗</a>`}
     </div></details></li>`;
   }
   if(!photo) return `<li id="${esc(storyId)}" data-news-topic="${esc(topic)}" data-news-month="${esc(month)}" data-news-text="${esc(name+' '+source+' '+topic+' '+(summary||''))}">
    <a class="af-story" href="${esc(storyHref)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(name+' · '+source)}">
     <div class="af-story-copy" style="grid-column:1/-1">
      <div class="af-story-meta"><time datetime="${esc(iso)}">${esc(localized(fd,ed))}</time></div>
      <${archive?'h2':'h3'} class="af-story-title">${esc(name)}</${archive?'h2':'h3'}>
      <p class="af-story-summary" style="display:block">${esc(summary)}</p>
      <span class="af-story-source">${esc(source)}</span>
     </div>
    </a>${contextCard(url,storyId,source)}</li>`;
   return `<li data-news-topic="${esc(topic)}" data-news-month="${esc(month)}" data-news-text="${esc(name+' '+source+' '+topic+' '+(summary||''))}">
    <a class="af-story" href="${esc(storyHref)}"${companyNews||eventNews||fruitNews?'':' target="_blank" rel="noopener noreferrer"'} aria-label="${esc(name + (source ? " · " + source : ""))}">
     <div class="af-story-media" data-caption="${url===asphaltSlug?localized(asphaltNews.fa.caption,asphaltNews.en.caption):fruitNews?localized('عکس آرشیوی مراغه، ۲۰۱۴','Archive: Maragheh, 2014'):companyNews?localized('تصویر بازدید از نمایشگاه','Exhibition visit photograph'):eventNews?localized('عکس آرشیوی محل نمایشگاه، ۲۰۱۰','Archive venue photograph, 2010'):localized('تصویر موضوعی','Illustrative photo')}">${fruitNews?'<img src="'+esc(asset('assets/photos/'+photo+'.webp'))+'" alt="'+esc(localized('سیب‌های سرخ مراغه، عکس آرشیوی ۲۰۱۴','Red apples in Maragheh, Iran, archival photograph from 2014'))+'" width="1280" height="720" loading="lazy" decoding="async">':url===asphaltSlug?'<img src="'+esc(asset('assets/photos/'+photo+'.webp'))+'" alt="'+esc(localized(asphaltNews.fa.alt,asphaltNews.en.alt))+'" width="1280" height="720" loading="lazy" decoding="async">':eventNews?'<img src="'+esc(asset('assets/photos/'+photo+'.webp'))+'" alt="'+esc(localized('محل دائمی نمایشگاه‌های بین‌المللی تهران، عکس آرشیوی ۲۰۱۰','Tehran International Permanent Fairground, archival photograph from 2010'))+'" width="1280" height="720" loading="lazy" decoding="async">':img('assets/photos/'+photo+'.webp',companyNews?localized('دکتر قادر بوداغی در نمایشگاه قطعات خودرو','Dr. Ghadar Boudaghi at the auto parts exhibition'):'')}</div>
     <div class="af-story-copy">
      <${archive?'h2':'h3'} class="af-story-title">${esc(name)}</${archive?'h2':'h3'}>

${summary?`      <p class="af-story-summary">${esc(summary)}</p>
`:''}
     </div>
    </a>${contextCard(url,storyId,source)}</li>`;
  });
  const cards=archive?entries.slice(0,2).join(''):entries.join('');
  const more=archive&&entries.length>2?`<div class="af-more"><h2>${localized('سایر اخبار','More news')}</h2><ul>${entries.slice(2).join('')}</ul></div>`:'';
  const filters=archive?`<details class="af-news-disclosure" data-news-disclosure hidden>
   <summary>${localized('جست‌وجو و فیلتر','Search and filters')}</summary>
   <form class="af-news-filters" data-news-filters hidden>
   <div><label for="news-search">${localized('جست‌وجو در خبرها','Search news')}</label><input id="news-search" type="search" autocomplete="off"></div>
   <div><label for="news-topic">${localized('موضوع','Topic')}</label><select id="news-topic"><option value="">${localized('همهٔ موضوع‌ها','All topics')}</option>${options(stories.map(item=>localized(item[9],item[10])).sort((a,b)=>a.localeCompare(b,lang)))}</select></div>
   <div><label for="news-month">${localized('ماه انتشار','Publication month')}</label><select id="news-month"><option value="">${localized('همهٔ ماه‌ها','All months')}</option>${options(stories.map(item=>monthOf(item[0])))}</select></div>
   <button type="reset" class="text-button" data-news-reset hidden>${localized('پاک‌کردن فیلترها','Clear filters')}</button>
  </form></details><p class="af-news-status" data-news-status role="status" hidden></p>`:'';
  const actions=archive?`<a class="text-link" href="${link('news')}guides/">${localized('رپرتاژهای آگهی','Sponsored articles')}${arrow}</a>`:
   `<div class="af-news-toolbar"><div class="af-news-controls" data-news-controls hidden>
    <button type="button" class="af-prev" data-news-prev aria-label="${localized('خبر قبلی','Previous story')}">${arrow}</button>
    <button type="button" data-news-pause aria-label="${localized('توقف نمایش خودکار اخبار','Pause automatic news rotation')}">${playbackIcons}</button>
    <button type="button" class="af-next" data-news-next aria-label="${localized('خبر بعدی','Next story')}">${arrow}</button>
   </div><a class="text-link" href="${link('news')}">${l.news}${arrow}</a></div>`;
  return `<section class="af-news ${archive?'af-news-archive':'af-news-preview'}" id="industry-news" aria-labelledby="af-news-title"><div class="container">
   <header class="af-news-head"><div><${archive?'h1':'h2'} id="af-news-title">${title}</${archive?'h1':'h2'}>
   <p${archive?' class="af-news-intro"':''}>${(archive?localized('اخبار شرکت، تجهیزات و بازارهای صنعت','Company news, equipment and industrial markets'):localized('تجهیزات، پروژه‌ها و بازارهای معدن','Mining equipment, projects and markets'))}</p></div>${actions}</header>
   ${archive?`<style>
.af-news-archive .af-news-list li:has(.af-insight){display:flex;flex-direction:column;background:#fff;border:1px solid #dcd7ce;border-radius:12px;overflow:hidden}
.af-news-archive .af-news-list li[hidden]{display:none!important}
.af-news-archive .af-news-list li:has(.af-insight) a.af-story{height:auto;flex:1 0 auto;border:0;border-radius:0}
.af-news-archive li:has(.af-insight) .af-story-source{display:none}
.af-news-archive .af-insight{padding:0 16px 13px;color:#243f46;font-size:16px;line-height:1.75;overflow-wrap:anywhere}
.af-news-archive .af-insight a{display:inline-flex;min-height:44px;padding:0;border:0;color:#155866;font-weight:650;text-decoration:underline;text-underline-offset:4px}
.af-news-archive .af-insight .af-primary{display:flex;border-top:1px solid #e6e1d8;color:#75501a}
.af-insight summary{cursor:pointer;min-height:44px;padding:9px 0;font-weight:700}
.af-insight details{margin-top:5px;border-top:1px solid #e6e1d8}
.af-insight .af-role{color:#546465;font-size:14px}
.af-news-archive .af-insight p{font-size:17px;line-height:1.85;margin:10px 0}
.af-insight .af-sourcing{border-inline-start:3px solid #ae8241;padding-inline-start:12px}
.af-insight :is(a,summary):focus-visible{outline:2px solid #155866;outline-offset:2px}
#site .af-news-archive .af-news-list{grid-template-columns:repeat(2,minmax(0,1fr))}
#site .af-news-archive .af-news-list .af-story-summary{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden;font-size:1rem;line-height:1.85}
@media(max-width:760px){#site .af-news-archive .af-news-list{grid-template-columns:1fr}}
.af-more{margin:2rem auto 1rem}
.af-more h2{font-size:1.35rem;margin:0;padding:0 0 .65rem;border-bottom:2px solid #273c3b}
.af-more ul{margin:0;padding:0;list-style:none}
.af-more li{border-bottom:1px solid #d5d5cd;scroll-margin-top:100px}
.af-more:not(:has(li:not([hidden]))){display:none}
.af-more .af-headline{display:flex;align-items:center;justify-content:space-between;gap:14px;cursor:pointer;font-size:1.075rem;font-weight:650;line-height:1.8;text-decoration:none;padding:14px 0;color:#1b302f;list-style:none}
.af-more summary::-webkit-details-marker{display:none}
.af-more .af-headline:after{content:'';flex:none;width:8px;height:8px;margin-inline:5px;border-right:2px solid #49615e;border-bottom:2px solid #49615e;transform:rotate(45deg)}
.af-more [open]>.af-headline:after{transform:rotate(225deg)}
.af-more a.af-headline:after{transform:rotate(135deg)}
html[lang=en] .af-more a.af-headline:after{transform:rotate(-45deg)}
.af-more .af-headline:hover,.af-more [open]>.af-headline{color:#855a12}
.af-reading{max-width:740px;margin:auto;padding-block:0 22px;line-height:1.9;font-size:1.08rem}
.af-reading time,.af-reading figcaption{font-size:.875rem;color:#59605e}
.af-reading figure{margin:.65rem 0}
.af-reading img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:9px}
.af-reading .af-insight{padding:0}
.af-reading a.af-primary{color:#155866;text-decoration:underline}
</style>`:''}${filters}<ul class="af-news-list" ${archive?'':'data-news-list aria-live="off"'}>${cards}</ul>${more}
   
  </div></section>`;
 };

 let body='';
 if(page==='news') body=storySection(true);
 if(page==='home'){
  const isFa=lang==='fa';
  const tradeHref=link('quote')+'?service=trade#trade-inquiry';
  const supplierPath=link('network')+'#supplier';
  const sectors=[
    ['afra-cat.webp',localized('قطعات ماشین‌آلات سنگین','Heavy equipment and spare parts'),localized('کاترپیلار، کوماتسو و بنز مایلر','Caterpillar, Komatsu and Meiller'),catLink('heavy-equipment'),localized('دامپتراک معدنی کاترپیلار و قطعات یدکی','Caterpillar mining haul truck and spare parts')],
    ['afra-epiroc.webp',localized('حفاری و قطعات D65','Drilling and D65 parts'),localized('SmartROC D65','SmartROC D65'),referenceHref,localized('دستگاه حفاری اپیراک و قطعات حفاری در معدن','Epiroc drilling equipment and drill parts at a mine')],
    ['mahle-2294100-piston.svg',localized('قطعات موتوری ماهله','MAHLE Engine Components'),localized('پیستون و قطعات موتور','Pistons and engine parts'),catLink('mahle'),localized('پیستون ماهله برای موتور MAN','MAHLE piston for MAN engine')],
    ['logistics.webp',localized('خدمات بازرگانی','Trade services'),localized('خرید، حمل و ترخیص','Purchasing, freight and customs'),link('trade'),localized('جرثقیل‌های بندری و بار صنعتی','Port cranes and industrial cargo')]
  ];
  const featured=sectors.map(([photo,title,detail,href,alt])=>
   `<a class="af-sector af-bod-sector" href="${esc(href)}">${photo?img('assets/photos/'+photo,alt):`<div class="af-tipper-art" aria-hidden="true"><svg viewBox="0 0 240 100" fill="none"><path d="M29 70h178M63 68V40h29l12 28m-74-2V53h16l10 13m61-7 14-26h53l13 37m-97-15 33-38h54l-14 16" stroke="#f0c63e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M128 46h59m-66 16h72" stroke="#a3bcc4" stroke-width="2"/><circle cx="60" cy="73" r="11" fill="#183d4b" stroke="#dbe9e9" stroke-width="3"/><circle cx="177" cy="73" r="11" fill="#183d4b" stroke="#dbe9e9" stroke-width="3"/></svg></div>`}<div class="af-sector-copy"><h3>${esc(title)}</h3><span class="af-sector-arrow">${arrow}</span><p>${esc(detail)}</p></div></a>`
  ).join('');
  const marketsShown=[['🇮🇷',localized('ایران','Iran'),localized('نیازسنجی و پیگیری پروژه','Project requirements and follow-up'),link('markets')+'#ir'],['🇹🇷',localized('ترکیه','Türkiye'),localized('بررسی تأمین و حمل','Sourcing and transport enquiries'),link('markets')+'#tr'],['🇨🇳',localized('چین','China'),localized('بررسی سازنده و تأمین‌کننده','Manufacturer and supplier enquiries'),link('markets')+'#cn'],['◉',localized('کشورهای خلیج فارس','Gulf markets'),localized('بررسی همکاری منطقه‌ای','Explore regional cooperation'),tradeHref]];
  const marketLinks=marketsShown.map(([flag,name,role,href])=>`<li><a href="${esc(href)}"><span class="af-market-flag" aria-hidden="true">${flag}</span><span>${name}</span></a></li>`).join('');
  const galleryTitle=isFa?"گالری صنعت و معدن":"Industry gallery";
  const galleryPhotos=[
   ["drilling-rig","تجهیزات حفاری","Drilling equipment","دستگاه حفاری اپیراک اسمارت‌راک تی۴۰ و یک بیل مکانیکی","Epiroc SmartROC T40 drilling rig and an excavator"],
   ["wheel-loader","ماشین‌آلات سنگین","Heavy machinery","لودر چرخ‌دار در محوطهٔ خاک‌برداری","Wheel loader at an earthmoving site"],
   ["components","اجزای انتقال قدرت","Power transmission components","نمای نزدیک چرخ‌دنده‌های فلزی درگیر","Close-up of interlocking metal gears"],
   ["diesel-engine","موتورهای صنعتی","Industrial engines","نمای نزدیک موتور دیزل صنعتی","Close-up of an industrial diesel engine"],
   ["industrial-piping","لوله‌کشی و شیرآلات","Industrial piping and valves","شبکهٔ لوله و شیرآلات یک واحد صنعتی","Pipes and valves inside an industrial plant"],
   ["pipes","لوله‌های فولادی","Steel piping","مقطع انتهایی لوله‌های فولادی روی هم","Ends of stacked steel pipes"],
   ["catalogue-corebits","مته‌های نمونه‌برداری","Core drill bits","مته‌های نمونه‌برداری","Core drill bits"],
   ["catalogue-crankshaft","میل‌لنگ موتور","Engine crankshaft","نمای نزدیک میل‌لنگ موتور","Close-up of an engine crankshaft"],
   ["logistics","حمل محموله‌های صنعتی","Industrial cargo and logistics","جرثقیل بندری و محمولهٔ لوله‌های فولادی","Port cranes and stacked steel pipes"]
  ];
  const photos=galleryPhotos.map(([file,fa,en,altFa,altEn],i)=>{
   const path='assets/photos/'+file+'.webp';
   const credit=credits.find(c=>c.file===path);
   return `<figure data-gallery-slide${i?' hidden':''}><div class="af-gallery-frame${file.startsWith('d65-reference')?' af-sensor-frame':''}"><img src="${asset(path)}" width="${credit?.width??1200}" height="${credit?.height??800}" alt="${esc(isFa?altFa:altEn)}" loading="lazy" decoding="async"></div><figcaption>${esc(isFa?fa:en)}${file.startsWith('d65-reference')?referenceLink('af-slide-ref'):''}</figcaption></figure>`;
  }).join('');
  const gallery=`<section class="af-gallery" data-gallery aria-label="${galleryTitle}"><div class="af-gallery-toolbar"><span class="af-gallery-title">${galleryTitle}</span><div class="af-gallery-actions" data-gallery-controls hidden><button class="af-gallery-pause" type="button" data-gallery-action="pause" aria-label="${localized('نمایش خودکار تصاویر','Automatic photo rotation')}" hidden>${playbackIcons}</button><button type="button" data-gallery-action="prev" aria-label="${isFa?'تصویر قبلی':'Previous photo'}">${arrow}</button><span data-gallery-count dir="ltr" aria-hidden="true">01 / ${String(galleryPhotos.length).padStart(2,'0')}</span><button type="button" data-gallery-action="next" aria-label="${isFa?'تصویر بعدی':'Next photo'}">${arrow}</button></div></div><div class="af-gallery-slides" data-gallery-slides aria-live="off">${photos}</div></section>`;
  const brandRow=[['epiroc','Epiroc'],['cat','Caterpillar'],['komatsu','Komatsu']].map(([key,title])=>`<li><a href="${link(key)}"><img src="${root}assets/brand/${key}.svg" alt="${title}" width="102" height="32" loading="lazy"></a></li>`).join('')+`<li><a href="${catLink('mahle')}" aria-label="${localized('قطعات موتوری ماهله','MAHLE Engine Components')}"><img src="${root}assets/brand/mahle.png" alt="MAHLE" width="90" height="20" loading="lazy"></a></li>`;
  body=`<section class="af-showroom" aria-labelledby="af-title">
    <div class="af-showroom-inner">
     <div class="af-welcome">
      <h1 id="af-title">${localized('تأمین قطعات ماشین‌آلات <span>معدنی و حفاری</span>','Parts for mining <span>and drilling equipment</span>')}</h1>
      <p>${localized('از انتخاب قطعه و خرید خارجی تا حمل و ترخیص','From part selection and purchasing to freight and customs clearance.')}</p>
      <div class="af-welcome-links"><a class="af-browse" href="${link('products')}">${localized('مشاهدهٔ محصولات','View products')}${arrow}</a><a href="${link('contact')}">${localized('تماس با افرا','Contact Afra')}</a></div>
     </div>
     <div class="af-display"><a class="af-poster" href="${link('cat')}">${img('assets/photos/afra-cat.webp',localized('دامپتراک کاترپیلار','Caterpillar haul truck'),'af-poster-img',true)}</a></div>
    </div>
  </section>
  <section class="container af-lookup-brands" aria-label="${localized('برندها','Brands we source')}"><ul>${brandRow}</ul></section>
  <section id="home-categories" class="af-catalog af-bod-catalog" aria-labelledby="home-categories-title"><div class="container"><div class="af-section-head"><h2 id="home-categories-title">${localized('حوزه‌های تأمین افرا','Afra sourcing categories')}</h2><a class="text-link" href="${link('products')}">${localized('همهٔ گروه‌های کالا','All supply categories')}${arrow}</a></div><div class="af-sector-grid">${featured}</div>${isFa?'':`<a class="af-supplier-link text-link" href="${esc(supplierPath)}">Supplier cooperation</a>`}</div></section>
  <section class="af-coverage af-bod-markets" aria-labelledby="home-markets-title"><div class="container af-coverage-inner"><div><h2 id="home-markets-title">${l.markets}</h2><ul>${marketLinks}</ul></div><a class="text-link" href="${link('process')}">${localized('نحوهٔ همکاری','How we work')}${arrow}</a></div></section>
  <section class="container af-bod-about" aria-labelledby="af-bod-about-title"><div><h2 id="af-bod-about-title">${localized('دربارهٔ افرا','About Afra')}</h2><p>${localized('برای معادن و پیمانکاران قطعه را از بازار داخل و خارج تأمین می‌کنیم. پیش از خرید، مشخصات، قیمت و زمان تحویل را با هم بررسی می‌کنیم.','We source parts for mines and contractors in Iran and abroad. We compare specifications, prices and lead times with you before you order.')}</p><a class="text-link" href="${link('about')}">${localized('معرفی شرکت','Company profile')}${arrow}</a></div><details class="af-about-details"><summary>${galleryTitle}</summary>${gallery}</details></section>
  <section class="af-bod-contact" aria-labelledby="af-bod-contact-title"><div class="container"><h2 id="af-bod-contact-title">${contactTitle}</h2><p>${esc(t(d.company.address))}</p><div class="button-row">${btn('quote',l.quote)}<a class="button button-outline" href="${esc(officeTel)}">${localized('تماس با دفتر','Call the office')}</a><a class="button button-outline" href="https://wa.me/${esc(d.company.whatsapp)}" target="_blank" rel="noopener noreferrer">${localized('واتس‌اپ کاری','WhatsApp')}</a><a class="button button-outline" href="${esc(officeMail)}">${localized('ایمیل','Email')}</a></div></div></section>`;

 }
 if(page==='products') body=`${sectionHero(localized('قطعات ماشین‌آلات معدنی و صنعتی','Mining and industrial machinery parts'),localized('قطعات معدن، راه‌سازی و صنایع؛ از حفاری تا موتور و هیدرولیک','Parts for mining, construction and industry, from drilling to engines and hydraulics.'),'assets/photos/wheel-loader.webp')}<section class="section"><div class="container"><h2 id="catalog-categories-heading" class="catalog-categories-heading">${localized('حوزه‌های تأمین','Supply categories')}</h2><div class="product-grid" id="product-grid">${d.categories.map(categoryCard).join('')}</div><h2 class="catalog-categories-heading">${localized('نمونه قطعات','Featured parts')}</h2><a class="af-reference-result" href="${link('quote')}?category=heavy-equipment&amp;item=meiller"><div>${img('assets/photos/mercedes-2624-dump-truck.webp',localized('کامیون کمپرسی مرسدس‌بنز ۲۶۲۴','Mercedes-Benz 2624 dump truck'))}</div><span><strong>${localized('قطعات یدکی بنز مایلر','Mercedes-Benz Meiller parts')}</strong><span>${localized('مدل خودرو و شمارهٔ فنی','Vehicle model and part number')}</span></span>${arrow}</a><a class="af-reference-result" href="${referenceHref}"><div class="af-sensor-frame">${img('assets/photos/'+d65Reference.photos[0].file+'.webp',t(d65Reference.photos[0].alt))}</div><span><small>${localized('قطعات حفاری','Drilling parts')}</small><strong>${esc(t(d65Reference.title))}</strong><span>${localized('مشاهدهٔ مشخصات حسگر','View sensor specifications')}</span></span>${arrow}</a><section class="af-detail-reference" aria-labelledby="af-part-lookup"><h2 id="af-part-lookup">${localized('قطعات پرکاربرد','Frequently sourced parts')}</h2><ul class="sourcing-list"><li>${icon('check')}<span><a class="text-link" href="${catLink('heavy-equipment')}">${localized('قطعات کاترپیلار و کوماتسو','Caterpillar and Komatsu parts')}</a> · ${localized('مدل دستگاه، شمارهٔ فنی و تعداد را بفرستید.','Include the machine model, part number and quantity.')}</span></li><li>${icon('check')}<span><a class="text-link" href="${referenceHref}">${localized('قطعات حفاری Epiroc SmartROC D65','Epiroc SmartROC D65 drill-rig parts')}</a> · ${localized('برای تطبیق سنسور، شمارهٔ فنی و سریال دستگاه کمک می‌کند.','The part number and rig serial number help check sensor compatibility.')}</span></li><li>${icon('check')}<span><a class="text-link" href="${link('quote')}?category=mining">${localized('فیلتر ماشین‌آلات معدنی','Mining machinery filters')}</a> · ${localized('شمارهٔ روی فیلتر یا عکس برچسب را بفرستید.','Share the number printed on the filter or a photo of its label.')}</span></li></ul></section></div></section>${cta()}`;
 if(page==='detail'){
  const c=d.categories.find(x=>x.id===categoryId);
  body=c?`${sectionHero(t(c.title),t(c.description),c.image)}<section class="section"><div class="container detail-grid"><div>${heading(l.focusLabel,l.scope)}<ul class="sourcing-list">${(c.items?.[lang]||[]).map(x=>`<li>${icon('check')}<span>${esc(catalogueText(x).replace(/^استعلام | enquiries$/g,''))}</span></li>`).join('')}</ul><a class="text-link" href="${link('products')}">${l.backProducts}${arrow}</a></div><aside class="spec-panel">${icon('layers')}<h2>${l.needed}</h2><p>${esc(t(c.requirements))}</p><a class="button button-gold" href="${link('contact')}">${localized('تماس با افرا','Contact Afra')}${icon('phone')}</a></aside></div>${c.id==='mining'?`<div class="container af-detail-reference"><p>${esc(t(d65Reference.title))}</p>${referenceLink()}</div>`:''}${['mahle','rail'].includes(c.id)?`<div class="container af-detail-reference"><h2>${localized('محصول مرتبط','Related product')}</h2><a class="text-link" href="${mahleHref}">${localized('پیستون ماهله MAN 229 41 00 — قطر ۱۲۸ میلی‌متر','MAHLE MAN piston 229 41 00 — 128 mm')}${arrow}</a></div>`:''}</section>`:`${sectionHero(l.detail,l.notFound)}<section class="section"><div class="container">${btn('products',l.backProducts)}</div></section>`;
 }
 if(page==='mahlePiston') body=`<section class="page-hero"><div class="container page-hero-grid"><div><nav><a href="${link('products')}">${l.products}</a> / <a href="${catLink('mahle')}">${localized('قطعات موتوری ماهله','MAHLE Engine Components')}</a></nav><h1>${localized('پیستون ماهله موتور MAN','MAHLE piston for MAN engine')}</h1><p dir="ltr" lang="en">MAHLE 229 41 00 · Ø 128 mm</p><p>${localized('این پیستون سفارشی تأمین می‌شود. مدل موتور و شماره فنی را بفرستید.','Sourced to order. Send the engine model and part number so we can check fitment.')}</p><a class="button button-gold" href="${link('contact')}">${localized('تماس درباره این قطعه','Contact us about this part')}${icon('phone')}</a></div><img class="page-hero-photo" src="${root}assets/photos/mahle-2294100-piston.svg" alt="${localized('تصویر واقعی پیستون ماهله','Actual MAHLE piston photograph')}" width="864" height="1536" style="object-fit:contain;max-height:420px"></div></section><section class="section"><div class="container detail-grid"><div><h2>${localized('مشخصات قطعه','Part specifications')}</h2><ul class="sourcing-list"><li>MAHLE</li><li>MAN</li><li dir="ltr">229 41 00</li><li>Ø 128 mm</li></ul><p>${localized('پیش از سفارش، موجودی، اصالت و تطابق پیستون با موتور را بررسی می‌کنیم.','We check availability, authenticity and engine fitment before you order.')}</p><a class="text-link" href="${catLink('rail')}">${localized('صنایع ریلی و راه‌آهن','Railway & Rolling Stock')}${arrow}</a></div><figure><img src="${root}assets/photos/mahle-2294100-package.svg" alt="${localized('بسته‌بندی ماهله','MAHLE packaging')}" width="864" height="1536" style="width:100%;max-height:380px;object-fit:contain" loading="lazy"></figure></div></section>`;
 if(page==='d65') body=`<section class="af-part-hero">
  <div class="container"><nav class="af-part-crumb" aria-label="${localized('مسیر صفحه','Breadcrumb')}"><a href="${link('products')}">${l.products}</a><span aria-hidden="true">/</span><a href="${catLink('mining')}">${localized('معدن و حفاری','Mining & drilling')}</a></nav>
  <div class="af-part-grid">
   <div class="af-part-copy"><p class="af-part-model" lang="en" dir="ltr">${d65Reference.model}</p>
   <h1>${esc(t(d65Reference.name))}</h1><p>${esc(t(d65Reference.summary))}</p>
   <a class="button button-gold" href="${link('contact')}">${localized('تماس درباره این قطعه','Contact us about this part')}${icon('phone')}</a></div>
   <div class="af-part-photos">${d65Reference.photos.map(photo=>`<figure><div class="af-part-photo af-sensor-frame">${img('assets/photos/'+photo.file+'.webp',t(photo.alt))}</div><figcaption>${esc(t(photo.alt))}</figcaption></figure>`).join('')}</div>
  </div></div></section>
  <section class="container af-part-spec"><h2>${localized('برای تطبیق قطعه چه بفرستید؟','What to send for a fitment review')}</h2>
  <ul><li>${localized('شمارهٔ فنی یا نوشته‌های قابل‌خواندن روی قطعه','The part number or legible markings on the sensor')}</li>
  <li>${localized('مدل دستگاه و شمارهٔ سریال روی پلاک','Machine model and serial number from the data plate')}</li>
  <li>${localized('عکس اتصال، تعداد و مقصد تحویل','A connector photo, quantity and delivery destination')}</li></ul>
  <p>${localized('با این اطلاعات، موجودی و تطابق حسگر با دستگاه را بررسی می‌کنیم.','With these details, we can check availability and sensor compatibility.')}</p>
  </section>`;
 if(page==='capabilities') body=`${sectionHero(l.capabilities,lang==='fa'?'از پیدا کردن فروشنده و مقایسه قیمت تا خرید و حمل کالا':'From finding suppliers and comparing prices to purchasing and freight.','assets/photos/logistics.webp')}<section class="section"><div class="container service-list">${d.services.map((s,i)=>`<article class="service-item"><span class="service-no">0${i+1}</span><div class="service-icon">${icon(s.icon)}</div><div><h2>${esc(t(s.title))}</h2><p>${esc(t(s.description))}</p></div><a href="${link('quote')}?service=trade#trade-inquiry" class="round-link" aria-label="${esc(localized('درخواست خدمات بازرگانی','Request trade services')+' — '+t(s.title))}">${arrow}</a></article>`).join('')}</div></section><section class="cta-section"><div class="container cta-inner"><div><h2>${localized('خدمات بازرگانی از استعلام تا تحویل','Trade services from enquiry to delivery')}</h2><p>${localized('چه فقط به خرید نیاز داشته باشید و چه به خرید، حمل و ترخیص، با شما هماهنگ می‌کنیم.','Whether you need purchasing support or the full service including freight and customs, we work with you.')}</p></div>${btn('trade',localized('مراحل خدمات بازرگانی','Explore trade services'))}</div></section>`;
 if(page==='trade') body=`<section class="af-quote-head" aria-labelledby="trade-services-title"><div class="container"><h1 id="trade-services-title">${l.trade}</h1><p>${localized('خرید، حمل و ترخیص کالای شما؛ برای تمام مسیر یا فقط بخش موردنیازتان.','Purchasing, freight and customs clearance: the full service or the stage you need.')}</p><a class="button button-gold" id="trade-start" href="${link('quote')}?service=trade#trade-inquiry">${localized('درخواست خدمات بازرگانی','Request trade services')}${arrow}</a></div></section><section class="section"><div class="container narrow"><ol class="timeline" aria-label="${localized('مراحل همکاری','How we work')}">${[
 [localized('مشاوره و مقایسه قیمت','Review and compare prices'),localized('مشخصات را بررسی و پیشنهاد فروشندگان را مقایسه می‌کنیم.','We check specifications and compare supplier quotes.')],
 [localized('تأمین و خرید','Source and purchase'),localized('پس از تأیید شما، خرید و مدارک را هماهنگ می‌کنیم.','We arrange purchasing and documentation after your approval.')],
 [localized('حمل و تحویل','Transport and deliver'),localized('طبق توافق، حمل، ترخیص و تحویل را پیگیری می‌کنیم.','We coordinate freight, customs clearance and delivery as agreed.')]
 ].map(([title,desc],i)=>`<li><span class="timeline-no" aria-hidden="true">0${i+1}</span><div><h2>${title}</h2><p>${desc}</p></div></li>`).join('')}</ol></div></section>`;
 if(page==='process') body=`${sectionHero(l.process,lang==='fa'?'از ارسال مشخصات کالا تا دریافت پیشنهاد و هماهنگی تحویل':'From part specifications to a quote and delivery arrangements.','assets/photos/components.webp')}<section class="section"><div class="container process-layout"><ol class="timeline">${d.process.map((s,i)=>`<li><span class="timeline-no">0${i+1}</span><div><h2>${esc(t(s.title))}</h2><p>${esc(t(s.description))}</p></div></li>`).join('')}</ol><aside class="process-aside">${img('assets/photos/diesel-engine.webp',lang==='fa'?'اجزای ماشین‌آلات صنعتی':'Industrial machinery components')}<div><h2>${l.specTitle}</h2><p>${l.specBody}</p>${btn('quote',l.quote)}</div></aside></div></section>${cta()}`;
 if(page==='markets') body=`${sectionHero(l.markets,lang==='fa'?'بازارهای تأمین در ایران، چین، ترکیه و عراق':'Our sourcing markets: Iran, China, Türkiye and Iraq.','assets/photos/logistics.webp')}<section class="section"><div class="container">${markets(true)}<div class="market-principle">${icon('globe')}<div><h2>${lang==='fa'?'انتخاب مسیر تأمین':'Choosing a sourcing route'}</h2><p>${lang==='fa'?'مبدأ، مقصد و زمان تحویل موردنظرتان را بگویید تا مسیرهای حمل را بررسی کنیم.':'Tell us the origin, destination and required delivery date. We review the available routes, documentation and trade terms.'}</p></div></div></div></section>${cta()}`;
 const team=management(lang),teamHeading=localized('مدیران','Management and business development');
 const portrait=(id,p)=>p.photo?`<div class="atm-frame${id==='gb'?' atm-ceo-portrait':''}"><img class="atm-photo" src="${root+(id==='gb'?'assets/photos/ghadar-boudaghi-display.webp':p.photo)}"${id==='gb'?` srcset="${root}assets/photos/ghadar-boudaghi-480.webp 480w, ${root}assets/photos/ghadar-boudaghi-display.webp 896w" sizes="(max-width: 700px) 90vw, 480px"`:''} alt="${esc(p.photoAlt||p.name+' · '+t(d.company.name))}" width="${id==='gb'?1122:1229}" height="${id==='gb'?1402:1536}" ${page==='about'?'loading="lazy"':'fetchpriority="high"'}></div>`:`<div class="atm-seal" aria-hidden="true"><span>GB</span></div>`;
 const reach=id=>id==='hb'?`<a href="https://wa.me/${esc(d.company.whatsapp)}" target="_blank" rel="noopener">${localized('گفت‌وگو در واتس‌اپ','WhatsApp')}</a>`:`<a href="tel:${d.company.mobile.replace(/\s/g,'')}">${localized('تماس با مدیرعامل','Call the CEO')}</a>`;
 const teamCards=()=>`<section class="section section-soft" id="management"><div class="container">${heading(l.introLabel,teamHeading)}<div class="atm-cards">${Object.entries(team).map(([id,p])=>`<article class="atm-card">${portrait(id,p)}<div class="atm-copy"><h3><a href="${link(id)}">${p.name}</a></h3><p class="atm-role">${p.role}</p><p>${p.intro}</p>${p.cardSummary?`<p>${esc(p.cardSummary)}</p>`:''}<div class="atm-links"><a href="${link(id)}" aria-label="${localized('معرفی','View profile of')} ${p.name}">${localized('معرفی کامل','View profile')} ${fa?'←':'→'}</a>${reach(id)}</div></div></article>`).join('')}</div></div></section>`;
 if(team[page]){
  const p=team[page];
  body=`<section class="atm-profile"><div class="container"><a class="atm-back" href="${link('about')}#management">${fa?'→':'←'} ${l.about}</a><article>${portrait(page,p)}<div><p class="atm-brand">${t(d.company.name)}</p><h1>${p.name}</h1><p class="atm-role">${esc(p.headline||p.role)}</p><p>${esc(p.profileIntro||p.intro)}</p><p>${p.detail}</p><h2>${localized('حوزه‌های فعالیت','Areas of work')}</h2><ul>${p.topics.map(x=>`<li>${x}</li>`).join('')}</ul>${p.experience?`<h2>${localized('سوابق حرفه‌ای','Professional background')}</h2><ul>${p.experience.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}<div class="atm-links">${reach(page)}${p.sameAs?`<a href="${p.sameAs[0]}">${localized('وب‌سایت شخصی','Personal website')}</a><a href="${esc(p.sameAs[1])}" lang="en">Google Scholar</a><a href="${p.sameAs[2]}" lang="en">LinkedIn</a>`:''}</div></div></article></div></section>${cta()}`;
 }
 const clients=[{"fa":"شرکت گهر ترابر سیرجان","en":"Gohar Tarabar Sirjan Co.","logo":"assets/brand/clients/gohar.png","dark":true},{"fa":"شرکت مهندسی معدنی نوآوران مس","en":"Noavaran Mes Mining Engineering Co.","logo":"assets/brand/clients/noavaran-display.webp"},{"fa":"شرکت راهسازی و معدنی مبین","en":"Mobin Mining & Road Construction Co.","logo":"assets/brand/clients/mobin-display.webp"},{"fa":"شرکت نوین صنعت رجا","en":"Novin Sanat Raja Co.","logo":"assets/brand/clients/novin-raja.png"},{"fa":"شرکت قطارهای فدک","en":"Fadak Trains Co.","logo":"assets/brand/clients/fadak.svg"}];
 function escapeText(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
 function domesticClients(lang,root){const fa=lang==="fa";return `<section class="af-client-section" id="domestic-clients" aria-labelledby="domestic-clients-title"><div class="container"><h2 id="domestic-clients-title">${fa?"مشتریان داخلی افرا":"Selected clients in Iran"}</h2><ul class="af-client-grid" role="list">${clients.map(c=>`<li class="af-client-card"><div class="af-client-mark${c.dark?' af-client-mark-dark':''}"><img src="${escapeText(root+c.logo)}" alt="" role="presentation" width="200" height="90" loading="eager" decoding="async" onerror="this.parentElement.hidden=true"></div><h3>${escapeText(c[lang])}</h3></li>`).join("")}</ul></div></section>`}
 if(page==='network'){
  const paths=[
   ['globe',localized('تأمین بین‌المللی','International sourcing'),localized('برای انتخاب تأمین‌کننده، مشخصات، مبدأ و زمان تحویل را مقایسه می‌کنیم.','We compare specifications, origin and lead times when reviewing suppliers.'),'markets',localized('بازارهای تأمین','Sourcing markets')],
   ['layers',localized('مشتریان داخلی','Customers in Iran'),localized('تأمین قطعات معدن، حفاری و راه‌آهن برای مشتریان ایرانی.','Sourcing mining, drilling and railway parts for Iranian customers.'),'quote',localized('ثبت استعلام','Request a quote')],
   ['check',localized('همکاری با تأمین‌کنندگان داخلی','Suppliers in Iran'),localized('اگر تولیدکننده یا فروشنده هستید، محصولات و ظرفیت تأمین خود را معرفی کنید.','If you manufacture or sell industrial products, tell us about your range and supply capacity.'),'contact',localized('معرفی محصول','Contact our team')]
  ];
  const cases=[
   ['components',localized('قطعات ماشین‌آلات معدنی','Mining machinery parts'),localized('ارسال کالا','Dispatched'),localized('پیگیری اسناد حمل و اقلام سفارش بیل مکانیکی.','Follow-up on excavator parts and shipping documents.')],
   ['rail',localized('چرخ لوکوموتیو','Locomotive wheels'),localized('استعلام فنی','Technical enquiry'),localized('دریافت نقشه فنی، گواهی کیفیت و شرایط تحویل.','Technical drawing, quality certificate and delivery terms obtained.')],
   ['catalogue-corebits',localized('تجهیزات حفاری','Drilling equipment'),localized('دریافت پیش‌فاکتور','Pro forma received'),localized('دریافت پیش‌فاکتور و زمان آماده‌سازی قطعات حفاری.','Pro forma invoice and lead times for drilling parts received.')]
  ];
  body=`<section class="bn-top"><div class="container"><div>${label(t(d.company.name))}<h1>${l.network}</h1><p>${localized('شبکه تأمین قطعات معدنی، حفاری و ریلی در ایران و جهان.','Domestic and international sourcing for mining, drilling and rail.')}</p><a class="button button-gold" href="#track">${localized('نمونه‌های تأمین','View sourcing examples')} ↓</a></div>${img('assets/photos/logistics.webp','','',true)}</div></section>
  <div class="container bn-grid">${paths.map(([symbol,title,copy,key,action])=>`<section>${icon(symbol)}<h2>${title}</h2><p>${copy}</p><a class="text-link" href="${link(key)}">${action}${arrow}</a></section>`).join('')}</div>
  ${fa?'':`<section class="container" id="supplier" style="scroll-margin-top:135px;padding-block:28px;border-top:3px solid #e6bb32"><h2 style="font-size:clamp(23px,3vw,34px)">Supply mining and drilling equipment to Iran</h2><p>We help manufacturers and suppliers explore opportunities in Iran’s mining and drilling sector and coordinate enquiries, documentation and logistics for eligible shipments.</p><p>Introduce your product range or discuss a specific enquiry. We review legal, banking and shipping feasibility before any commitment.</p><a class="button button-gold" href="mailto:${esc(d.company.email)}?subject=Supplier%20cooperation%20with%20Afra&amp;body=${encodeURIComponent('Company: '+String.fromCharCode(10)+'Product range: '+String.fromCharCode(10)+'Target market: '+String.fromCharCode(10)+'Business contact: ')}">Introduce your company</a></section>`}
  ${domesticClients(lang,root)}
  <section id="track" class="bn-track"><div class="container"><h2>${localized('نمونه‌های تأمین','Sourcing track record')}</h2><div class="bn-grid">${cases.map(([photo,title,status,copy])=>`<article>${img('assets/photos/'+photo+'.webp','')}<div><strong>${status}</strong><h3>${title}</h3><p>${copy}</p></div></article>`).join('')}</div></div></section>${cta()}`;
 }
 if(page==='about') body=`<section class="section" id="company" aria-labelledby="company-title"><div class="container"><div class="section-heading"><p class="eyebrow">${localized('شرکت بازرگانی بین‌المللی','INTERNATIONAL TRADING COMPANY')}</p><h1 id="company-title">${localized('درباره افرا تجارت ماد','About Afra Tejarat Mad')}</h1><p>${localized('افرا تجارت ماد به معادن، پیمانکاران و صنایع کمک می‌کند تجهیزات، قطعات یدکی و مواد صنعتی موردنیازشان را در بازارهای بین‌المللی پیدا کنند.','We help mines, contractors and industrial businesses source equipment, spare parts and materials from international suppliers.')}</p><p>${localized('از مقایسه قیمت و مشخصات تا خرید، حمل و ترخیص، شرایط هر سفارش را با شما بررسی می‌کنیم.','We compare supplier offers and coordinate purchasing, freight and customs. Together, we check what is feasible for your order.')}</p></div><div class="button-row company-actions"><a class="button button-gold" href="${link('quote')}?service=trade#trade-inquiry">${localized('درخواست خدمات بازرگانی','Request trade services')}${arrow}</a></div><nav class="atm-links" aria-label="${localized('اطلاعات بیشتر شرکت','Explore Afra’s services')}"><a href="${link('products')}">${localized('حوزه‌های تأمین','Sourcing categories')}</a><a href="${link('trade')}">${localized('جزئیات خدمات','Trade service details')}</a></nav></div></section>`+teamCards();
 if(page==='contact') body=`<section class="af-contact-head"><div class="container">
  <h1>${contactTitle}</h1>
  <nav class="af-contact-shortcuts" aria-label="${localized('راه‌های تماس','Contact options')}"><a class="button button-gold" href="${esc(officeTel)}">${icon('phone')}${localized('تماس با دفتر تهران','Call Tehran office')}</a><a class="button button-navy" href="${esc(officeMail)}">${icon('mail')}${localized('ایمیل به افرا','Email Afra')}</a></nav>
  </div></section>
  <section class="container af-contact-layout">
   <div class="af-contact-form-panel">
    <h2>${localized('فرم تماس','Contact form')}</h2>
    <p class="af-contact-fallback">${localized('پیامتان را به','Send your message to')} <a href="${esc(officeMail)}">${localized('ایمیل افرا بفرستید','Afra by email')}</a>.</p>
    <form id="af-contact-form" hidden>
     <div class="af-contact-fields">
      <div class="field"><label for="contact-name">${l.name}</label><input id="contact-name" name="name" autocomplete="name" maxlength="120" required></div>
      <div class="field"><label for="contact-phone">${localized('شماره تماس (اختیاری)','Phone (optional)')}</label><input id="contact-phone" name="phone" type="tel" autocomplete="tel" dir="ltr" maxlength="40"></div>
      <div class="field"><label for="contact-email">${l.contactEmail}</label><input id="contact-email" name="email" type="email" autocomplete="email" dir="ltr" maxlength="160" required></div>
      <div class="field"><label for="contact-subject">${localized('موضوع','Subject')}</label><input id="contact-subject" name="subject" maxlength="150" required></div>
      <div class="field field-full"><label for="contact-message">${localized('پیام شما','Your message')}</label><textarea id="contact-message" name="message" rows="5" maxlength="1600" required></textarea></div>
     </div>
     <p class="af-contact-note">${localized('پیام در برنامه ایمیل شما باز می‌شود و ارسال آن با شماست.','Your message opens in your email app for you to send.')} <a href="${link('privacy')}">${l.privacy}</a></p>
     <button class="button button-navy" type="submit">${localized('بازکردن پیش‌نویس در ایمیل','Open draft in email')}${icon('mail')}</button>
    </form>
   </div>
   <aside class="af-contact-office" aria-labelledby="office-title">
    <h2 id="office-title">${localized('دفتر تهران','Tehran office')}</h2>
    <dl><div><dt>${icon('pin')}${l.address}</dt><dd>${esc(t(d.company.address))}</dd><dd><a class="text-link" href="${esc(officeMap)}" target="_blank" rel="noopener noreferrer">${localized('مشاهدهٔ نشانی روی نقشه','View address on map')}${arrow}</a></dd></div>
    <div><dt>${icon('phone')}${localized('تلفن دفتر','Office phone')}</dt>${officePhones.map(number=>`<dd>${contactNumber(number)}</dd>`).join('')}</div>
    ${d.company.mobile?`<div><dt>${icon('phone')}${localized('تلفن همراه','Mobile')}</dt><dd>${contactNumber(d.company.mobile)}</dd></div>`:''}
    <div><dt>${icon('mail')}${l.email}</dt><dd><a href="${esc(officeMail)}" dir="ltr">${esc(d.company.email)}</a></dd></div></dl>
    <div class="af-contact-rfq"><h3>${localized('استعلام تجهیزات یا قطعات','Equipment and parts inquiries')}</h3>${btn('quote',l.quote)}</div>
   </aside>
  </section>`;
 const followUpNote=localized('پیگیری در همان گفت‌وگو یا ایمیل.','Follow up in the same chat or email thread.');
 if(page==='quote') body=`<section class="af-quote-head"><div class="container"><h1 id="af-quote-title">${l.quote}</h1><p>${localized('ارسال با واتساپ یا ایمیل.','Send by WhatsApp or email.')}</p><nav class="af-rfq-switch" aria-label="${localized('نوع درخواست','Inquiry type')}"><a href="${link('quote')}" data-inquiry="parts" aria-current="page">${localized('استعلام قطعه','Parts inquiry')}</a><a href="${link('quote')}?service=trade#trade-inquiry" data-inquiry="trade">${localized('خدمات بازرگانی','Trade services')}</a></nav></div></section><section class="section" id="parts-inquiry"><div class="container quote-layout"><div class="rfq-box"><form id="rfq-form"><div class="form-heading"><h2>${localized('مشخصات درخواست','Request details')}</h2><span class="form-required">* ${l.required}</span></div><div class="form-grid"><div class="field"><label for="rfq-category">${l.category}</label><select id="rfq-category" name="category"><option value="">${l.select}</option>${d.categories.map(c=>`<option value="${esc(c.id)}">${esc(t(c.title))}</option>`).join('')}</select></div><div class="field field-full"><p id="rfq-id-hint" class="caption">${localized('نام یا شمارهٔ فنی؛ یکی کافی است.','Item name or part number: either works.')}</p></div><div class="field"><label for="rfq-item">${l.item}</label><input id="rfq-item" name="item" aria-describedby="rfq-id-hint" maxlength="250"></div><div class="field"><label for="rfq-part">${localized('شمارهٔ فنی','Part number')}</label><input id="rfq-part" name="part" dir="ltr" aria-describedby="rfq-id-hint" maxlength="160"></div><div class="field"><label for="rfq-machine">${localized('مدل دستگاه یا خودرو','Equipment or vehicle model')}</label><input id="rfq-machine" name="machine" maxlength="160"></div><div class="field"><label for="rfq-serial">${localized('شمارهٔ سریال یا توضیح پلاک','Serial number or plate details')}</label><input id="rfq-serial" name="serial" maxlength="160"></div><p id="rfq-d65-tip" class="field-full caption" hidden>${localized('پس از آماده کردن درخواست، عکس پلاک یا قطعه را در واتس‌اپ پیوست کنید.','After preparing your enquiry, attach a photo of the data plate or part in WhatsApp.')}</p><div class="field"><label for="rfq-contact">${localized('شمارهٔ تماس یا ایمیل','Phone or email')}</label><input id="rfq-contact" name="contact" type="text" autocomplete="off" maxlength="80"></div><div class="field"><label for="rfq-qty">${l.qty} <span aria-hidden="true">*</span></label><input id="rfq-qty" name="qty" required maxlength="100"></div><details id="rfq-extra" class="field field-full"><summary>${localized('اطلاعات تکمیلی (اختیاری)','Additional details (optional)')}</summary><div class="form-grid">${[['name',l.name,'name'],['company',l.company,'organization']].map(([key,title,autocomplete])=>`<div class="field"><label for="rfq-${key}">${title}</label><input id="rfq-${key}" name="${key}" autocomplete="${autocomplete}" maxlength="160"></div>`).join('')}<div class="field field-full"><label for="rfq-email">${l.contactEmail}</label><input id="rfq-email" name="email" type="email" dir="ltr" autocomplete="email" maxlength="160"></div><div class="field field-full"><label for="rfq-notes">${l.notes}</label><textarea id="rfq-notes" name="notes" rows="4" maxlength="2200"></textarea></div></div></details></div><p class="form-notice">${l.formNotice}</p><button id="rfq-preview" class="button button-navy" type="submit" disabled>${l.review}${arrow}</button><button id="clear-draft" class="text-button clear-draft" type="button">${l.reset}</button><p id="form-status" class="form-status" role="status"></p><noscript><p class="form-notice">${localized('برای پیش‌نمایش، جاوااسکریپت را فعال کنید یا از اطلاعات تماس همین صفحه استفاده کنید.','Enable JavaScript to preview, or use the contact details on this page.')}</p></noscript></form><section id="rfq-review" class="rfq-review" hidden tabindex="-1" aria-labelledby="review-heading"><h2 id="review-heading">${l.reviewTitle}</h2><p>${l.reviewNote}</p><pre id="rfq-summary"></pre><p id="rfq-d65-photo" class="caption" hidden>${localized('در واتس‌اپ، عکس پلاک دستگاه یا خود قطعه را به همین پیام پیوست کنید.','In WhatsApp, attach a photo of the machine’s data plate or the part to this message.')}</p><div class="button-row"><a id="send-whatsapp" class="button button-green" target="_blank" rel="noopener">${l.wa}${arrow}</a><a id="send-email" class="button button-navy">${l.sendMail}${icon('mail')}</a></div><div class="review-tools"><button id="copy-rfq" class="text-button" type="button">${l.copy}</button><button id="download-rfq" class="text-button" type="button">${l.download}</button><button id="edit-rfq" class="text-button" type="button">${l.edit}</button></div><p class="caption" data-rfq-followup>${followUpNote}</p><p class="caption">${l.attach}</p><p id="copy-status" role="status"></p></section></div><aside class="contact-panel">${label(l.support)}<h2>${esc(t(d.company.name))}</h2><dl><dt>${icon('phone')}${l.phone}</dt><dd><a dir="ltr" href="tel:${d.company.phone.replace(/\s/g,'')}">${esc(d.company.phone)}</a></dd><dt>${icon('mail')}${l.email}</dt><dd><a dir="ltr" href="mailto:${esc(d.company.email)}">${esc(d.company.email)}</a></dd><dt>${icon('pin')}${l.address}</dt><dd>${esc(t(d.company.address))}</dd></dl><div class="contact-help"><h3>${localized('اطلاعات فنی مفید','Useful specifications')}</h3><p>${localized('در صورت نیاز: نقشه، گرید متریال و مقصد تحویل.','If relevant: drawing, material grade and delivery destination.')}</p></div></aside></div></section><section class="section" id="trade-inquiry" hidden><div class="container quote-layout"><div class="rfq-box"><h2>${localized('مشخصات درخواست','Request details')}</h2><form id="trade-form"><div class="form-grid">${[
 ['goods',localized('کالا یا خدمت موردنیاز','Goods or services needed'),true],
 ['origin',localized('مبدأ، اگر مشخص است','Origin, if known'),false],
 ['route',localized('مسیر حمل یا مقصد','Shipping route or destination'),true],
 ['contact',localized('تلفن یا ایمیل','Phone or email'),true]
 ].map(([k,label,required])=>`<div class="field"><label for="trade-${k}">${label}</label><input name="${k}" id="trade-${k}" maxlength="160" ${required?'required':''}></div>`).join('')}<div class="field field-full"><label for="trade-notes">${localized('مقدار یا توضیح تکمیلی (اختیاری)','Quantity or additional details (optional)')}</label><textarea id="trade-notes" name="notes" rows="2" maxlength="1200"></textarea></div></div><button class="button button-navy" type="submit">${localized('پیش‌نمایش درخواست','Preview inquiry')}${arrow}</button></form><section id="trade-review" hidden tabindex="-1" aria-labelledby="trade-review-title"><h3 id="trade-review-title">${localized('پیش‌نمایش درخواست','Inquiry preview')}</h3><p>${localized('هنوز چیزی ارسال نشده است.','Nothing has been sent yet.')}</p><pre class="af-trade-summary" id="trade-summary"></pre><div class="button-row"><a class="button button-green" id="trade-whatsapp" href="https://wa.me/${esc(d.company.whatsapp)}" target="_blank" rel="noopener">${l.wa}</a><a class="button button-navy" id="trade-email" href="${esc(officeMail)}">${l.sendMail}</a><button type="button" class="text-button" id="trade-edit">${localized('ویرایش','Edit')}</button></div><p class="caption" data-rfq-followup>${followUpNote}</p></section></div></div></section>`;
 if(page==='credits') body=`${sectionHero(l.creditTitle,l.creditIntro,'assets/photos/components.webp')}<section class="section"><div class="container credits-grid">${credits.map(c=>`<article class="credit-card" id="${esc(c.file.split('/').pop().replace('.webp',''))}">${img(c.file,lang==='en'?c.title:esc(d.categories.find(x=>x.image===c.file)?.title.fa||'تصویر صنعتی دارای مجوز'))}<div><h2 dir="ltr">${esc(c.title)}</h2><p dir="ltr">${esc(c.author)}</p><div class="credit-links"><a href="${esc(c.source_url)}" target="_blank" rel="noopener">${l.source} ↗</a><a href="${esc(c.license_url)}" target="_blank" rel="noopener">${l.license}: ${esc(c.license)} ↗</a></div><p class="caption">${l.changes}</p></div></article>`).join('')}</div></section>`;
 if(page==='privacy') body=`${sectionHero(l.privacyTitle,'','assets/photos/industrial-piping.webp')}<section class="section"><div class="container narrow"><p class="large-copy">${l.privacyBody}</p>${btn('quote',l.quote)}</div></section>`;
 const footer=`<footer class="site-footer"><div class="container footer-main"><div class="footer-brand"><a class="brand footer-logo" href="${link('home')}" aria-label="${esc(t(d.company.name))} — ${l.home}"><img src="${root}assets/brand/afra-logo-inverse.svg" width="220" height="78" alt="${esc(t(d.company.name))}"></a></div><div class="footer-contact"><h2>${l.contact}</h2><a href="mailto:${esc(d.company.email)}" dir="ltr">${esc(d.company.email)}</a>${officePhones.map(contactNumber).join('')}${d.company.mobile?contactNumber(d.company.mobile):''}<p>${esc(t(d.company.address))}</p></div></div><div class="container footer-bottom"><span>© 2026 ${l.rights}</span><div><a href="${link('privacy')}">${l.privacy}</a><a href="${link('credits')}">${l.credits}</a></div></div></footer>`;
 const quickNav=mobileNav(lang,root,page);
 const maker=makers.find(m=>m.id===page);
 if(maker){
  const title=fa?'قطعات '+maker.fa:maker.name+' spare parts';
  const drill=page==='epiroc'?`<a class="text-link" href="${referenceHref}">${localized('قطعات حفاری D65','D65 parts')}${arrow}</a>`:'';
  body=`<section class="af-maker"><div class="container"><div><a class="text-link" href="${link('products')}">${l.products}</a><h1>${title}</h1><p>${maker.copy[fa?0:1]}</p><a class="button button-gold" href="${link('contact')}">${localized('تماس با افرا','Contact Afra')}${icon('phone')}</a>${drill}</div><img src="${root}assets/photos/afra-${maker.id}.webp" srcset="${root}assets/photos/afra-${maker.id}-480.webp 480w, ${root}assets/photos/afra-${maker.id}-800.webp 800w, ${root}assets/photos/afra-${maker.id}.webp 1100w" sizes="(max-width: 700px) 90vw, (max-width: 1120px) 48vw, 600px" width="1100" height="733" alt="${maker.titles[fa?0:1]}"></div></section>`;
 }
 const category=d.categories.find(c=>c.id===categoryId);
 const categorySeo={
  mining:['تأمین قطعات معدن و حفاری','Mining and drilling parts sourcing'],
  'heavy-equipment':['تأمین قطعات ماشین‌آلات سنگین','Heavy equipment spare parts sourcing'],
  industrial:['تأمین قطعات ماشین‌آلات صنعتی','Industrial machinery parts sourcing'],
  piping:['تأمین لوله و متریال پتروشیمی','Petrochemical piping and materials sourcing'],
  chemicals:['مواد شیمیایی فرآوری معدن','Mining chemicals'],
  refractories:['تأمین مواد نسوز صنعتی','Industrial refractory materials sourcing'],
  rail:['تأمین قطعات ریلی و موتور دیزل','Railway and diesel engine parts sourcing'],
  mahle:['قطعات موتوری ماهله','MAHLE engine components'],
  special:['تأمین اقلام خاص صنعتی','Special industrial requirements sourcing']
 };
 const pageSeo={
  ...(page==='detail'&&category?{detail:[localized(...(categorySeo[category.id]||['تأمین '+category.title.fa,category.title.en+' sourcing'])),t(category.description)+' '+t(category.requirements)]}:{}),
  capabilities:[localized('تأمین تجهیزات و قطعات صنعتی','Industrial equipment and parts sourcing'),localized('جست‌وجوی تأمین‌کننده، بررسی مشخصات و مقایسه پیشنهادها برای قطعات و تجهیزات صنعتی و معدنی؛ هماهنگی خرید و حمل.','Supplier search, specification checks and offer comparison for industrial and mining parts and equipment, with purchasing and freight coordination.')],
  process:[localized('مراحل تأمین و تحویل','Sourcing and delivery process'),localized('از ارسال شماره فنی، مدل و تعداد تا بررسی گزینه‌های تأمین، پیشنهاد تجاری و هماهنگی تحویل؛ هر مرحله با توافق خریدار.','From part number, model and quantity to sourcing checks, commercial offers and delivery coordination; each stage is subject to buyer agreement.')],
 mahlePiston:[localized('پیستون ماهله MAN 229 41 00','MAHLE MAN Piston 229 41 00'),localized('مشخصات پیستون ماهله برای موتور MAN با قطر ۱۲۸ میلی‌متر و شماره فنی 229 41 00.','Specifications for MAHLE MAN piston 229 41 00, 128 mm diameter.')],
  network:[l.network,localized('شبکه تأمین داخلی و بین‌المللی افرا تجارت ماد، نمونه‌های تأمین قطعات معدنی و استعلام تجهیزات حفاری و ریلی و راه ارتباط با واحد بازرگانی.','Explore Afra’s domestic and international supplier network, mining parts shipments, rail and drilling enquiries, and ways to work with our team.')],
  ...(team[page]?{[page]:[team[page].name+' | '+team[page].role,team[page].seoDescription||team[page].intro]}:{}),
  about:[localized('درباره شرکت بازرگانی بین‌المللی','About our international trading company'),localized('افرا تجارت ماد، شرکت بازرگانی بین‌المللی برای تأمین قطعات معدنی، تجهیزات و مواد صنعتی، استعلام خرید، هماهنگی حمل و ترخیص.','Afra Tejarat Mad is an international trading company for industrial and mining parts, equipment, materials, supplier enquiries, freight and customs coordination.')],
  ...(maker?{[page]:[fa?'قطعات '+maker.fa:maker.name+' spare parts',maker.copy[fa?0:1]]}:{}),
  products:[localized('قطعات ماشین‌آلات معدنی، حفاری و فیلتر','Mining and drilling parts and filters'),localized('قطعات کاترپیلار و کوماتسو، قطعات حفاری اپیراک D65 و فیلتر ماشین‌آلات معدنی.','Caterpillar and Komatsu parts, Epiroc D65 drilling parts and mining filters.')],
  d65:[localized('قطعات حفاری اپیراک SmartROC D65','Epiroc SmartROC D65 drill-rig parts'),t(d65Reference.summary)],
  markets:[localized('بازارهای تأمین قطعات معدنی و واردات صنعتی','Sourcing markets for mining parts and industrial imports'),localized('گزینه‌های تأمین قطعات و تجهیزات صنعتی در بازارهایی مانند ترکیه، چین و اروپا. مبدأ و امکان تحویل برای هر درخواست جداگانه بررسی می‌شود.','Explore industrial parts sourcing options in markets including Türkiye, China and Europe. Origin and delivery are assessed for each request.')],
  trade:[localized('خدمات بازرگانی و خرید خارجی','Trade services and international procurement'),localized('مشاوره، استعلام، تأمین و هماهنگی خرید، حمل و ترخیص کالا برای کسب‌وکارها.','Sourcing advice, supplier enquiries, procurement, freight and customs coordination for businesses.')],
  quote:[localized('استعلام قطعات و فیلتر ماشین‌آلات معدنی','Request a quote for mining parts and filters'),localized('استعلام قطعات معدنی و حفاری با نام یا شماره فنی و تعداد، یا درخواست خدمات خرید خارجی و بازرگانی؛ آماده‌سازی برای ارسال از طریق ایمیل یا واتساپ.','Request mining and drilling parts by name, part number and quantity, or enquire about international purchasing and trade services via email or WhatsApp.')]
 };
 const effectiveHeader=page==='home'?header.replace('</header>','</header>'+storySection(true,true)):header;
 if(pageSeo[page])return {html:retireRfq(effectiveHeader+quickNav+`<main id="main">${body}</main>`+footer),title:pageSeo[page][0]+' | '+t(d.company.name),description:pageSeo[page][1]};
 return {html:retireRfq(effectiveHeader+quickNav+`<main id="main">${body}</main>`+footer),title:(page==='home'?t(d.hero.title):page==='d65'?t(d65Reference.title):page==='contact'?contactTitle:page==='detail'?(t(d.categories.find(c=>c.id===categoryId)?.title)||l.detail):l[page])+' | '+(page==='home'?t(d.company.name):lang==='fa'?'تأمین صنعتی و معدنی':'Industrial & Mining Sourcing'),description:page==='home'?t(d.hero.description):page==='d65'?t(d65Reference.summary):page==='contact'?localized('نشانی، تلفن دفتر تهران و فرم تماس افرا تجارت ماد.','Afra Tejarat Mad’s Tehran office address, phone and contact form.'):page==='about'?t(d.about.description):l[page]+' — '+t(d.intro.description)};
}

export const makers=[
 {id:'epiroc',name:'Epiroc',fa:'اپیراک',cat:'mining',titles:['سرمته و قطعات حفاری','Drill bits and rig parts','Delici uçlar ve sondaj parçaları','لقم وقطع غيار الحفارات','钻头与钻机配件'],copy:['سرمته: قطر و نوع اتصال. قطعهٔ دستگاه حفاری: مدل، سریال دستگاه و شمارهٔ فنی قطعه.','Drill bits: diameter and connection type. Rig parts: machine model, serial number and part number.']},
 {id:'cat',name:'Caterpillar',fa:'کاترپیلار',cat:'heavy-equipment',titles:['قطعات موتور دامپتراک','Haul truck engine parts','Kaya kamyonu motor parçaları','قطع محركات شاحنات التعدين','矿用卡车发动机配件'],copy:['پیستون، شاتون و قطعات انتقال قدرت: مدل دامپتراک و شمارهٔ فنی. برای قطعهٔ موتور، عکس پلاک موتور هم کمک می‌کند.','Pistons, connecting rods and drivetrain parts: truck model and part number. For engine parts, an engine plate photo helps.']},
 {id:'komatsu',name:'Komatsu',fa:'کوماتسو',cat:'heavy-equipment',titles:['قطعات هیدرولیک بیل مکانیکی','Excavator hydraulics','Ekskavatör hidrolik parçaları','قطع هيدروليكية للحفارات','挖掘机液压件'],copy:['پمپ و جک هیدرولیک: مدل و سریال بیل، شمارهٔ روی قطعه. زیربندی: محل نصب و تعداد را هم بنویسید.','Hydraulic pumps and cylinders: excavator model, serial number and component ID. For undercarriage parts, add position and quantity.']}
];
function rfq(m,root,lang){return root+(lang==='fa'?'':'en/')+'request-quote/?category='+m.cat+'&amp;brand='+m.id}
export function homepageBrands(root,lang){
 const i=Math.max(0,['fa','en','tr','ar','zh-Hans'].indexOf(lang));
 const labels=[['انتخاب برند','توقف','پخش','استعلام قطعات %'],['Choose brand','Pause','Play','Request % parts'],['Marka seçin','Duraklat','Oynat','% parça talebi'],['اختر العلامة','إيقاف مؤقت','تشغيل','استعلام عن قطع %'],['选择品牌','暂停','播放','询价 % 配件']][i];
 const dir=root+(i?'en/':'');
 return `<div class="af-show" data-showcase role="group" aria-label="${labels[0]}"><div class="af-stage">
 ${makers.map((m,n)=>`<a class="af-view" data-quote="${rfq(m,root,lang)}" data-action="${labels[3].replace('%',i?m.name:m.fa)}" href="${dir+routes[m.id]}" aria-hidden="${!!n}" tabindex="${n?-1:0}"><img width="1100" height="733" class="af-machine" src="${root}assets/photos/afra-${m.id}.webp" srcset="${root}assets/photos/afra-${m.id}-480.webp 480w, ${root}assets/photos/afra-${m.id}-800.webp 800w, ${root}assets/photos/afra-${m.id}.webp 1100w" sizes="(max-width: 700px) 90vw, (max-width: 1120px) 48vw, 600px" fetchpriority="${n?'low':'high'}" alt="" role="presentation" draggable="false"><img class="af-badge" src="${root}assets/brand/${m.id}.svg" alt="${m.name}" draggable="false"><span>${m.titles[i]} <b aria-hidden="true">${i===0||i===3?'←':'→'}</b></span></a>`).join('')}
 <button type="button" class="af-play" data-pause="${labels[1]}" data-play="${labels[2]}" aria-label="${labels[1]}" hidden>Ⅱ</button></div>
 <div class="af-choices">${makers.map((m,n)=>`<a href="${dir+routes[m.id]}" aria-current="${!n}"><img src="${root}assets/brand/${m.id}.svg" alt="${m.name}" width="116" height="35"></a>`).join('')}</div>
 <a class="button button-gold af-brand-quote" href="${rfq(makers[0],root,lang)}">${labels[3].replace('%',i?'Epiroc':'اپیراک')}</a></div>`;
}

export function management(lang){
 const pick=(fa,en)=>lang==='fa'?fa:en;
 return {
 gb:{name:pick('دکتر قادر بوداغی','Dr. Ghadar Boudaghi'),role:pick('مدیرعامل','Chief Executive Officer'),
 photo:'assets/photos/ghadar-boudaghi.png',
 headline:pick("مدیرعامل افرا تجارت ماد | مدیریت بازرگانی، برند و تبلیغات","CEO of Afra Tejarat Mad | Commercial Management, Branding & Advertising"),
 seoDescription:pick("دکتر قادر بوداغی، مدیرعامل افرا تجارت ماد، با ۱۷ سال سابقه مدیریت شرکت تبلیغاتی، مدرس و مشاور برند و تبلیغات و کارآموز کارشناسی رسمی دادگستری در امور بازرگانی است.","Dr. Ghadar Boudaghi, CEO of Afra Tejarat Mad, has 17 years of advertising agency management experience and teaches and consults in branding and advertising."),
 profileIntro:pick("دکتر قادر بوداغی، مدیرعامل افرا تجارت ماد، فعالیت‌های تأمین تجهیزات و قطعات ماشین‌آلات معدنی و حفاری را هدایت می‌کند. پیشینه حرفه‌ای او در مدیریت شرکت تبلیغاتی، تدریس و مشاوره برند و تبلیغات است.","Dr. Ghadar Boudaghi, CEO of Afra Tejarat Mad, leads the sourcing of mining and drilling equipment and spare parts. His professional background spans advertising agency management, teaching and consulting in branding and advertising."),
 cardSummary:pick("۱۷ سال سابقه مدیریت شرکت تبلیغاتی؛ مدرس و مشاور برند و تبلیغات.","17 years in advertising agency management; lecturer and consultant in branding and advertising."),
 expertise:pick(["مدیریت برند","تبلیغات"],["Brand management","Advertising"]),
 photoAlt:pick("دکتر قادر بوداغی، مدیرعامل افرا تجارت ماد","Dr. Ghadar Boudaghi, CEO of Afra Tejarat Mad"),
 experience:pick(["۱۷ سال سابقهٔ مدیریت شرکت تبلیغاتی","مدرس و مشاور در حوزهٔ برند و تبلیغات","کارآموز کارشناسی رسمی دادگستری در امور بازرگانی"],["17 years of experience managing an advertising agency","Lecturer and consultant in branding and advertising","Trainee court-appointed expert in commercial affairs"]),
 intro:pick('دکتر قادر بوداغی فعالیت‌های بازرگانی افرا تجارت ماد را در زمینهٔ تأمین تجهیزات و قطعات ماشین‌آلات معدنی و حفاری هدایت می‌کند.','Dr. Ghadar Boudaghi leads Afra Tejarat Mad’s commercial operations in sourcing equipment and spare parts for mining and drilling machinery.'),
 detail:pick('او با خریداران صنعتی و تأمین‌کنندگان دربارهٔ مشخصات قطعه، شرایط خرید و زمان تحویل مذاکره می‌کند. توسعهٔ شبکهٔ تأمین و هماهنگی مراحل خرید و واردات از دیگر مسئولیت‌های اوست.','He works with industrial buyers and suppliers to agree on part specifications, purchasing terms and delivery schedules. He also develops supplier relationships and coordinates procurement and imports.'),
 topics:pick(['تأمین تجهیزات معدنی و حفاری','مذاکرات تجاری و قراردادها','واردات و ترخیص کالا'],['Mining and drilling equipment','Commercial negotiations and contracts','Imports and customs clearance'])},
 hb:{name:pick('دکتر حسن بودلایی','Dr. Hasan Boudlaie'),role:pick('مشاور مدیرعامل و نمایندهٔ توسعهٔ کسب‌وکار بین‌الملل','CEO Advisor & International Business Development Representative'),
 intro:pick('دکتر حسن بودلایی در افرا تجارت ماد مسئولیت توسعهٔ روابط تجاری بین‌المللی، مکاتبه با تأمین‌کنندگان خارجی و پیگیری استعلام‌های خرید را بر عهده دارد.','Dr. Hasan Boudlaie develops international business relationships for Afra Tejarat Mad, coordinates supplier correspondence and follows up on requests for quotations.'),
 detail:pick('او دانش‌آموختهٔ دکتری مدیریت منابع انسانی و عضو سابق هیئت علمی دانشگاه تهران است. در صنایع نفت، گاز، پتروشیمی، فولاد و معدن و همچنین در بانکداری و خدمات، تجربهٔ مشاورهٔ مدیریت و توسعهٔ سازمانی دارد. در افرا، زیرساخت‌های دیجیتال شرکت را برای ثبت درخواست‌ها، مقایسهٔ پیشنهادها و پیگیری فرصت‌های تجاری توسعه می‌دهد.','He holds a PhD in Human Resource Management and is a former faculty member of the University of Tehran. His management consulting experience spans oil and gas, petrochemicals, steel, mining, banking and services. At Afra, he develops digital tools to track enquiries, compare quotations and follow up on business opportunities.'),
 topics:pick(['توسعهٔ بازارهای بین‌المللی','شناسایی و ارزیابی تأمین‌کنندگان','تحول دیجیتال و هوشمندی کسب‌وکار','مشاورهٔ مدیریت و توسعهٔ سازمانی'],['International market development','Supplier identification and evaluation','Digital transformation and business intelligence','Management consulting and organizational development']),
 photo:'assets/photos/hasan-boudlaie.webp',sameAs:['https://hassnboudlaie.github.io/hasan-boudlaie/','https://scholar.google.com/citations?user=02nxEDYAAAAJ&hl=en','https://www.linkedin.com/in/hasan-boudlaie-51529544']}
 };
}

