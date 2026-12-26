import {publicFooter} from "./public-footer.mjs";
import fs from 'node:fs';
import path from 'node:path';
import {esc} from '../assets/site-render.mjs';

const section='news/guides/';
const labels={
 fa:{name:'رپرتاژهای آگهی',news:'اخبار صنعت',company:'افرا تجارت ماد',intro:'راهنمای تأمین و استعلام قطعات و تجهیزات صنعتی و معدنی.',home:'صفحهٔ اول افرا',skip:'رفتن به متن',sponsor:'رپرتاژ آگهی افرا',read:'مطالعه مطلب',source:'منابع فنی',author:'عکس: W.carter',license:'مجوز CC BY 4.0',credits:'حقوق تصاویر',privacy:'حریم خصوصی',sw:'English',issue:'شمارهٔ',minutes:'دقیقه مطالعه'},
 en:{name:'Sponsored articles',news:'Industry news',company:'Afra Tejarat Mad',intro:'Sourcing and enquiry information for industrial and mining equipment and spare parts.',home:'Afra home',skip:'Skip to the content',sponsor:'Sponsored by Afra',read:'Read article',source:'Technical sources',author:'Photo: W.carter',license:'CC BY 4.0 licence',credits:'Photo credits',privacy:'Privacy',sw:'فارسی',issue:'Issue',minutes:'min read'}
};
const str=(id,lang)=>new Intl.NumberFormat(lang==='fa'?'fa-IR':'en-GB',{minimumIntegerDigits:2}).format(id);
const quotePath=(item)=>item.quote || 'request-quote/';
const loc=(lang)=>lang==='en'?'en/':'';
const ltr=(t)=>esc(t).replace(/\b(?:SmartROC D65|SmartROC T40|D65|T40)\b/g,'<bdi dir="ltr">$&</bdi>');
const external=(href)=>{const u=new URL(href);if(u.protocol!=='https:')throw Error('Only HTTPS reference links');return esc(u.href)};
const byDate=(a,b)=>a.date.localeCompare(b.date);
const iso=(s)=>/^\d{4}-\d{2}-\d{2}$/.test(s);
function frame({dir,origin,slug,lang,title,desc,child,media,imageAlt,date}) {
 const l=labels[lang], other=lang==='fa'?'en':'fa';
 const relative=loc(lang)+section+(slug?slug+'/':'');
 const alt=loc(other)+section+(slug?slug+'/':'');
 const root='../'.repeat(relative.split('/').filter(Boolean).length);
 const home=root+loc(lang);
 const canonical=origin+relative;
 const image=media?origin+'assets/photos/'+media:null;
 const schema=date?{'@context':'https://schema.org','@type':'Article',headline:title,description:desc,inLanguage:lang,datePublished:date,...(image?{image:[image]}:{}),mainEntityOfPage:canonical,publisher:{'@type':'Organization',name:'Afra Tejarat Mad',url:origin},author:{'@type':'Organization',name:'Afra Tejarat Mad',url:origin},sponsor:{'@type':'Organization',name:'Afra Tejarat Mad',url:origin}}:{'@context':'https://schema.org','@type':'CollectionPage',name:title,description:desc,url:canonical,inLanguage:lang,isPartOf:{'@type':'WebSite',name:'Afra Tejarat Mad',url:origin}};
 const doc=`<!doctype html>
<html lang="${lang}" dir="${lang==='fa'?'rtl':'ltr'}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#202625">
<title>${esc(title)} | ${esc(l.company)}</title><meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${esc(canonical)}"><link rel="alternate" hreflang="${lang}" href="${esc(canonical)}"><link rel="alternate" hreflang="${other}" href="${esc(origin+alt)}"><link rel="alternate" hreflang="x-default" href="${esc(origin+section+(slug?slug+'/':''))}">
<meta property="og:type" content="${date?'article':'website'}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">${image?`<meta property="og:image" content="${esc(image)}"><meta property="og:image:alt" content="${esc(imageAlt)}">`:''}<meta property="og:url" content="${esc(canonical)}">
<link rel="icon" href="${root}assets/brand/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${root}assets/site.css?v=afra-footer-20261225-r10"><link rel="stylesheet" href="${root}assets/buying-guides.css?v=hb-identity-20261225-r4">${schema?'<script type="application/ld+json">'+JSON.stringify(schema).replace(/</g,'\\u003c')+'</script>':''}
<link rel="stylesheet" href="${root}assets/compact-footer.css?v=afra-footer-20261225-r10"></head><body class="ag">
<a class="skip-link" href="#main">${esc(l.skip)}</a>
<header class="ag-head"><div class="ag-wrap"><a class="ag-brand" href="${home}" aria-label="${esc(l.home)}"><img src="${root}assets/brand/afra-logo-industrial.svg" width="220" height="78" alt="${esc(l.company)}"></a><nav class="ag-nav" aria-label="${esc(l.name)}">
<a href="${home}news/">${esc(l.news)}</a><a href="${root+alt}" lang="${other}" dir="${other==='fa'?'rtl':'ltr'}">${esc(l.sw)}</a></nav></div></header>
<main id="main" class="ag-wrap">${child({l,root,home})}</main>
${publicFooter({root,home,lang,klass:"ag-footer",links:[[home+"privacy/",l.privacy],[home+"credits/",l.credits]]})}
</body></html>
`;
 const dst=path.join(dir,relative,'index.html');
 fs.mkdirSync(path.dirname(dst),{recursive:true});fs.writeFileSync(dst,doc);
 return canonical;
}
const renderEditorial=(item,d,l,lang,i,home,root)=>`
<article class="ag-editorial" aria-labelledby="guide-title">
 <header class="ag-hero">
  <p class="ag-crumb"><a href="../">${esc(l.name)}</a></p>
  <p class="ag-meta"><span class="ag-badge">${esc(l.sponsor)}</span><time datetime="${item.date}">${esc(d.displayDate)}</time><span>${new Intl.NumberFormat(lang==='fa'?'fa-IR':'en-GB').format(item.minutes)} ${esc(l.minutes)}</span></p>
  <h1 id="guide-title">${ltr(d.title)}</h1>
 </header>
 <div class="ag-body">
  ${item.verifiedImage===true?`<figure class="ag-photo"><img src="${root}assets/photos/${esc(item.image)}" width="${Number(item.imageWidth)}" height="${Number(item.imageHeight)}" decoding="async" alt="${esc(d.photoAlt)}"><figcaption>${esc(d.photoCredit)} · <a href="${external(item.photoSource)}">${esc(d.photoSourceLabel)}</a> · <a href="${external(item.license)}">${esc(d.photoLicenseLabel)}</a></figcaption></figure>`:""}${item.verifiedImage===true?"\n  ":""}${d.paragraphs.map(p=>`<p>${ltr(p)}</p>`).join("\n  ")}
  <p>${esc(d.technical[0])} <a href="${external(item.sources[0].href)}">${esc(d.technical[1])}</a>${d.technical[2].startsWith(".")?"":" "}${esc(d.technical[2])}</p>
  <section class="ag-editorial-end" aria-label="${esc(d.cta)}">
   <p>${ltr(d.closing[0])} <strong>${esc(d.closing[1])}</strong>${d.closing[2].startsWith(".")?"":" "}${esc(d.closing[2])}</p>
   <a class="ag-editorial-button" href="${home+esc(quotePath(item))}">${ltr(d.cta)}</a>
  </section>
 </div>
</article>`;

