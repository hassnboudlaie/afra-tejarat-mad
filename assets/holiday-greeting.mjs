const start=Date.parse('2026-12-25T00:00:00+03:30'),end=Date.parse('2027-01-02T00:00:00+03:30');
const copy={
 fa:['کریسمس و سال نو میلادی مبارک','برای همکاران و شرکای تجاری در سراسر جهان'],
 en:['Merry Christmas & Happy New Year','To our business partners around the world'],
 ar:['ميلاد مجيد وعام ميلادي سعيد','إلى شركائنا التجاريين حول العالم'],
 tr:['Mutlu Noeller ve iyi yıllar','Dünyanın dört bir yanındaki iş ortaklarımıza'],
 zh:['圣诞快乐，新年快乐！','致全球商业合作伙伴']
};
const locale=document.documentElement.lang.toLowerCase().split('-')[0], words=copy[locale];
function mount(){
 if(!words||Date.now()<start||Date.now()>=end){document.getElementById('afra-holiday-greeting')?.remove();return}
 const main=document.querySelector('main');
 if(!main||document.getElementById('afra-holiday-greeting'))return;
 const strip=document.createElement('aside');strip.id='afra-holiday-greeting';strip.setAttribute('aria-label',words[0]);
 const star=document.createElement('span');star.className='holiday-star';star.setAttribute('aria-hidden','true');star.textContent='🎄';
 const text=document.createElement('span'),strong=document.createElement('strong'),sub=document.createElement('span');
 strong.textContent=words[0];sub.textContent=words[1];text.append(strong,sub);strip.append(star,text);if(locale==='en'){const santa=document.createElement('span');santa.className='holiday-santa';santa.textContent='🎅';santa.setAttribute('aria-hidden','true');strip.append(santa);}main.prepend(strip);
}
mount();
if(Date.now()>=start&&Date.now()<end&&words){new MutationObserver(mount).observe(document.body,{childList:true,subtree:true});setTimeout(mount,Math.max(0,end-Date.now()));}
