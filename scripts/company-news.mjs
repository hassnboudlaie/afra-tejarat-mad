import {publicFooter} from "./public-footer.mjs";
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {esc} from '../assets/site-render.mjs';
const locales=JSON.parse(fs.readFileSync(new URL('./company-news-data.json',import.meta.url),'utf8'));
const slug='news/iapex-tehran-2026/';
const langs={fa:'fa',en:'en',ar:'ar',tr:'tr',zh:'zh-Hans'};
const photos=['cover','6409','6403','6437','6397','6413'];
const sources=[
 ['Iran Press','https://iranpress.ir/content/323172/iran-opens-21st-international-auto-parts-exhibition'],
 ['Digifair','https://www.digifair.ir/exhibition/77'],
 ['Expo Hub','https://expo-hub.ir/event/irfair-live-33']
];
export function generateCompanyNews(dir,origin){
 const urls=[];
 const route=k=>(k==='fa'?'':k+'/')+slug;
 for(const [k,t] of Object.entries(locales)){
  const relative=route(k),url=origin+relative,depth=relative.split('/').filter(Boolean).length,r='../'.repeat(depth);
  const rtl=k==='fa'||k==='ar',lang=langs[k],section=k==='fa'?'':'en/',profile=r+section+'about/ghadar-boudaghi/',news=r+section+'news/',home=r+(k==='fa'?'':k+'/');
  const cover=r+'assets/photos/iapex-2026-cover.webp';
  const description=t.paragraphs[0],image=origin+'assets/photos/iapex-2026-cover.webp';
  const schema={'@context':'https://schema.org','@type':'NewsArticle',headline:t.title,description,datePublished:'2026-12-18',dateModified:'2026-12-18',inLanguage:lang,mainEntityOfPage:{'@type':'WebPage','@id':url},image:[image],author:{'@type':'Organization',name:'Afra Tejarat Mad',url:origin},publisher:{'@type':'Organization',name:'Afra Tejarat Mad',url:origin,logo:{'@type':'ImageObject',url:origin+'assets/brand/afra-logo-industrial.svg'}},about:{'@type':'Person','@id':origin+'about/ghadar-boudaghi/#person',name:k==='fa'?'دکتر قادر بوداغی':'Dr. Ghadar Boudaghi',alternateName:k==='fa'?'Dr. Ghadar Boudaghi':'دکتر قادر بوداغی',url:origin+section+'about/ghadar-boudaghi/'}};
  const imageTag=(n,i)=>'<img src="'+r+'assets/photos/iapex-2026-'+n+'.webp" alt="'+esc(t.alt[i])+'"'+(i?' loading="lazy" decoding="async"':' fetchpriority="high"')+'>';
  const logo='<img class="ian-logo" src="'+r+'assets/brand/afra-logo-industrial.svg" alt="Afra Tejarat Mad" width="220" height="78">';
  const gallery=photos.slice(1).map((n,i)=>'<figure>'+imageTag(n,i+1)+'<figcaption>'+esc(t.alt[i+1])+'</figcaption></figure>').join('');
  const links=Object.entries(langs).map(([v,l])=>'<link rel="alternate" hreflang="'+l+'" href="'+origin+route(v)+'">').join('')+'<link rel="alternate" hreflang="x-default" href="'+origin+route('fa')+'">';
  const html=`<!doctype html>
<html lang="${lang}" dir="${rtl?'rtl':'ltr'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#202625"><title>${esc(t.title)} | Afra</title><meta name="description" content="${esc(description)}"><link rel="canonical" href="${url}">${links}<meta property="og:type" content="article"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:image" content="${image}"><meta property="og:image:alt" content="${esc(t.alt[0])}"><meta property="og:url" content="${url}"><meta property="article:published_time" content="2026-12-18"><meta name="twitter:card" content="summary_large_image"><link rel="icon" href="${r}assets/brand/favicon.svg"><link rel="stylesheet" href="${r}assets/company-news.css?v=hb-identity-20261225-r6"><script type="application/ld+json">${JSON.stringify(schema).replace(/</g,'\\u003c')}</script><link rel="stylesheet" href="${r}assets/compact-footer.css?v=afra-footer-20261225-r10"></head><body class="ian">
<header class="ian-header"><nav class="ian-nav"><a href="${home}" aria-label="${esc(t.home)}">${logo}</a><a href="${news}">${esc(t.back)}</a></nav></header><main class="ian-main"><article><section class="ian-hero"><div class="ian-hero-text"><div class="ian-meta"><span>${esc(t.news)}</span><time datetime="2026-12-18">${esc(t.date)}</time><span>${esc(t.city)}</span></div><h1>${esc(t.title)}</h1><p class="ian-intro">${esc(description)}</p></div><div class="ian-hero-img">${imageTag('cover',0)}</div></section><section class="ian-section"><div class="ian-prose">${t.paragraphs.slice(1).map(x=>'<p>'+esc(x)+'</p>').join('')}<p><a class="ian-profile" href="${profile}">${esc(t.profile)}</a></p><a class="ian-button" href="${r+section}request-quote/">${esc(t.quote)}</a><details class="ian-sources"><summary>${esc(t.source)}</summary><ul>${sources.map(([n,u])=>'<li><a href="'+u+'" rel="noopener noreferrer" target="_blank">'+esc(n)+'</a></li>').join('')}</ul></details></div></section><section class="ian-section"><h2>${esc(t.gallery)}</h2><div class="ian-grid">${gallery}</div></section><section class="ian-section"><h2>${esc(t.interview)}</h2><p class="ian-note">${esc(t.note)}</p><div class="ian-questions">${t.qa.map(([q,a])=>'<details><summary>'+esc(q)+'</summary><p>'+esc(a)+'</p></details>').join('')}</div></section></article></main>${publicFooter({root:r,home,lang:k,klass:"ian-footer"})}</body></html>\n`;
  const target=path.join(dir,relative,'index.html');fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,html);urls.push(url);
 }
 return urls;
}
