import fs from 'node:fs';
import path from 'node:path';

// Reserve the final layout while the CMS loads. Static markup and all links also work without JS.
export function attachHomeDepth(dir) {
 for(const locale of ['','en','ar','zh','tr']){
  const file=path.join(dir,locale,'index.html'),root=locale?'../':'./';
  const original=fs.readFileSync(file,'utf8');
  if(original.includes('assets/depth/home.mjs'))continue;
  if(!original.includes('</head>')||!original.includes('</body>'))throw Error('Missing homepage markup in '+file);
  const links='<link rel="stylesheet" href="'+root+'assets/depth/afra.css?v=20261231-1"><link rel="stylesheet" href="'+root+'assets/depth/showroom.css?v=20270101-customer1"><link rel="stylesheet" href="'+root+'assets/depth/afra-premium.css?v=20270101-p2"><link rel="modulepreload" href="'+root+'assets/depth/stage.mjs">';
  const early=locale===''||locale==='en'?'<link rel="preload" as="image" fetchpriority="high" href="https://s7d2.scene7.com/is/image/Caterpillar/777_05B_Off-Highway_Truck_High_14?wid=800&amp;fmt=jpg&amp;qlt=92">':'';
  const boot='<script type="module" src="'+root+'assets/depth/home.mjs?v=20270101-premium1"></script><script type="module" src="'+root+'assets/depth/afra-premium.mjs?v=20270101-p2"></script>';
  fs.writeFileSync(file,original.replace('holiday-greeting.mjs?v=3','holiday-greeting.mjs?v=4').replace('</head>',links+early+'</head>').replace('</body>',boot+'</body>'));
 }
}
