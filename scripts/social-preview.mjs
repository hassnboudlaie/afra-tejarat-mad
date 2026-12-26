import fs from 'node:fs';
import path from 'node:path';
import {esc} from '../assets/site-render.mjs';
// Metadata-only: public existing reference photographs, JPEG compatibility; no model/stock/affiliation claims.
// MAHLE: company-supplied piston photo embedded in existing approved SVG; cropped to square around the actual part.
// D65: existing reference connector photo supplied through owner's correspondence (8 Dec 2026); cropped to remove source viewer arrows and irrelevant background; no compatibility claim.
// Guide collection: original CC0 Komatsu excavator from documented photo-credits.json; resized only, illustrative.
const targets=[
 {slug:'products/mahle-2294100/',image:'mahle-2294100-social.jpg',width:864,height:864,card:'summary',fa:'تصویر پیستون ماهله برای موتور MAN، ارائه‌شده توسط افرا',en:'Company-supplied photograph of the MAHLE piston for a MAN engine'},
 {slug:'news/guides/smartroc-d65-parts/',image:'d65-reference-connector-social.jpg',width:540,height:540,card:'summary',fa:'نمای مرجع اتصال حسگر برای بررسی استعلام؛ سازگاری نیازمند تطبیق فنی است',en:'Reference photograph of a sensor connector for enquiry review; compatibility requires technical verification'},
 {slug:'news/guides/',image:'afra-guides-social.jpg',width:1200,height:800,card:'summary_large_image',fa:'تصویر نمونه بیل مکانیکی در محیط صنعتی',en:'Illustrative photograph of an excavator at an earthmoving site'}
];
const findMeta=(s,key)=>s.match(new RegExp(`<meta\\s+(?:property|name)="${key}"\\s+content="([^"]*)"\\s*\\/?\\s*>`,'i'))?.[1];
const removeMeta=(s,key)=>s.replace(new RegExp(`<meta\\s+(?:property|name)="${key}"\\s+content="[^"]*"\\s*\\/?\\s*>`,'gi'),'');
export function attachSocialPreviews(dir,origin){
 const files=[];
 for(const t of targets)for(const lang of ['fa','en']){
  const relative=(lang==='en'?'en/':'')+t.slug;const file=path.join(dir,relative,'index.html');let s=fs.readFileSync(file,'utf8');
  const canonical=s.match(/<link\s+rel="canonical"\s+href="([^"]+)"/)?.[1];const title=findMeta(s,'og:title')||s.match(/<title>([^<]+)<\/title>/)?.[1];const desc=findMeta(s,'og:description')||findMeta(s,'description');const type=findMeta(s,'og:type')||(t.slug.includes('smartroc')?'article':'website');
  if(![origin+relative,'https://aframad.com/'+relative].includes(canonical)||!title||!desc||!fs.existsSync(path.join(dir,'assets/photos',t.image)))throw Error('Missing social preview source '+relative);
  const image=canonical.slice(0,-relative.length)+'assets/photos/'+t.image,alt=esc(t[lang]);const props={'og:type':type,'og:title':title,'og:description':desc,'og:url':canonical,'og:image':image,'og:image:type':'image/jpeg','og:image:width':t.width,'og:image:height':t.height,'og:image:alt':alt};const tw={'twitter:card':t.card,'twitter:title':title,'twitter:description':desc,'twitter:image':image,'twitter:image:alt':alt};
  for(const key of [...Object.keys(props),...Object.keys(tw)])s=removeMeta(s,key);
  const tags=Object.entries(props).map(([k,v])=>`<meta property="${k}" content="${v}">`).join('')+Object.entries(tw).map(([k,v])=>`<meta name="${k}" content="${v}">`).join('');
  s=s.replace('</head>',tags+'</head>');fs.writeFileSync(file,s);files.push(relative+'index.html');
 }
 return files;
}
