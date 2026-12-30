{
const $=(s,g=document)=>g.querySelector(s), $$=(s,g=document)=>[...g.querySelectorAll(s)];
const CT=window.CONG_TY, KN=CT.ketNoi||{}, so=CT.dienThoai[0], tel=so.replace(/\D/g,'');
const kho=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
/* ---- Đo lường và quảng cáo: chỉ nạp mã khi đã khai trong ket-noi.json VÀ khách bấm Đồng ý ---- */
const coDo=KN.googleAnalytics||KN.googleAds||KN.metaPixel||KN.tiktokPixel; let daNap=false;
const them_=u=>{const s=document.createElement('script');s.async=true;s.src=u;document.head.append(s)};
const nap=()=>{ if(daNap||!coDo)return; daNap=true;
  const g=KN.googleAnalytics||KN.googleAds;
  if(g){window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
    gtag('consent','default',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'});
    gtag('js',new Date());[KN.googleAnalytics,KN.googleAds].filter(Boolean).forEach(i=>gtag('config',i));them_('https://www.googletagmanager.com/gtag/js?id='+g)}
  if(KN.metaPixel){const n=window.fbq=window._fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};n.push=n;n.loaded=true;n.version='2.0';n.queue=[];
    them_('https://connect.facebook.net/en_US/fbevents.js');fbq('init',KN.metaPixel);fbq('track','PageView')}
  if(KN.tiktokPixel){const w=window,t='ttq';w.TiktokAnalyticsObject=t;const q=w[t]=w[t]||[];q.methods=['page','track','identify','instances','debug','on','off','once','ready','alias','group','enableCookie','disableCookie'];
    q.setAndDefer=(o,m)=>{o[m]=function(){o.push([m].concat([].slice.call(arguments)))}};q.methods.forEach(m=>q.setAndDefer(q,m));
    const r='https://analytics.tiktok.com/i18n/pixel/events.js',i=KN.tiktokPixel;q._i={[i]:[]};q._i[i]._u=r;q._t={[i]:+new Date};q._o={[i]:{}};them_(r+'?sdkid='+i+'&lib='+t);q.page()}};
const do_=(ten)=>{ if(!daNap)return; const phieu=ten==='gui_phieu';
  if(window.gtag){gtag('event',phieu?'generate_lead':ten);const n=phieu?KN.nhanGuiPhieu:ten==='goi_dien'?KN.nhanGoiDien:'';if(n)gtag('event','conversion',{send_to:n})}
  if(window.fbq)fbq('track',phieu?'Lead':'Contact'); if(window.ttq)ttq.track(phieu?'SubmitForm':'Contact')};
const hop=$('#dongy');
if(hop&&coDo){const chon=kho('do-luong'); if(chon==='co')nap(); else if(chon!=='khong')hop.hidden=false;
  hop.onclick=e=>{const b=e.target.closest('button');if(!b)return;const cu=kho('do-luong');kho('do-luong',b.value);hop.hidden=true;if(b.value==='co')nap();else if(cu==='co')location.reload()};
  $$('.tuychon').forEach(b=>{b.hidden=false;b.onclick=()=>hop.hidden=false})}
/* Nguồn khách: ghi theo phiên, chỉ gửi đi cùng phiếu */
const nguon=()=>{const q=new URLSearchParams(location.search),k=['utm_source','utm_medium','utm_campaign','utm_term','utm_content','gclid','fbclid','ttclid'].filter(x=>q.get(x)).map(x=>x+'='+q.get(x).slice(0,120)).join(' ');
  try{if(k)sessionStorage.setItem('nguon',k);return sessionStorage.getItem('nguon')||'vào thẳng'}catch(e){return k||'vào thẳng'}}; nguon();
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="tel:"],a[href^="sms:"],a[href*="zalo.me"]');if(a)do_(a.href.startsWith('tel')?'goi_dien':a.href.startsWith('sms')?'nhan_tin':'zalo')});
/* Menu */
const mo=$('.mo'), nav=$('#menu');
if(mo){mo.onclick=()=>{mo.setAttribute('aria-expanded',nav.classList.toggle('hien'))}; nav.onclick=()=>{nav.classList.remove('hien');mo.setAttribute('aria-expanded',false)};}
/* ---- Phiếu báo giá ---- */
const KEY='phieu', DV=['dv','tu','den'], O=['ten','sdt','dv','xe','nang','tu','den','ngay','lau','ghi'];
const doc=()=>{try{return JSON.parse(sessionStorage.getItem(KEY))||{}}catch(e){return window.__p||{}}};
const ghi=d=>{window.__p=d;try{sessionStorage.setItem(KEY,JSON.stringify(d))}catch(e){}};
const luu=o=>{ghi({...doc(),...o});$$('.phieuform').forEach(dien)};
const lay=f=>{const d={};for(const k of O)d[k]=(f.elements[k]?.value||'').trim();d.them=$$('[name=them]:checked',f).map(c=>c.value);return d};
const dien=f=>{const d=doc();for(const k of O){const e=f.elements[k];if(e&&d[k])e.value=d[k]}if(d.them)$$('[name=them]',f).forEach(c=>c.checked=d.them.includes(c.value));viet(f)};
const viet=f=>{const g=lay(f);
  const d=[['Tên',g.ten],['Điện thoại',g.sdt],['Dịch vụ',g.dv],['Xe',g.xe],['Khối lượng',g.nang],['Lấy tại',g.tu],['Giao tại',g.den],['Ngày',g.ngay.split('-').reverse().join('/')],['Tầng lầu',g.lau],['Cần thêm',g.them.join(', ')],['Ghi chú',g.ghi]].filter(x=>x[1]);
  const t='Chào '+CT.ngan+', xin báo giá:\n'+d.map(x=>x[0]+': '+x[1]).join('\n'), p=f.closest('.bg'); $('pre',p).textContent=t;
  $('.sms',p).href='sms:'+tel+'?&body='+encodeURIComponent(t);
  $('.thu',p).href='mailto:'+CT.email+'?subject='+encodeURIComponent('Xin báo giá vận chuyển')+'&body='+encodeURIComponent(t);const dd=$('.duongdi',f);dd.hidden=!(g.tu&&g.den);$('a',dd).href='https://www.google.com/maps/dir/?api=1&travelmode=driving&origin='+encodeURIComponent(g.tu)+'&destination='+encodeURIComponent(g.den);return t};
