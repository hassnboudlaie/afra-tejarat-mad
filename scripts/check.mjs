import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';
import {renderSite,pages,routes,getLabels,safeAsset,d65Reference} from '../assets/site-render.mjs';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const data=JSON.parse(fs.readFileSync(path.join(root,'content/site.json'),'utf8'));
const credits=JSON.parse(fs.readFileSync(path.join(root,'assets/photo-credits.json'),'utf8')).photos;
const origin='https://afra.test/afra-tejarat-mad/';
const failures=[];
const counts={renderedPages:0,internalLinks:0,images:0,localeObjects:0,formFields:0,retiredRfqChecks:0,cmsFields:0};
const ok=(condition,message)=>{if(!condition)failures.push(message);};
const decode=s=>s.replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>');
const attributes=tag=>Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map(m=>[m[1],decode(m[2])]));
const visible=html=>decode(html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,'').replace(/<[^>]*>/g,' '));

function walkLocales(value,p='content'){
 if(!value||typeof value!=='object')return;
 if('fa' in value||'en' in value){
  counts.localeObjects++;
  ok('fa' in value&&'en' in value,p+': missing locale');
  ok(typeof value.fa===typeof value.en,p+': mismatched locale types');
  if(typeof value.en==='string')ok(!/[\u0600-\u06ff]/.test(value.en),p+': Persian characters in English content');
  if(Array.isArray(value.fa))ok(Array.isArray(value.en)&&value.fa.length===value.en.length,p+': locale list mismatch');
 }
 for(const [k,v] of Object.entries(value))walkLocales(v,p+'.'+k);
}
walkLocales(data);
assert.deepEqual(Object.keys(getLabels('fa')).sort(),Object.keys(getLabels('en')).sort(),'UI translation keys differ');
for(const collection of ['categories','markets']){
 const ids=data[collection].map(x=>x.id);
 ok(new Set(ids).size===ids.length,collection+': duplicate ids');
 ids.forEach(id=>ok(/^[a-z0-9-]+$/.test(id),collection+': unsafe id '+id));
}
const creditFiles=new Set(credits.map(c=>c.file));
for(const c of credits){
 ok(/^https:\/\//.test(c.source_url)&&/^https:\/\//.test(c.license_url),c.file+': missing licence/source');
 ok(fs.existsSync(path.join(root,c.file)),c.file+': credited image missing');
}
for(const image of [data.hero.image,...data.categories.map(c=>c.image)]){
 ok(safeAsset(image)===image,image+': invalid local image path');
 ok(creditFiles.has(image),image+': no recorded image licence');
}

function fileFor(url){
 let relative=decodeURIComponent(url.pathname).replace(/^\/afra-tejarat-mad\//,'');
 if(!relative||relative.endsWith('/'))relative+='index.html';
 return path.join(root,relative);
}
function renderUrl(url){
 const relative=url.pathname.replace(/^\/afra-tejarat-mad\//,'');
 const lang=relative.startsWith('en/')?'en':'fa';
 const pagePath=lang==='en'?relative.slice(3):relative;
 const page=Object.entries(routes).find(([_,v])=>v===pagePath)?.[0];
 if(!page)return fs.readFileSync(fileFor(url),'utf8');
 const output=relative.endsWith('.html')?relative:relative+'index.html';
 const depth=output.split('/').length-1;
 return renderSite(data,lang,page,depth?'../'.repeat(depth):'./',credits,url.searchParams.get('id')||'').html;
}
function checkNavigation(html,pathName){
 const dock=html.match(/<nav class="afra-dock"[^>]*>([\s\S]*?)<\/nav>/)?.[1]||'';
 const keys=[...dock.matchAll(/data-dest="([^"]+)"/g)].map(m=>m[1]).join(',');
 ok(keys==='home,products,markets,news,contact',pathName+': incomplete mobile navigation');
 const actions=[...html.matchAll(/<(a|button)\b[^>]*>([\s\S]*?)<\/\1>/gi)].map(m=>visible(m[2])).join(' ');
 ok(!/درخواست\s*استعلام|استعلام قیمت|مشخصات و استعلام|request (?:a )?quot(?:e|ation)|part details and enquiries/i.test(actions),pathName+': retired quotation action');
 ok(!/درخواست\s*استعلام|شماتیک|request (?:a )?quot(?:e|ation)|What to include in your RFQ|استعلام را آماده و ارسال کنید/i.test(visible(html)),pathName+': retired prompt in public text');
}
function checkPage(lang,page,category='',staticCategory=false){
 const route=(lang==='en'?'en/':'')+(staticCategory?'products/categories/'+category+'/':routes[page]);
 const current=new URL(route+(!staticCategory&&category?'?id='+category:''),origin);
 const html=renderUrl(current);
 if(page==='home'||page==='products'){
  if(page==='home')ok(!/ماشین‌آلاتمعدنی|miningand/.test(html.replace(/<[^>]+>/g,'')),current.href+': joined words in page title');
  ok(!/type="search"|role="search"|af-home-query|category-search/.test(html),current.href+': product search returned');
  ok(/categories\/rail\//.test(html)===(page==='products'),current.href+': rail visibility');
 }
 counts.renderedPages++;
 checkNavigation(html,current.href);
 ok((html.match(/<h1\b/g)||[]).length===1,current.href+': expected one h1');
 ok((html.match(/<main\b/g)||[]).length===1,current.href+': expected one main');
 if(lang==='en')ok(!/[\u0600-\u06ff]/.test(visible(html)),current.href+': Persian text in visible English page');
 const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
 ok(new Set(ids).size===ids.length,current.href+': duplicate element ids');
 const idSet=new Set(ids);
 for(const tag of html.match(/<img\b[^>]*>/g)||[]){
  const a=attributes(tag);counts.images++;
  ok('alt'in a,current.href+': image missing alt');
  ok(Boolean(a.alt?.trim())||a.role==='presentation',current.href+': image has empty alt without presentation role');
  const u=new URL(a.src,current);
  const officialClientLogo=page==='network'&&["https://www.35114.ir/images/logo.png","https://novinsanatraja.ir/uploads/51402f7b899947418dce180f9fd1255a.w_192,h_192,r_c.png"].includes(a.src);
  if(!officialClientLogo){
  ok(u.origin===new URL(origin).origin,current.href+': hotlinked image '+a.src);
  ok(fs.existsSync(fileFor(u)),current.href+': image missing '+a.src);
  }
  if(lang==='en')ok(!/[\u0600-\u06ff]/.test(a.alt),current.href+': Persian alt in English image');
 }
 for(const tag of html.match(/<a\b[^>]*>/g)||[]){
  const a=attributes(tag);
  if(!a.href){ok(['send-whatsapp','send-email'].includes(a.id),current.href+': anchor without href');continue;}
  ok(a.href!=='#'&&!/^javascript:/i.test(a.href),current.href+': placeholder link '+a.href);
  if(/^(mailto:|tel:|https?:)/.test(a.href))continue;
  const u=new URL(a.href,current);counts.internalLinks++;
  ok(fs.existsSync(fileFor(u)),current.href+': dead link '+a.href);
  if(u.hash&&fs.existsSync(fileFor(u))){
   const target=renderUrl(u);
   ok(target.includes('id="'+decodeURIComponent(u.hash.slice(1))+'"'),current.href+': missing fragment '+a.href);
  }
  if(u.pathname.endsWith('/products/detail.html')&&u.searchParams.has('id'))ok(data.categories.some(c=>c.id===u.searchParams.get('id')),current.href+': unknown category '+a.href);
 }
 for(const tag of html.match(/<(input|select|textarea)\b[^>]*>/g)||[]){
  const a=attributes(tag);counts.formFields++;
  ok(a.id&&idSet.has(a.id),current.href+': unnamed form control');
  ok(html.includes('for="'+a.id+'"'),current.href+': missing label for '+a.id);
 }
 const switchTag=(html.match(/<a\b[^>]*data-language-switch[^>]*>/)||[])[0];
 ok(Boolean(switchTag),current.href+': language switch missing');
 if(switchTag){
  const dest=new URL(attributes(switchTag).href,current);
  ok(dest.pathname.includes('/en/')===(lang==='fa'),current.href+': language switch has wrong destination');
  if(category)ok(dest.pathname.endsWith('/products/categories/'+category+'/')||dest.searchParams.get('id')===category,current.href+': category lost on language switch');
 }
 if(page!=='detail'){
  const generated=fs.readFileSync(fileFor(current),'utf8');
  ok(generated.includes(`<html lang="${lang}" dir="${lang==='fa'?'rtl':'ltr'}">`),current.href+': incorrect static lang/dir');
  ok(generated.includes(html),current.href+': generated HTML is stale; rerun node scripts/build.mjs');
 }
}
for(const lang of ['fa','en']){
 for(const page of pages)checkPage(lang,page);
 for(const c of data.categories){checkPage(lang,'detail',c.id);checkPage(lang,'detail',c.id,true);}
}

// Verify RFQ retirement instead of testing a retired public form.
for(const lang of ['fa','en']){
 const prefix=lang==='en'?'en/':'';
 for(const page of pages){const current=new URL(prefix+routes[page],origin);const html=renderUrl(current);ok(!/<a\b[^>]*href="[^"]*request-quote\//i.test(html),current.href+': retired RFQ link');counts.retiredRfqChecks++;}
 const old=fs.readFileSync(path.join(root,prefix,'request-quote/index.html'),'utf8');
 ok(old.includes('url=../contact-us/')&&!old.includes('<form'),lang+': legacy RFQ route not retired');
}
for(const lang of ['ar','tr','zh']){
 const regional=fs.readFileSync(path.join(root,lang,'index.html'),'utf8');
 checkNavigation(regional,lang);
 ok(!/categories\/rail\/|photos\/rail\.|type="search"/.test(regional),lang+': home catalogue regression');
 ok(!/<a\b[^>]*href="[^"]*(?:request-quote\/|#inquiry)/i.test(regional),lang+': public RFQ link');
 counts.retiredRfqChecks++;
}
const depthClient=fs.readFileSync(path.join(root,'assets/depth/home.mjs'),'utf8');
ok(depthClient.includes("const [source,parts]=$$('.spin-source a',panel)"),'360 viewer anchor collection regression');
ok(!depthClient.includes("!$('.af-lookup-rfq')"),'360 viewer must not depend on retired RFQ');


// Exercise the real frame selection and navigation logic, including wraparound.
for(const lang of ['fa','en','ar','tr','zh']){
 function element(){return {children:[],attrs:{},style:{setProperty(){}},classList:{add(){},remove(){}},append(e){this.children.push(e)},prepend(e){this.children.unshift(e)},after(e){this.children.push(e)},setAttribute(k,v){this.attrs[k]=v},removeAttribute(k){delete this.attrs[k]},getAttribute(k){return this.attrs[k]??null},replaceChildren(...e){this.children=e}}}
 const nav=element(),pane=element(),a=element(),parts=element(),parent=element(),prev=element(),next=element(),range=element(),requests=[];
 const context={lang,parent,media:'https://afra.test/assets/',document:{createElement:()=>element()},navigator:{},window:{},matchMedia:()=>({matches:true}),
  setTimeout:()=>0,clearTimeout(){},devicePixelRatio:1,
  Image:class{set src(url){requests.push(url);this.url=url;this.onload?.()}},
  $:(selector)=>selector==='.spin-window'?pane:selector==='.spin-nav'?nav:selector==='.spin-ruler input'?range:element(),
  $$:selector=>selector==='.spin-source a'?[a,parts]:[prev,next]};
 try{
  vm.runInNewContext(depthClient.slice(depthClient.indexOf('function equipment('),depthClient.indexOf('function enhance('))+'\nequipment(parent, !["fa","en"].includes(lang));',context);
  ok(nav.children.length===3&&pane.children.length===1&&a.href.includes('Exterior'),lang+': missing 360 viewer');
  for(const [i,button] of nav.children.entries()){
   button.onclick();
   ok(button.attrs['aria-pressed']==='true'&&pane.children[0].url.includes(['777_05B','320_NA','MD6250'][i]),lang+': equipment model switch '+i);
   const sequence=new Set();
   for(let j=0;j<36;j++){sequence.add(pane.children[0].url);next.onclick()}
   ok(sequence.size===36&&sequence.values().next().value===pane.children[0].url,lang+': 360 frame wrap '+i);
  }
  const doc=fs.readFileSync(path.join(root,lang==='fa'?'':lang,'index.html'),'utf8');
  ok([...doc.matchAll(/data-dest="([^"]+)"/g)].map(m=>m[1]).join(',')==='home,products,markets,news,contact',lang+': quick navigation mismatch');
 }catch(e){failures.push(lang+': equipment viewer threw '+e.message)}
}

if(fs.existsSync(path.join(root,'.pages.yml'))){
 const cms=JSON.parse(fs.readFileSync(path.join(root,'.pages.yml'),'utf8'));
 ok(cms.media.input==='assets/photos', 'CMS image upload directory mismatch');
 const settings=cms.content.find(c=>c.path==='content/site.json');
 ok(settings?.type==='file'&&settings.format==='json','CMS must edit the live JSON content file');
 function checkCmsFields(fields,value,p='CMS'){
  for(const field of fields){
   counts.cmsFields++;
   ok(field.name in value,p+': unknown field '+field.name);
   const v=value[field.name];
   if(field.list){ok(Array.isArray(v),p+'.'+field.name+': list shape mismatch');if(field.fields&&v?.length)checkCmsFields(field.fields,v[0],p+'.'+field.name+'[]');}
   else if(field.fields)checkCmsFields(field.fields,v,p+'.'+field.name);
  }
 }
 if(settings)checkCmsFields(settings.fields,data);
}else failures.push('Pages CMS configuration missing');

const report={checkedAt:new Date().toISOString(),counts,failures,limits:['Structural and mocked client-logic checks only: browser rendering, native form validation, viewport overflow, keyboard behaviour, CMS authentication and external handoff need public browser QA.']};
fs.mkdirSync(path.join(root,'qa'),{recursive:true});
fs.writeFileSync(path.join(root,'qa/static-checks.json'),JSON.stringify(report,null,2)+'\n');
if(failures.length){console.error(JSON.stringify(report,null,2));process.exitCode=1;}else console.log(JSON.stringify(report,null,2));

