// Contoh paket. Harga per orang dari titik kumpul, dalam rupiah.
const packages = [
  ['labuan-bajo','2027-05-14',4950000,'Bandara Komodo','Kapal ke Kelor, senja di laut, dan jalur berbukit di Padar.','Perahu antarpulau dan alat snorkeling'],
  ['jepang','2027-04-03',11900000,'Stasiun Kyoto','Pagi di gerbang torii, siang mencicipi matcha, malam menyusuri Gion.','Kereta lokal ke Arashiyama dan Uji'],
  ['thailand','2027-03-19',4600000,'Ao Nang','Menyeberang dengan perahu ekor panjang menuju teluk-teluk Krabi.','Perahu ke Railay dan Hong Island'],
  ['vietnam','2027-04-14',6700000,'Old Quarter, Hanoi','Dari kedai kopi telur di Hanoi sampai pagi berkabut di Ha Long.','Kapal dan sesi kayak berpemandu'],
  ['ubud','2027-06-11',3250000,'Pusat Ubud','Susuri teras sawah, racik bumbu Bali, lalu singgah di desa perajin.','Kelas memasak dan lokakarya kerajinan'],
  ['bromo','2027-07-16',2150000,'Stasiun Malang','Bangun sebelum fajar untuk melihat cahaya pertama di atas kaldera.','Jeep untuk tur matahari terbit'],
  ['magelang','2027-08-06',2450000,'Stasiun Yogyakarta','Jalan pagi di antara bukit dan belajar membentuk tanah liat di desa.','Lokakarya gerabah dan tiket kawasan candi'],
  ['lombok','2027-06-18',3650000,'Kuta Mandalika','Belajar menaklukkan ombak pertama dan berburu senja di Merese.','Kelas selancar dan sewa papan'],
  ['korea-selatan','2027-10-12',10500000,'Stasiun Hongik University','Dari halaman istana ke kedai pasar dan piknik di tepi Sungai Han.','Tiket istana dan piknik bersama'],
  ['turki','2027-09-10',12900000,'Sultanahmet','Seberangi dua benua dengan feri dan jelajahi pasar rempah Istanbul.','Feri dan tur kapal Bosporus']
].map(([slug,date,price,meet,story,extra],id)=>({...trips[id],slug,date,price,meet,story,extra}))

