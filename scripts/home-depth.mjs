import fs from 'node:fs';
import path from 'node:path';

// Reserve the final layout while the CMS loads. Static markup and all links also work without JS.
export function attachHomeDepth(dir) {
 for(const locale of ['','en','ar','zh','tr']){
  const file=path.join(dir,locale,'index.html'),root=locale?'../':'./';
  const original=fs.readFileSync(file,'utf8');
  if(original.includes('assets/depth/home.mjs'))continue;
  if(!original.includes('</head>')||!original.includes('</body>'))throw Error('Missing homepage markup in '+file);
  const links='<link rel="stylesheet" href="'+root+'assets/depth/afra.css?v=20261228-6"><link rel="modulepreload" href="'+root+'assets/depth/stage.mjs">';
  const early='<script>if(window.IntersectionObserver&&window.ResizeObserver)document.documentElement.dataset.view="depth"</script>';
  const boot='<script type="module" src="'+root+'assets/depth/home.mjs?v=20261228-6"></script>';
  fs.writeFileSync(file,original.replace('</head>',links+early+'</head>').replace('</body>',boot+'</body>'));
 }
}
