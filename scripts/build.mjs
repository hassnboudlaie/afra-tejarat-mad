import {attachHomeDepth} from './home-depth.mjs';

import {attachSocialPreviews} from './social-preview.mjs';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {management,renderSite,pages,routes,esc,retireRfq,mobileNav,legacyRfqPage} from '../assets/site-render.mjs';
const dir=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const d=JSON.parse(fs.readFileSync(path.join(dir,'content/site.json'))),credits=JSON.parse(fs.readFileSync(path.join(dir,'assets/photo-credits.json'))).photos;
const origin='https://hassnboudlaie.github.io/afra-tejarat-mad/';
import {landing,decorate} from './international.mjs';
import {generateCategoryPages} from './category-pages.mjs';
import {generateBuyingGuides} from './buying-guides.mjs';
import {generateCompanyNews} from './company-news.mjs';
import {generateAdvertisingEvent} from './advertising-event.mjs';
import {generateAgriculturalNews} from './agricultural-news.mjs';
import {generateAsphaltNews} from './asphalt-news.mjs';
import {attachPublicShares} from './public-share.mjs';
const urls=[];
for(const lang of ['fa','en'])for(const page of pages){
 const relative=(lang==='en'?'en/':'')+routes[page]; const output=relative.endsWith('.html')?relative:relative+'index.html';
 const depth=output.split('/').length-1,root=depth?'../'.repeat(depth):'./';
 const result=renderSite(d,lang,page,root,credits,'');
 const schema={"@context":"https://schema.org","@type":"Organization",name:'Afra Tejarat Mad',url:origin,email:d.company.email,telephone:d.company.phone,address:{'@type':'PostalAddress',streetAddress:d.company.address.en,addressLocality:'Tehran',addressCountry:'IR'}};
 const person=management(lang)[page];
 if(person){
  const company={...schema,'@id':origin+'#company'};
  const id=origin+routes[page]+'#person';
  const mainEntity={'@type':'Person','@id':id,name:person.name,alternateName:management(lang==='fa'?'en':'fa')[page].name,jobTitle:person.role,affiliation:company,url:origin+relative,description:person.seoDescription||person.intro,knowsAbout:[...person.topics,...(person.expertise||[])],worksFor:person.expertise?{'@id':origin+'#company'}:undefined,sameAs:person.sameAs,image:person.photo?origin+person.photo:undefined};
  Object.keys(schema).forEach(k=>delete schema[k]);
  Object.assign(schema,{'@context':'https://schema.org','@type':'ProfilePage',url:origin+relative,inLanguage:lang,...(page==='gb'?{dateModified:'2026-12-17'}:{}),mainEntity});
 }
 const doc=`<!doctype html>\n<html lang="${lang}" dir="${lang==='fa'?'rtl':'ltr'}"><head><meta charset="utf-8">${output==='index.html'?'<meta name="google-site-verification" content="EeyDloBinYggQfwRrelbRISALFJBQrz0V56zpJ-jHoE" />':''}<meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#202625"><title>${esc(result.title)}</title><meta name="description" content="${esc(result.description)}"><link rel="canonical" href="${origin+relative}"><link rel="alternate" hreflang="fa" href="${origin+routes[page]}"><link rel="alternate" hreflang="en" href="${origin+'en/'+routes[page]}"><link rel="alternate" hreflang="x-default" href="${origin+routes[page]}"><meta property="og:type" content="${person?'profile':'website'}"><meta property="og:title" content="${esc(result.title)}"><meta property="og:description" content="${esc(result.description)}"><meta property="og:image" content="${origin+(page==='network'?'assets/photos/logistics.webp':person?.photo?person.photo:page==='home'?'assets/photos/afra-epiroc.webp':['epiroc','cat','komatsu'].includes(page)?'assets/photos/afra-'+page+'.webp':d.hero.image)}">${page==='gb'?`<meta property="og:url" content="${origin+relative}"><meta property="og:locale" content="${lang==='fa'?'fa_IR':'en_US'}"><meta property="og:image:alt" content="${esc(person.photoAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(result.title)}"><meta name="twitter:description" content="${esc(result.description)}"><meta name="twitter:image" content="${origin+person.photo}"><meta name="twitter:image:alt" content="${esc(person.photoAlt)}">`: ''}<link rel="icon" href="${root}assets/brand/favicon.svg" type="image/svg+xml"><link rel="preload" href="${root}assets/fonts/${lang==='fa'?'Vazirmatn':'Manrope'}.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="${root}assets/site.css?v=afra-nav-20261231"><script type="application/ld+json">${JSON.stringify(schema).replace(/</g,'\\u003c')}</script><link rel="stylesheet" href="${root}assets/management.css?v=afra-symbols-20261226-r12"></head><body data-page="${page}" data-root="${root}"><div id="site">${result.html}</div><script id="site-fallback" type="application/json">${JSON.stringify(page==='home'?{...d,categories:d.categories.filter(c=>c.id!=='rail')}:d).replace(/</g,'\\u003c')}</script><script type="module" src="${root}assets/site.mjs?v=afra-customer-20270101"></script></body></html>\n`;
 const target=path.join(dir,output);fs.mkdirSync(path.dirname(target),{recursive:true});const renderedPage=page==='home'?decorate(doc,root,lang,true,origin).replace("</head>",`<link rel="stylesheet" href="${root}assets/brand-strip.css?v=afra-symbols-20261226-r12"><link rel="stylesheet" href="${root}assets/home-bodaghi.css?v=hb-identity-20261225-r4"><link rel="stylesheet" href="${root}assets/holiday-greeting.css?v=3"><script type="module" src="${root}assets/holiday-greeting.mjs?v=3"></script></head>`):['epiroc','cat','komatsu'].includes(page)?doc.replace("</head>",`<link rel="stylesheet" href="${root}assets/brand-strip.css?v=afra-symbols-20261226-r12"></head>`):page==='quote'?doc.replace("</head>",`<link rel="stylesheet" href="${root}assets/home-bodaghi.css?v=hb-identity-20261225-r4"></head>`):doc;fs.writeFileSync(target,['home','products','quote','about','news','trade','mahlePiston'].includes(page)?renderedPage.replace('</head>',`<link rel="stylesheet" href="${root}assets/commercial-type.css?v=2"></head>`):renderedPage);if(page!=='detail')urls.push(origin+relative);
}
for(const k of ['zh','tr','ar']){const folder=path.join(dir,k);fs.mkdirSync(folder,{recursive:true});fs.writeFileSync(path.join(folder,'index.html'),landing(k,d,origin));urls.push(origin+k+'/');}
urls.push(...generateCategoryPages(dir,origin,d,credits));
urls.push(...generateBuyingGuides(dir,origin));
urls.push(...generateCompanyNews(dir,origin));
urls.push(...generateAdvertisingEvent(dir,origin));
urls.push(...generateAgriculturalNews(dir,origin));
urls.push(...generateAsphaltNews(dir,origin));
attachPublicShares(dir,urls,origin);
attachSocialPreviews(dir,origin);