const invite = select('#invite')
const catalog = select('#catalog')
const catalogTitle = document.title
const logo = select('.brand').innerHTML
const money = amount => 'Rp'+amount.toLocaleString('id-ID')
const formatDate = date => date.toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'})
const themes=[["Senja di Padar", "musik/00.mp3"], ["Embun di Gion", "musik/01.mp3"], ["Ombak Railay", "musik/02.mp3"], ["Kabut Ha Long", "musik/03.mp3"], ["Pagi Ubud", "musik/04.mp3"], ["Fajar Bromo", "musik/05.mp3"], ["Batu dan Cahaya", "musik/06.mp3"], ["Angin Merese", "musik/07.mp3"], ["Neon Hongdae", "musik/08.mp3"], ["Feri Bosporus", "musik/09.mp3"]]
let timer,music,manualPause=false,detachMusic
function stopEffects(){
 clearInterval(timer)
 detachMusic?.()
 music?.pause()
 music=null
}
function startTheme(t){
 const button=select('#music')
 const player=music=new Audio(themes[t.id][1])
 player.loop=true
 player.volume=.55
 const sync=()=>{
   if(player!==music)return
   button.textContent=player.paused?'♫ Putar musik':'Ⅱ Jeda musik'
   button.setAttribute('aria-pressed',String(!player.paused))
 }
 const events=['click','keydown','touchend']
 const retry=e=>{
   if(manualPause||player!==music||!player.paused||e.target.closest?.('#music')||e.repeat)return
   play()
 }
 detachMusic=()=>events.forEach(name=>document.removeEventListener(name,retry,true))
 function play(){
   player.play().catch(err=>{
     if(player!==music||err.name==='AbortError')return
     sync()
     if(err.name!=='NotAllowedError')button.textContent='Coba lagi'
   })
 }
 player.onplaying=()=>{if(player===music){detachMusic();sync()}}
 player.onpause=sync
 button.onclick=()=>{
   detachMusic()
   manualPause=!player.paused
   if(manualPause)player.pause()
   else play()
   sync()
 }
 if(!manualPause){
   events.forEach(name=>document.addEventListener(name,retry,true))
   play()
 }
}
const routes=[
  ['Kelor','Padar','Pink Beach'],['Gion','Arashiyama','Uji'],['Ao Nang','Railay','Hong Island'],
  ['Old Quarter','Hoan Kiem','Ha Long'],['Tegallalang','Mas','Campuhan'],
  ['Malang','Penanjakan','Laut Pasir'],['Candirejo','Borobudur','Setumbu'],
  ['Merese','Selong Belanak','Sade'],['Hongdae','Insadong','Han'],['Sultanahmet','Kadıköy','Balat']
]
const greetings=[
 'Bawa sandal dan baju renang. Kita akan menyusuri pulau-pulau kecil di Flores.',
 'Mau jalan pagi di antara gerbang torii, lalu duduk bareng sambil minum matcha di Uji?',
 'Siapkan satu pagi untuk naik perahu ke Railay. Kita cari pantai favoritmu di Krabi.',
 'Kita mulai dengan secangkir kopi telur di Hanoi. Lalu, bagaimana kalau mendayung kayak di Ha Long?',
 'Yuk, belajar meracik bumbu Bali dan makan siang bareng dari hasil masakan kita sendiri.',
 'Bawa jaket hangat, ya. Kita berangkat saat masih gelap untuk melihat matahari terbit di Penanjakan.',
 'Kita punya waktu untuk jalan pagi di Borobudur dan bikin gerabah sendiri di desa.',
 'Mau belajar selancar bareng? Kita mulai di Selong Belanak, lalu mampir ke desa penenun.',
 'Sisakan ruang untuk jajanan pasar. Kita berburu camilan di Gwangjang dan piknik di tepi Sungai Han.',
 'Yuk, naik feri ke Kadıköy dan cari sarapan favorit kita di sisi Asia Istanbul.'
]
function renderInvitation(t){
  const departure=new Date(t.date+'T00:00:00+07:00')
  const start=new Date(t.date+'T12:00:00')
  const end=new Date(start)
  end.setDate(start.getDate()+t.days.length-1)
  const dates=formatDate(start)+' – '+formatDate(end)
  const photos=[t.image]
  if(t.slug!=='lombok') photos.push('images/'+t.id+'-0.webp','images/'+t.id+'-1.webp')
  const params=new URLSearchParams(location.hash.split('?')[1]||location.search)
  const guest=(params.get('to')||'').trim().slice(0,60)
  document.title=t.city+' • Undangan Ransel'
  invite.innerHTML=`
    <div class="scene">
      <header><a class="brand" href="#home">${logo}</a><button title="${themes[t.id][0]}" id="music" aria-pressed="false">♫ Putar musik</button><a href="#trips">Semua trip ↗</a></header>
      <section class="bloom">
        <div class="hello">
          <div class="guestline">Hai <strong id="guest"></strong>, yuk ke</div>
          <h1 class="${t.city.length>8?'long':t.city.length>6?'mid':''}">${t.city}</h1>
          <div class="route">${pin} ${t.country} <span>•</span> ${routes[t.id].join(' · ')}</div>
        </div>
        <div class="vista">
          <div class="arch"><img id="mainPhoto" src="${t.image}" alt="${t.city}"></div>
          ${photos.length>1?`<button id="swap" aria-label="Ganti foto destinasi"><img src="${photos.at(-1)}" alt=""><span>↻</span></button>`:''}
          <div class="buddy" aria-hidden="true">${logo.slice(0,logo.indexOf('</svg>')+6)}</div>
          <svg class="rays" viewBox="0 0 90 84" aria-hidden="true"><path d="M17 56Q9 46 5 35M32 44 31 9M49 49 75 20"/></svg>
        </div>
        <div class="info">
          <p>${greetings[t.id]}</p>
          <div class="when"><strong>${t.days.length} hari, ${t.days.length-1} malam</strong><span>${dates}</span></div>
          <div class="decision"><button class="primary" id="open">Eksplor Keseruan <span>↓</span></button>
          <div class="price"><small>Harga contoh / orang</small><b>${money(t.price)}</b></div></div>
          <button class="personalize">Buat undangan personal</button><div style="font-size:13px;margin:4px 0;color:#563f60">♫ Tema perjalanan · ${themes[t.id][0]}</div>
        </div>
      </section>
      <svg class="wave" viewBox="0 0 1440 75" preserveAspectRatio="none" aria-hidden="true"><path d="M0 22 Q180 86 415 40 T920 33 T1440 7 V76H0Z"/></svg>
    </div>
    <div id="inside">
      <div class="journal">
        <div class="chapter">Selangkah lagi ke</div>
        <h2>${t.city}</h2>
        <div id="clock"></div>
      </div>
      <div class="spread">
        <section><small>${t.country} / ${dates}</small><h2>Rute harian</h2>
        ${t.days.map((day,i)=>`<details ${i===0?'open':''}><summary><span>0${i+1}</span> Hari ${i+1} · ${formatDate(new Date(start.getTime()+i*86400000))}</summary><p>${day}</p></details>`).join('')}
        <button id="print">Cetak / simpan booklet PDF ↗</button></section>
        <aside>
          <div class="gallery"><img id="picture" alt="Pemandangan ${t.city}" src="${photos[1]||t.image}">
          ${photos.length>1?'<button id="photo">Foto berikutnya →</button>':''}</div>
          <small>TITIK KUMPUL</small><h3>${t.meet}</h3>
          <p>Penginapan · Hotel bintang 3, sekamar berdua</p>
          <p>Transportasi · Berangkat mandiri ke titik kumpul</p>
        </aside>
      </div>
      <section class="cost">
        <div><small>SIMULASI HARGA PER ORANG</small><h2>${money(t.price)}</h2>
        <p>Contoh promo grup · Hemat 5% untuk 4 orang atau lebih.</p></div>
        <div><b>Termasuk</b><p>Hotel ${t.days.length-1} malam, sarapan, transportasi lokal, dan pendamping. ${t.extra}.</p>
        <b>Di luar paket</b><p>Tiket pulang-pergi ke kota tujuan, visa bila perlu, asuransi, pengeluaran pribadi, serta makan siang dan malam.</p></div>
        <form id="request"><label>Jumlah peserta <input id="pax" type="number" min="1" max="12" value="1" required></label>
        <output id="total"></output><button class="primary">Siapkan pesan WhatsApp ↗</button>
        <p>Harga dan jadwal contoh. Draf bisa ditinjau sebelum dibagikan. Pemesanan belum dibuka.</p></form>
      </section>
    </div>`
  select('#guest').textContent=guest||'teman Ransel'
  let frame=0
  if(select('#swap')) select('#swap').onclick=()=>{
    frame=(frame+photos.length-1)%photos.length
    select('#mainPhoto').src=photos[frame]
    select('#swap img').src=photos[(frame+photos.length-1)%photos.length]
  }
  const countdown=()=>{
    const minutes=Math.floor((departure-Date.now())/60000)
    select('#clock').textContent=minutes>0?Math.floor(minutes/1440)+' hari · '+Math.floor(minutes/60)%24+' jam · '+minutes%60+' menit lagi':'Tanggal contoh sudah tiba'
  }
  countdown()
  timer=setInterval(countdown,30000)
  startTheme(t)
  select('.personalize').onclick=()=>personalize(t,guest)
  select('#open').onclick=()=>{
    select('#inside').scrollIntoView()
  }
  let position=photos.length>1?1:0
  if(select('#photo')) select('#photo').onclick=()=>{
    position=(position+1)%photos.length
    select('#picture').src=photos[position]
  }
  select('#print').onclick=()=>window.print()
  const pax=select('#pax')
  function total(){
    const count=pax.valueAsNumber
    const sum=t.price*count*(count>=4?.95:1)
    select('#total').textContent=pax.validity.valid?'Total '+money(sum)+(count>=4?' (hemat 5%)':''):'Pilih 1–12 peserta'
    return sum
  }
  total()
  pax.oninput=total
  select('#request').onsubmit=event=>{
    event.preventDefault()
    const message=`Halo Ransel, saya tertarik trip ${t.city} untuk ${pax.value} orang. Saya lihat contoh jadwal ${dates} dengan estimasi total ${money(total())}. Boleh minta tanggal dan harga resminya?`
    content.innerHTML='<div class="panel"><h2 id="heading">Draf WhatsApp</h2><p></p><a class="primary" target="_blank" rel="noopener">Pilih kontak di WhatsApp ↗</a></div>'
    content.querySelector('p').textContent=message
    content.querySelector('a').href='https://wa.me/?text='+encodeURIComponent(message)
    dialog.showModal()
  }
}
function personalize(t,guest){
  content.innerHTML=`<form class="panel" id="make"><h2 id="heading">Undangan personal</h2>
    <label>Nama tamu<input name="guest" maxlength="60" required placeholder="Contoh Kevin"></label>
    <button class="primary">Lihat sampul</button>
    <button id="share" type="button"></button><p id="feedback" aria-live="polite"></p></form>`
  const name=select('#make').elements.guest
  name.value=guest
  const hash=()=> 'trip/'+t.slug+'?to='+encodeURIComponent(name.value.trim())
  name.oninput=()=>name.setCustomValidity(name.value.trim()?'':'Isi nama tamu.')
  select('#make').onsubmit=event=>{
    event.preventDefault()
    dialog.close()
    location.hash=hash()
  }
  const offline=location.protocol==='file:'
  const share=select('#share')
  share.textContent=offline?'Unduh undangan HTML':'Salin link personal'
  share.onclick=async()=>{
    if(!name.form.reportValidity())return
    if(offline){
      const page=document.documentElement.cloneNode(true)
      page.querySelector('#invite').replaceChildren()
      page.querySelector('#content').replaceChildren()
      page.querySelector('dialog').removeAttribute('open')
      page.querySelector('body').dataset.start=hash()
      page.querySelector('#grid').replaceChildren()
      page.querySelector('#cover').removeAttribute('src')
      const a=document.createElement('a')
      a.href=URL.createObjectURL(new Blob(['<!doctype html>',page.outerHTML],{type:'text/html'}))
      a.download='Undangan Ransel - '+t.city+' - '+name.value.trim()+'.html'
      a.click()
      setTimeout(()=>URL.revokeObjectURL(a.href),3000)
      return
    }
    const url=new URL(location.href)
    url.search=''
    url.hash=hash()
    try{
      await navigator.clipboard.writeText(url.href)
      select('#feedback').textContent='Link tersalin.'
    }catch{select('#feedback').textContent=url.href}
  }
  dialog.showModal()
}
function route(){
  stopEffects()
  dialog.close()
  const slug=location.hash.split('?')[0].split('/')[1]
  const trip=packages.find(t=>t.slug===slug)
  catalog.hidden=!!trip
  invite.hidden=!trip
  if(trip){
    renderInvitation(trip)
    window.scrollTo({top:0,behavior:'instant'})
  }else{
    document.title=catalogTitle
    invite.replaceChildren()
    const anchor=document.getElementById(location.hash.slice(1)||'home')
    anchor?.scrollIntoView({behavior:'instant'})
  }
}
if(!location.hash && document.body.dataset.start)location.replace('#'+document.body.dataset.start)
window.addEventListener('hashchange',route)
route()
let expanded=[]
window.addEventListener('beforeprint',()=>{
  expanded=[...document.querySelectorAll('#inside details:not([open])')]
  expanded.forEach(item=>item.open=true)
})
window.addEventListener('afterprint',()=>expanded.forEach(item=>item.open=false))
