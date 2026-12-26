import fs from 'node:fs';
import path from 'node:path';
// Seasonal imagery is only fetched when the approved greeting is in date, not after expiry.
export function attachHolidayPreloads(dir){
 const files=[];
 for(const locale of ['fa','en','ar','tr','zh']){
  const relative=(locale==='fa'?'':locale+'/')+'index.html',file=path.join(dir,relative),root=locale==='fa'?'./':'../';
  const base=locale==='en'?'afra-christmas-santa-2026':'afra-christmas-2026';let s=fs.readFileSync(file,'utf8');
  if(!s.includes('holiday-greeting.mjs'))throw Error('Missing holiday module on home '+relative);
  // Reserve only the measured seasonal banner geometry before first paint. Fail closed if its module does not mount.
  // FA/EN alone had delayed mobile artwork LCP; other locales do not preload and desktop uses the prior scheduling.
  const preload=['fa','en'].includes(locale)?`if(matchMedia('(max-width:767px)').matches){const l=document.createElement('link');l.rel='preload';l.as='image';l.media='(max-width:767px)';l.href='${root}assets/photos/${base}-mobile.webp';l.fetchPriority='high';document.head.append(l)}`:'';
  const code=`<script id="afra-holiday-preload">(()=>{const n=Date.now(),end=Date.parse('2027-01-02T00:00:00+03:30');if(n<Date.parse('2026-12-25T00:00:00+03:30')||n>=end)return;const h=document.documentElement;if(matchMedia('(min-width:768px)').matches){h.dataset.afraHolidayActive='true';setTimeout(()=>{if(!document.getElementById('afra-holiday-greeting'))delete h.dataset.afraHolidayActive},10000);setTimeout(()=>{delete h.dataset.afraHolidayActive},Math.max(0,end-n))}${preload}})()</script>`;
  s=s.replace(/<script id="afra-holiday-preload">.*?<\/script>/,'').replace(/(<meta name="viewport"[^>]+>)/,'$1'+code);
  // Avoid replacement-group ambiguity when the exact numeric version follows a digit.
  s=s.replace(/assets\/holiday-greeting\.css\?v=\d+/,'assets/holiday-greeting.css?v=4');
  if(!s.includes('holiday-greeting.css?v=4')||!s.includes('id="afra-holiday-preload"'))throw Error('Seasonal preload failed '+relative);fs.writeFileSync(file,s);files.push(relative);
 }
 return files;
}