$$('.phieuform').forEach(f=>{dien(f);
  f.addEventListener('input',()=>{ghi(lay(f));viet(f)});
  const p=f.closest('.bg'),nut=$('.chep',p),bao=$('.bao',f);
  nut.onclick=async()=>{const t=viet(f);try{await navigator.clipboard.writeText(t);nut.textContent='Đã chép'}catch(e){const r=document.createRange();r.selectNodeContents($('pre',p));const s=getSelection();s.removeAllRanges();s.addRange(r);nut.textContent='Đã chọn chữ'}setTimeout(()=>nut.textContent='Chép nội dung',2500)};
  f.onsubmit=async e=>{e.preventDefault();if(!KN.nhanPhieu)return;const g=lay(f),s=g.sdt.replace(/\D/g,''),b=$('.gui',f);
    if(!/^(0|84)\d{9}$/.test(s)){bao.textContent='Số điện thoại cần đủ 10 số, ví dụ 0912 345 678.';f.elements.sdt.focus();return}
    if(!f.elements.dongy.checked){bao.textContent='Anh chị đánh dấu đồng ý để '+CT.ngan+' được gọi lại.';return}
    b.disabled=true;b.textContent='Đang gửi';
    try{const r=await fetch(KN.nhanPhieu,{method:'POST',body:JSON.stringify({...g,sdt:s,dongY:true,web2:f.elements.web2.value,nguon:nguon(),trang:location.pathname})});if(!(await r.json()).ok)throw 0;
      bao.textContent='Đã nhận phiếu. '+CT.ngan+' sẽ gọi lại số '+g.sdt+'.';do_('gui_phieu');b.textContent='Đã gửi'}
    catch(x){bao.textContent='Chưa gửi được. Anh chị gọi '+so+' hoặc bấm Gửi tin nhắn SMS.';b.disabled=false;b.textContent='Gửi yêu cầu'}}});
