import fs from 'node:fs';
import path from 'node:path';
import {esc} from '../assets/site-render.mjs';

const section='news/guides/';
const labels={
 fa:{name:'راهنماهای خرید',news:'اخبار صنعت',company:'افرا تجارت ماد',intro:'مسئله‌های واقعیِ خرید صنعتی، به روایت یک سناریو و یک چک‌لیست آمادهٔ استفاده.',home:'صفحهٔ اول افرا',skip:'رفتن به متن',sponsor:'رپرتاژ آگهی افرا',read:'خواندن راهنما',quick:'رفتن به چک‌لیست',source:'منابع فنی',author:'عکس: W.carter',license:'مجوز CC BY 4.0',credits:'حقوق تصاویر',privacy:'حریم خصوصی',sw:'English',issue:'شمارهٔ',minutes:'دقیقه مطالعه'},
 en:{name:'Buying guides',news:'Industry news',company:'Afra Tejarat Mad',intro:'Industrial procurement scenarios, with practical checklists you can use on the next job.',home:'Afra home',skip:'Skip to the content',sponsor:'Sponsored by Afra',read:'Read the guide',quick:'Jump to the checklist',source:'Technical sources',author:'Photo: W.carter',license:'CC BY 4.0 licence',credits:'Photo credits',privacy:'Privacy',sw:'فارسی',issue:'Issue',minutes:'min read'}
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
 const schema=date?{'@context':'https://schema.org','@type':'Article',headline:title,description:desc,inLanguage:lang,datePublished:date,...(image?{image:[image]}:{}),mainEntityOfPage:canonical,publisher:{'@type':'Organization',name:'Afra Tejarat Mad',url:origin},author:{'@type':'Organization',name:'Afra Tejarat Mad',url:origin},sponsor:{'@type':'Organization',name:'Afra Tejarat Mad',url:origin}}:null;
 const doc=`<!doctype html>
<html lang="${lang}" dir="${lang==='fa'?'rtl':'ltr'}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#092c3e">
<title>${esc(title)} | ${esc(l.company)}</title><meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${esc(canonical)}"><link rel="alternate" hreflang="${lang}" href="${esc(canonical)}"><link rel="alternate" hreflang="${other}" href="${esc(origin+alt)}"><link rel="alternate" hreflang="x-default" href="${esc(origin+section+(slug?slug+'/':''))}">
<meta property="og:type" content="${date?'article':'website'}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">${image?`<meta property="og:image" content="${esc(image)}"><meta property="og:image:alt" content="${esc(imageAlt)}">`:''}<meta property="og:url" content="${esc(canonical)}">
<link rel="icon" href="${root}assets/brand/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${root}assets/site.css?v=20261211-no-text-toggle"><link rel="stylesheet" href="${root}assets/buying-guides.css?v=4">${schema?'<script type="application/ld+json">'+JSON.stringify(schema).replace(/</g,'\\u003c')+'</script>':''}
</head><body class="ag">
<a class="skip-link" href="#main">${esc(l.skip)}</a>
<header class="ag-head"><div class="ag-wrap"><a class="ag-brand" href="${home}" aria-label="${esc(l.home)}"><img src="${root}assets/brand/afra-logo-industrial.svg" width="220" height="78" alt="${esc(l.company)}"></a><nav class="ag-nav" aria-label="${esc(l.name)}">
<a href="${home}news/">${esc(l.news)}</a><a href="${root+alt}" lang="${other}" dir="${other==='fa'?'rtl':'ltr'}">${esc(l.sw)}</a></nav></div></header>
<main id="main" class="ag-wrap">${child({l,root,home})}</main>
<footer class="ag-footer"><div class="ag-wrap"><span>${esc(l.company)}</span><nav class="ag-nav" aria-label="${esc(l.company)}"><a href="${home}privacy/">${esc(l.privacy)}</a><a href="${home}credits/">${esc(l.credits)}</a></nav></div></footer>
</body></html>
`;
 const dst=path.join(dir,relative,'index.html');
 fs.mkdirSync(path.dirname(dst),{recursive:true});fs.writeFileSync(dst,doc);
 return canonical;
}
const renderEditorial=(item,d,l,lang,i,home)=>`
<article class="ag-editorial" aria-labelledby="guide-title">
 <header class="ag-hero">
  <p class="ag-crumb"><a href="../">${esc(l.name)}</a></p>
  <p class="ag-meta"><span class="ag-badge">${esc(l.sponsor)}</span><span>${esc(l.issue)} ${str(i+1,lang)}</span><time datetime="${item.date}">${esc(d.displayDate)}</time><span>${new Intl.NumberFormat(lang==='fa'?'fa-IR':'en-GB').format(item.minutes)} ${esc(l.minutes)}</span></p>
  <h1 id="guide-title">${ltr(d.title)}</h1>
 </header>
 <div class="ag-body">
  <p class="ag-fiction">${esc(d.scenarioLabel)}</p>
  <p>${ltr(d.story[0])}</p>
  <p>${ltr(d.story[1])} <strong>${esc(d.decision)}</strong></p>
  <p>${esc(d.technical[0])} <a href="${external(item.sources[0].href)}">${esc(d.technical[1])}</a> ${esc(d.technical[2])}</p>
  <section class="ag-editorial-end" aria-label="${esc(d.cta)}">
   <p>${ltr(d.closing[0])} <strong>${esc(d.closing[1])}</strong> ${esc(d.closing[2])}</p>
   <a class="ag-editorial-button" href="${home+esc(quotePath(item))}">${ltr(d.cta)}</a>
  </section>
 </div>
</article>`;

