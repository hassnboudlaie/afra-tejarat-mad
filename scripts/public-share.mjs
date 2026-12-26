import fs from 'node:fs';
import path from 'node:path';
// Explicit static allowlist. No forms, contact, search, dynamic URLs, or general home/catalog.
export function isPublicShareRoute(relative){
 const p=relative.replace(/^(en|ar|tr|zh)\//,'');
 return /^(?:products\/(?:mahle-2294100|epiroc|caterpillar|komatsu|smartroc-d65|categories\/(?:mining|heavy-equipment|industrial|piping|chemicals|refractories|rail|mahle|special))|about(?:\/(?:ghadar-boudaghi|hasan-boudlaie))?|news\/(?:iapex-tehran-2026|tehran-advertising-export-exhibition-1405|guides\/(?:smartroc-d65-parts|exhibitions-industrial-export)))\/$/.test(p);
}
export function attachPublicShares(dir,urls,origin){
 const routes=[];
 for(const url of urls){
  if(!url.startsWith(origin))continue;
  const relative=url.slice(origin.length);
  if(!isPublicShareRoute(relative))continue;
  const file=path.join(dir,relative,'index.html'),root='../'.repeat(relative.split('/').filter(Boolean).length);
  let html=fs.readFileSync(file,'utf8');
  if(!html.includes('assets/article-share.css'))html=html.replace('</head>',`<link rel="stylesheet" href="${root}assets/article-share.css?v=2"></head>`);
  if(!html.includes('assets/article-share.mjs'))html=html.replace('</body>',`<script type="module" src="${root}assets/article-share.mjs?v=2"></script></body>`);
  fs.writeFileSync(file,html);routes.push(relative);
 }
 return routes;
}
