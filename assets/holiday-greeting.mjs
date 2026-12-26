const start=Date.parse('2026-12-25T00:00:00+03:30'),end=Date.parse('2027-01-02T00:00:00+03:30');
const copy={
 fa:['کریسمس و سال نو میلادی مبارک','آرزوی موفقیت برای همکاران و شرکای تجاری در سراسر جهان','۲۰۲۷'],
 en:['Merry Christmas & Happy New Year','Wishing our global partners a bright year','2027'],
 ar:['ميلاد مجيد وعام ميلادي سعيد','نتمنى لشركائنا حول العالم عاماً حافلاً بالنجاح','٢٠٢٧'],
 tr:['Mutlu Noeller ve iyi yıllar','Dünyanın dört bir yanındaki iş ortaklarımıza başarılar dileriz','2027'],
 zh:['圣诞快乐，新年快乐！','祝全球合作伙伴新的一年万事顺利','2027']
};
const locale=document.documentElement.lang.toLowerCase().split('-')[0],words=copy[locale];
function mount(){
 if(!words||Date.now()<start||Date.now()>=end){document.getElementById('afra-holiday-greeting')?.remove();return}
 const main=document.querySelector('main');
 if(!main||document.getElementById('afra-holiday-greeting'))return;
 const strip=document.createElement('aside');strip.id='afra-holiday-greeting';strip.setAttribute('aria-label',words[0]);
 const art=document.createElement('span'); art.className='holiday-art'+(locale==='en'?' holiday-santa':'');art.setAttribute('aria-hidden','true');
 const text=document.createElement('span');text.className='holiday-copy';const strong=document.createElement('strong'),sub=document.createElement('span'),year=document.createElement('span');
 year.className='holiday-year';year.textContent=words[2];strong.textContent=words[0];sub.textContent=words[1];text.append(year,strong,sub);
 strip.append(art,text);main.prepend(strip);
}
mount();
if(Date.now()>=start&&Date.now()<end&&words){new MutationObserver(mount).observe(document.body,{childList:true,subtree:true});setTimeout(mount,Math.max(0,end-Date.now()));}