attachHomeDepth(dir);
// Apply to all public static pages, including regional and editorial generators.
function cleanPublic(folder){
 for(const item of fs.readdirSync(folder,{withFileTypes:true})){
  const file=path.join(folder,item.name);
  if(item.isDirectory()){cleanPublic(file);continue}
  if(!item.name.endsWith('.html'))continue;
  const old=fs.readFileSync(file,'utf8');
  let clean=retireRfq(old);
  const parts=path.relative(dir,file).split(path.sep);
  const lang=['zh','ar','tr','en'].includes(parts[0])?parts[0]:'fa';
  if(!clean.includes('class="afra-dock"') && (parts.includes('news') || (parts.length===2 && ['ar','zh','tr'].includes(lang)))){
   const prefix='../'.repeat(parts.length-1);
   const nav=mobileNav(lang,prefix,parts.includes('news')?'article':'home');
   clean=clean.replace('</body>',nav+'</body>');
  }
  if(clean.includes('class="afra-dock"')&&!clean.includes('assets/dock.css')){
   const css='../'.repeat(parts.length-1)+'assets/dock.css?v=1';
   clean=clean.replace('</head>','<link rel="stylesheet" href="'+css+'"></head>');
  }
  if((parts.length===1||parts.length===2&&lang!=='fa'||parts.includes('products')&&parts.length===(lang==='en'?3:2))&&item.name==='index.html')
   clean=clean.replace('assets/site.mjs?v=afra-studio-20261230b','assets/site.mjs?v=afra-customer-20270101');
  if(clean!==old)fs.writeFileSync(file,clean);
 }
}
for(const folder of ['about','capabilities','contact-us','credits','en','zh','tr','ar','how-we-work','markets','news','privacy','products'])cleanPublic(path.join(dir,folder));
const home=path.join(dir,'index.html');fs.writeFileSync(home,retireRfq(fs.readFileSync(home,'utf8')).replace('assets/site.mjs?v=afra-studio-20261230b','assets/site.mjs?v=afra-customer-20270101').replace('</head>','<link rel="stylesheet" href="./assets/dock.css?v=1"></head>'));
for(const homePath of ['index.html','en/index.html']){
 const file=path.join(dir,homePath);
 const html=fs.readFileSync(file,'utf8').replace(/assets\/site\.mjs\?v=[^"']+/,'assets/site.mjs?v=afra-customer-20270101');
 fs.writeFileSync(file,html);
}

for(const lang of ['fa','en']){const folder=path.join(dir,lang==='en'?'en':'','request-quote');fs.mkdirSync(folder,{recursive:true});fs.writeFileSync(path.join(folder,'index.html'),legacyRfqPage(lang));}

fs.writeFileSync(path.join(dir,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(url=>'<url><loc>'+url+'</loc></url>').join('')+'</urlset>\n');
fs.writeFileSync(path.join(dir,'robots.txt'),'User-agent: *\nAllow: /\nDisallow: /afra-tejarat-mad/admin/\nSitemap: '+origin+'sitemap.xml\n');

// Keep the approved steel palette on all public pages even behind browser caches.
function refreshSteelCss(folder){
 for(const entry of fs.readdirSync(folder,{withFileTypes:true})){
  const file=path.join(folder,entry.name);
  if(entry.isDirectory()){refreshSteelCss(file);continue}
  if(!file.endsWith('.html'))continue;
  const before=fs.readFileSync(file,'utf8');
  const after=before.replace(/(assets\/(?:site|depth\/afra|depth\/showroom)\.css)(?:\?v=[^"']*)?(?=["'])/g,(match,asset)=>asset+'?v='+(asset.endsWith('/showroom.css')?'20270101-customer1':asset.endsWith('/site.css')?'afra-nav-20261231':'afra-steel-1231'));
  if(after!==before)fs.writeFileSync(file,after);
 }
}
for(const folder of ['about','capabilities','contact-us','credits','en','zh','tr','ar','how-we-work','markets','news','privacy','products'])refreshSteelCss(path.join(dir,folder));
const homeCss=path.join(dir,'index.html');
fs.writeFileSync(homeCss,fs.readFileSync(homeCss,'utf8').replace(/(assets\/(?:site|depth\/afra|depth\/showroom)\.css)(?:\?v=[^"']*)?(?=["'])/g,(match,asset)=>asset+'?v='+(asset.endsWith('/showroom.css')?'20270101-customer1':asset.endsWith('/site.css')?'afra-nav-20261231':'afra-steel-1231')));

fs.writeFileSync(path.join(dir,'pilot-v2.html'),`<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>افرا تجارت ماد</title></head><body><p><a href="./">وب‌سایت افرا تجارت ماد</a> · <a href="en/">English website</a></p><script>const p=new URLSearchParams(location.search);location.replace(p.get('lang')==='en'?'en/':'./');</script></body></html>`);

// One-week seasonal mark: the original logo stays in every HTML document.
// Outside the period the optional script exits before doing any work.
function attachSeasonalBrand(file){
 const before=fs.readFileSync(file,'utf8');
 if(!/<header\b[^>]*>[\s\S]*?afra-logo-industrial\.svg/.test(before) || before.includes('assets/seasonal-brand-2027.js'))return;
 const depth=path.relative(dir,file).split(path.sep).length-1;
 const prefix=depth?'../'.repeat(depth):'./';
 fs.writeFileSync(file,before.replace('</body>',`<script defer src="${prefix}assets/seasonal-brand-2027.js?v=2027-r3"></script></body>`));
}
function attachSeasonalFolder(folder){
 for(const entry of fs.readdirSync(folder,{withFileTypes:true})){
  const file=path.join(folder,entry.name);
  if(entry.isDirectory())attachSeasonalFolder(file);
  else if(entry.name.endsWith('.html'))attachSeasonalBrand(file);
 }
}
for(const folder of ['about','capabilities','contact-us','credits','en','zh','tr','ar','how-we-work','markets','news','privacy','products'])attachSeasonalFolder(path.join(dir,folder));
attachSeasonalBrand(path.join(dir,'index.html'));

console.log('Generated '+pages.length*2+' bilingual pages and sitemap.');
