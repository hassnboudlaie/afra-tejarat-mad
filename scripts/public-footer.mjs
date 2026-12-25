import {esc} from '../assets/site-render.mjs';
// Shared public contact band, preserving the already-approved visible contacts.
export function publicFooter({root,home,lang,klass,links=[],id=''}) {
 const address=lang==='fa'?'تهران، خیابان ستارخان، پاتریس، پلاک ۷، واحد ۱۰':'Unit 10, No. 7, Patris, Sattarkhan Ave., Tehran, Iran';
 const phone=['+98 21 6693 2283','+98 21 6693 0277','+98 912 199 7146'];
 return `<footer${id?` id="${esc(id)}"`:''} class="${esc(klass)} af-contact-band"><div class="af-band-inner"><a href="${esc(home)}"><img src="${esc(root)}assets/brand/afra-logo-industrial.svg" alt="Afra Tejarat Mad" width="220" height="78"></a><div class="footer-contact"><a href="mailto:info@aframad.com" dir="ltr">info@aframad.com</a>${phone.map(n=>`<a href="tel:${n.replace(/ /g,'')}" dir="ltr">${n}</a>`).join('')}<p>${address}</p></div>${links.length?`<div class="af-band-links">${links.map(([href,label])=>`<a href="${esc(href)}">${esc(label)}</a>`).join('')}</div>`:''}</div></footer>`;
}