const nhanh=$('#nhanh');if(nhanh){const d0=doc();for(const k of DV)if(d0[k])nhanh.elements[k].value=d0[k];const giu=()=>{const o={};for(const k of DV)o[k]=nhanh.elements[k].value;luu(o)};nhanh.oninput=giu;nhanh.onsubmit=e=>{e.preventDefault();giu();window.DI(nhanh.dataset.di)}}
$$('[data-dv]').forEach(a=>a.addEventListener('click',()=>luu({dv:a.dataset.dv})));
$$('[data-xe]').forEach(a=>a.addEventListener('click',()=>luu({xe:a.dataset.xe})));
/* ---- Gợi ý địa chỉ bằng Google Maps: chỉ nạp khi khách chạm vào ô địa chỉ ---- */
if(CT.thu){const f=$('#nhapkhoa');if(f){f.onsubmit=e=>{e.preventDefault();const k=f.khoa.value.trim(),b=$('.bao',f);if(!/^[\w-]{20,}$/.test(k)){b.textContent='Khóa chưa đúng. Khóa của Google là một dãy chữ và số liền nhau.';return}try{localStorage.khoaMaps=k;location.href=f.dataset.ve}catch(x){b.textContent='Trình duyệt đang chặn lưu dữ liệu. Anh chị tắt chế độ ẩn danh rồi thử lại.'}};
  $('.xoa',f).onclick=()=>{try{localStorage.removeItem('khoaMaps')}catch(x){}f.khoa.value='';$('.bao',f).textContent='Đã xóa khóa khỏi máy này.'}}
  try{KN.googleMaps=KN.googleMaps||localStorage.khoaMaps||''}catch(x){}}
if(KN.googleMaps){let G=null,hong=false;const loiThu=t=>{if(CT.thu&&!$('#loithu')){const p=document.createElement('p');p.id='loithu';p.setAttribute('role','alert');p.textContent='Bản chạy thử: Google chưa trả địa chỉ. '+t;document.body.append(p)}};
  window.gm_authFailure=()=>{hong=true;loiThu('Khóa sai hoặc chưa được phép.')};
  const tai=()=>G=G||new Promise((ok,loi)=>{window.__gmap=()=>google.maps.importLibrary('places').then(ok,loi);const s=document.createElement('script');s.async=true;s.onerror=loi;
    s.src='https://maps.googleapis.com/maps/api/js?key='+encodeURIComponent(KN.googleMaps)+'&v=weekly&language=vi&region=VN&loading=async&callback=__gmap';document.head.append(s)}).catch(()=>{hong=true;loiThu('Không tải được Google Maps.')});
  $$('#nhanh input,.phieuform [name=tu],.phieuform [name=den]').forEach((o,stt)=>{
    const hopo=document.createElement('span'),ds=document.createElement('span'),id='goiy'+stt;hopo.className='dc';ds.className='goiy';ds.hidden=true;o.before(hopo);hopo.append(o,ds);
    const ul=document.createElement('span');ul.id=id;ul.setAttribute('role','listbox');ul.setAttribute('aria-label','Địa chỉ gợi ý');const ghiG=document.createElement('span');ghiG.className='ghi';ghiG.setAttribute('role','img');ghiG.setAttribute('aria-label','Google Maps');ds.append(ul,ghiG);
    for(const [k,v] of Object.entries({role:'combobox','aria-autocomplete':'list','aria-expanded':'false','aria-controls':id,autocomplete:'off'}))o.setAttribute(k,v);
    let phien=null,hen=0,lan=0,kq=[],i=-1;
    const dong=()=>{ds.hidden=true;i=-1;o.setAttribute('aria-expanded','false');o.removeAttribute('aria-activedescendant')};
    const chon=n=>{const p=kq[n];if(!p)return;lan++;clearTimeout(hen);o.value=p.text.text;phien=null;dong();o.dataset.chon=1;o.dispatchEvent(new Event('input',{bubbles:true}))};
    const toi=n=>{i=n;[...ul.children].forEach((c,j)=>{c.setAttribute('aria-selected',j===i);if(j===i)o.setAttribute('aria-activedescendant',c.id)})};
    const tim=async()=>{const t=o.value.trim(),l=++lan;if(t.length<3||hong)return dong();
      try{const P=await tai();if(!P||l!==lan)return;phien=phien||new P.AutocompleteSessionToken();
        const r={input:t,includedRegionCodes:['vn'],language:'vi',region:'vn',sessionToken:phien};if(CT.toaDo)r.locationBias={center:{lat:CT.toaDo[0],lng:CT.toaDo[1]},radius:50000};
        const {suggestions}=await P.AutocompleteSuggestion.fetchAutocompleteSuggestions(r);if(l!==lan||document.activeElement!==o)return;
        kq=suggestions.map(x=>x.placePrediction).filter(Boolean).slice(0,5);if(!kq.length)return dong();
        ul.replaceChildren(...kq.map((p,n)=>{const e=document.createElement('span'),b=document.createElement('b'),s=document.createElement('small');e.id=id+'-'+n;e.setAttribute('role','option');b.textContent=p.mainText?p.mainText.text:p.text.text;s.textContent=p.secondaryText?p.secondaryText.text:'';e.append(b,s);
          e.onpointerdown=v=>v.preventDefault();e.onclick=v=>{v.preventDefault();chon(n)};return e}));
        i=-1;ds.hidden=false;o.setAttribute('aria-expanded','true');const cao=window.visualViewport?visualViewport.height:innerHeight,du=ds.getBoundingClientRect().bottom+(innerWidth<=760&&cao>innerHeight-120?84:12)-cao;if(du>0)scrollBy({top:Math.min(du,Math.max(0,o.getBoundingClientRect().top-120)),behavior:'smooth'})}catch(x){dong();loiThu(String(x&&x.message||x).slice(0,220))}};
    o.addEventListener('focus',tai,{once:true});
    o.addEventListener('input',()=>{if(o.dataset.chon){delete o.dataset.chon;return}clearTimeout(hen);hen=setTimeout(tim,350)});
    o.addEventListener('blur',()=>{lan++;clearTimeout(hen);dong()});
    o.addEventListener('keydown',e=>{if(ds.hidden)return;const n=kq.length;if(e.key==='ArrowDown'){e.preventDefault();toi((i+1)%n)}else if(e.key==='ArrowUp'){e.preventDefault();toi((i-1+n)%n)}else if(e.key==='Enter'&&i>=0){e.preventDefault();chon(i)}else if(e.key==='Escape'){lan++;dong()}})})}