export function generateBuyingGuides(dir,origin) {
 const items=JSON.parse(fs.readFileSync(path.join(dir,'content/buying-guides.json'),'utf8')).sort(byDate);
 if(!items.length||new Set(items.map(x=>x.slug)).size!==items.length)throw Error('Invalid buying-guide list or repeated slug');
 for(const item of items) {
  if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.slug)||!iso(item.date)||!/^[-a-z0-9]+\.webp$/.test(item.image)||!fs.existsSync(path.join(dir,'assets/photos',item.image)))throw Error('Invalid guide metadata');
  if(!/^request-quote\/(?:\?[a-zA-Z0-9_=&%+-]+)?$/.test(quotePath(item)))throw Error('Guide links must go to the local enquiry form');
 }
 const urls=[];
 for(const lang of ['fa','en']){
  const l=labels[lang], latest=items.at(-1), data=latest[lang];
  urls.push(frame({dir,origin,lang,title:l.name,desc:l.intro,media:latest.format==='editorial'?null:latest.image,imageAlt:data.photoAlt,child:({root})=>`
  <header class="ag-hero">
   <h1>${esc(l.name)}</h1><p class="ag-intro">${esc(l.intro)}</p>
  </header>
  <ul class="ag-list">${[...items].reverse().map((item,i)=>{const d=item[lang];return `<li${item.format==='editorial'?' class="ag-card-brief"':''}><a href="./${item.slug}/"><div><p class="ag-meta"><span class="ag-badge">${esc(l.sponsor)}</span><span>${esc(l.issue)} ${str(items.length-i,lang)}</span><time datetime="${item.date}">${esc(d.displayDate)}</time></p><h2>${ltr(d.title)}</h2><p class="ag-card-desc">${esc(d.summary)}</p><span class="ag-card-action">${esc(l.read)}</span></div>${item.format==='editorial'?'':`<img src="${root}assets/photos/${item.image}" width="${Number(item.imageWidth)}" height="${Number(item.imageHeight)}" loading="lazy" decoding="async" alt="">`}</a></li>`;}).join('')}</ul>`}));
  items.forEach((item,i)=>{const d=item[lang];
   urls.push(frame({dir,origin,lang,slug:item.slug,title:d.title,desc:d.summary,media:item.format==='editorial'?null:item.image,imageAlt:d.photoAlt,date:item.date,child:({l,root,home})=>item.format==='editorial'?renderEditorial(item,d,l,lang,i,home):`
  <article aria-labelledby="guide-title">
   <header class="ag-hero">
    <p class="ag-crumb"><a href="../">${esc(l.name)}</a></p>
    <div class="ag-grid">
     <div><p class="ag-meta"><span class="ag-badge">${esc(l.sponsor)}</span><span>${esc(l.issue)} ${str(i+1,lang)}</span><time datetime="${item.date}">${esc(d.displayDate)}</time><span>${new Intl.NumberFormat(lang==='fa'?'fa-IR':'en-GB').format(item.minutes)} ${esc(l.minutes)}</span></p>
      <h1 id="guide-title">${ltr(d.title)}</h1><p class="ag-intro">${esc(d.summary)}</p><a class="ag-jump" href="#checklist">${esc(l.quick)}</a></div>
     <figure class="ag-photo"><img src="${root}assets/photos/${item.image}" width="${Number(item.imageWidth)}" height="${Number(item.imageHeight)}" fetchpriority="high" decoding="async" alt="${esc(d.photoAlt)}"><figcaption>${ltr(d.photo)} <a href="${external(item.photoSource)}">${esc(item[lang].photoCredit||l.author).replace("W.carter",'<bdi dir="ltr">W.carter</bdi>')}</a> · <a href="${external(item.license)}">${esc(item[lang].photoLicenseLabel||l.license).replace("CC BY 4.0",'<bdi dir="ltr">CC BY 4.0</bdi>')}</a></figcaption></figure>
    </div>
   </header>
   <div class="ag-body">
    <section><h2>${esc(d.sceneHeading)}</h2>${d.scene.map(p=>'<p>'+ltr(p)+'</p>').join('')}</section>
    <section><h2>${esc(d.evidenceHeading)}</h2><p>${ltr(d.evidence)}</p><p class="ag-source-links"><a href="${external(item.sources.at(-1).href)}">${esc(item.sources.at(-1)[lang])}</a></p></section>
    <details class="ag-test"><summary>${esc(d.testPrompt)}</summary><p>${esc(d.testAnswer)}</p></details>
    <section class="ag-check-panel" id="checklist"><h2>${esc(d.checkHeading)}</h2><ol class="ag-checks">${d.checks.map(([heading,body])=>`<li><strong>${esc(heading)}</strong>${esc(body)}</li>`).join('')}</ol></section>
    <p>${esc(d.closing)}</p>
    <section class="ag-cta"><h2>${ltr(d.ctaHeading)}</h2><p>${esc(d.ctaHelp)}</p><a class="ag-button" href="${home+esc(quotePath(item))}">${ltr(d.cta)}</a></section>
    <section class="ag-sources"><h2>${esc(l.source)}</h2><ul>${item.sources.map(s=>`<li><a href="${external(s.href)}">${esc(s[lang])}</a></li>`).join('')}</ul></section>
   </div>
  </article>`}));
  });
 }
 return urls;
}