export function generateBuyingGuides(dir,origin) {
 const items=JSON.parse(fs.readFileSync(path.join(dir,'content/buying-guides.json'),'utf8')).sort(byDate);
 if(!items.length||new Set(items.map(x=>x.slug)).size!==items.length)throw Error('Invalid buying-guide list or repeated slug');
 for(const item of items) {
  if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.slug)||!iso(item.date))throw Error('Invalid guide metadata');
  if(item.verifiedImage===true){if(!/^[-a-z0-9]+\.(?:webp|png|jpg|jpeg)$/.test(item.image)||!fs.existsSync(path.join(dir,'assets/photos',item.image))||!(item.imageWidth>0&&item.imageHeight>0)||!item.photoSource||!item.license)throw Error('Verified article image requires source, licence and dimensions');for(const lang of ['fa','en'])if(!item[lang]?.photoAlt||!item[lang]?.photoCredit||!item[lang]?.photoSourceLabel||!item[lang]?.photoLicenseLabel)throw Error('Verified image requires localized attribution');}
  if(item.format!=='editorial')throw Error('Public articles must use the commercial editorial format');
  for(const lang of ['fa','en']){const d=item[lang];if(!d||!Array.isArray(d.paragraphs)||!d.paragraphs.length||!Array.isArray(d.technical)||!Array.isArray(d.closing)||!d.cta)throw Error('Missing commercial article copy');if(['scenarioLabel','story','decision','scene','testPrompt','testAnswer','checks'].some(k=>k in d))throw Error('Training or fictional content is not allowed in public articles');}
  if(!/^request-quote\/(?:\?[a-zA-Z0-9_=&%+-]+)?$/.test(quotePath(item)))throw Error('Guide links must go to the local enquiry form');
 }
 const urls=[];
 for(const lang of ['fa','en']){
  const l=labels[lang], latest=items.at(-1), data=latest[lang];
  urls.push(frame({dir,origin,lang,title:l.name,desc:l.intro,media:null,imageAlt:data.photoAlt,child:({root})=>`
  <header class="ag-hero">
   <h1>${esc(l.name)}</h1>
  </header>
  <ul class="ag-list"><li class="ag-card-brief"><a href="./exhibitions-industrial-export/"><div><p class="ag-meta"><span class="ag-badge">${esc(l.sponsor)}</span></p><h2>${lang==='fa'?'چگونه نمایشگاه‌ها را به فرصت صادرات صنعتی تبدیل کنیم؟ ۵ اقدام کاربردی':'How to turn exhibitions into industrial export opportunities: five practical steps'}</h2><p class="ag-card-desc">${lang==='fa'?'از انتخاب هدف بازدید تا استعلام کامل و پیگیری تجاری.':'From preparing a focused visit to qualified enquiries and commercial follow-up.'}</p><span class="ag-card-action">${esc(l.read)}</span></div></a></li>${[...items].reverse().map((item,i)=>{const d=item[lang];return `<li class="ag-card-brief"><a href="./${item.slug}/"><div><p class="ag-meta"><span class="ag-badge">${esc(l.sponsor)}</span></p><h2>${ltr(d.title)}</h2><p class="ag-card-desc">${esc(d.summary)}</p><span class="ag-card-action">${esc(l.read)}</span></div></a></li>`;}).join('')}</ul>`}));
  items.forEach((item,i)=>{const d=item[lang];
   urls.push(frame({dir,origin,lang,slug:item.slug,title:d.title,desc:d.summary,media:item.verifiedImage===true?item.image:null,imageAlt:d.photoAlt,date:item.date,child:({l,home,root})=>renderEditorial(item,d,l,lang,i,home,root)}));
  });
 }
 return urls;
}