/* ---- Tính xe theo đồ ---- */
$$('.tinh').forEach(T=>{const {mon,mau,xe}=JSON.parse($('script',T).textContent);let n=[...mau[1][1]];
  const vn=(x,k=1)=>x.toLocaleString('vi-VN',{maximumFractionDigits:k});
  const ve=()=>{let v=0,kg=0;n.forEach((c,i)=>{v+=c*mon[i][1];kg+=c*mon[i][2]});
    $$('.mon output',T).forEach((o,i)=>{o.textContent=n[i];o.closest('li').classList.toggle('co',n[i]>0)});
    $$('.mau button',T).forEach((b,i)=>b.setAttribute('aria-pressed',mau[i][1].every((c,j)=>c===n[j])));
    let i=xe.findIndex(x=>x.v*.85>=v&&x.kg>=kg),ch=1;if(i<0){i=xe.length-1;ch=Math.ceil(Math.max(v/(xe[i].v*.85),kg/xe[i].kg))}
    const x=xe[i],pc=Math.min(100,Math.max(v/(x.v*ch),kg/(x.kg*ch))*100);
    $$('.txe',T).forEach((s,j)=>{s.hidden=j!==i;const r=$('.day',s);if(r)r.style.transform='scaleX('+Math.min(1,v/(x.v*ch))+')'});
    $('.kq',T).textContent=v?(ch>1?ch+' chuyến xe '+x.ten:'Xe '+x.ten):'Chọn đồ để xem xe';
    $('.sl',T).textContent=v?vn(v)+' m³, khoảng '+vn(kg,0)+' kg. Dùng chừng '+vn(pc,0)+'% sức chở.':'';
    T.kq={xe:v?x.ten:'Nhờ tư vấn',nang:v?'khoảng '+vn(kg,0)+' kg, '+vn(v)+' m³':'',ghi:n.map((c,i)=>c?c+' '+mon[i][0].toLowerCase():'').filter(Boolean).join(', ')}};
  $('.mau',T).onclick=e=>{const b=e.target.closest('button');if(b){n=[...mau[$$('.mau button',T).indexOf(b)][1]];ve()}};
  $('.mon',T).onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=$$('.mon li',T).indexOf(b.closest('li')),d=i===mon.length-1?5:1;n[i]=Math.max(0,Math.min(200,n[i]+(b.value==='+'?d:-d)));ve()};
  $('.lay',T).addEventListener('click',()=>luu(T.kq));ve()});
}
document.querySelectorAll('[data-cuon]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();[...document.querySelectorAll('.phieusec')].find(x=>x.offsetParent).scrollIntoView({behavior:'smooth'})}));
