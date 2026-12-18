// Atmosphere, travel notes and local packing checklist, in catalog order.
const atlas = [
 ['Gelembung laut','#b6eced','bubble','Kapal dari Marina','Bawa bekal saat berangkat pagi ke Padar. Simpan baju ganti di dalam tas kedap air.','Ikan kuah asam di Marina, lalu pilih ikan bakar di Kampung Ujung.','Tas kedap air|Sepatu trekking|Baju renang','Tukar foto bawah laut dan tebak nama ikan saat makan malam.'],
 ['Salju Fuji','#c6ddff','snow','Kereta kota & mobil privat','Simpan alamat hotel di Ueno. Untuk hari Fuji, siapkan satu tas kecil agar koper bisa tinggal di hotel.','Udon di Ueno dan set nasi ikan panggang dekat stasiun.','Jaket berlapis|Kartu transportasi|Pengisi daya portabel','Bikin album keluarga dari tiga sudut berbeda di Shibuya.'],
 ['Percik laguna','#aee8ce','splash','Perahu ekor panjang','Semua perjalanan laut berangkat dari area Ao Nang. Siapkan sandal yang boleh basah saat naik perahu.','Cari pad thai dan mangga ketan di sekitar pantai Ao Nang.','Sandal air|Kantong ponsel kedap air|Handuk kecil','Susun tantangan foto tiga warna di pantai Railay.'],
 ['Kabut teluk','#c8e0de','mist','Mobil & kapal inap','Pisahkan pakaian untuk satu malam di kapal dari barang untuk hari terakhir di Hanoi.','Cari pho di Old Quarter dan coba kopi telur saat jeda sore.','Tas kecil untuk kapal|Jaket angin|Baju ganti kayak','Pilih siluet pulau paling unik dari dek kapal, lalu ceritakan bentuknya.'],
 ['Bunga kamboja','#ffddb1','flower','Mobil lokal & jalan kaki','Pilih sepatu yang nyaman untuk pematang dan simpan ruang di tas untuk hasil lokakarya Desa Mas.','Cicipi nasi campur di Jalan Hanoman dan racik bumbu di kelas memasak.','Tas kain|Alas kaki bergrip|Jas hujan tipis','Tebak rempah lewat aromanya sebelum mulai memasak.'],
 ['Bara fajar','#ffd1ae','ember','Mobil ke desa & jip','Siapkan pakaian hangat sejak malam pertama agar tinggal naik jip sebelum fajar.','Hangatkan badan dengan teh panas dan bakso di warung Cemoro Lawang.','Sarung tangan|Kupluk|Masker debu','Pilih satu foto dari tiap fase fajar untuk kolase grup.'],
 ['Kunang-kunang','#e6e9a1','firefly','Mobil & jalan desa','Bawa pembungkus untuk hasil gerabah. Tanyakan ke perajin kapan karyamu siap dibawa.','Cari kupat tahu di sekitar Borobudur dan camilan pasar di desa.','Pembungkus gerabah|Senter kecil|Topi','Tukar cerita di balik bentuk gerabah masing-masing.'],
 ['Buih ombak','#ade7fc','foam','Mobil pesisir & papan selancar','Pisahkan pakaian basah setelah kelas di Selong Belanak sebelum kembali ke Kuta.','Cari ayam taliwang dan plecing kangkung di Kuta Mandalika.','Baju selancar|Tas pakaian basah|Kain pantai','Rekam momen pertama tiap teman berdiri di atas papan.'],
 ['Daun musim gugur','#ffbdab','leaf','Metro & jalan kaki','Catat nomor pintu keluar stasiun saat berkumpul dan sisihkan tempat untuk bekal piknik di Han.','Coba bindaetteok di Gwangjang Market dan singgah di kedai teh Insadong.','Alas piknik|Kartu transportasi|Kardigan','Bikin voting jajanan favorit sebelum piknik bersama.'],
 ['Bintang Bosporus','#d9c7ff','star','Trem & feri','Siapkan tas ringan untuk perjalanan ke Kadıköy dan bawa syal saat mengunjungi tempat ibadah.','Berburu simit di Sultanahmet dan mencicipi meze di Kadıköy.','Syal|Sepatu jalan|Tas lipat belanja','Pilih satu aroma di pasar rempah dan ajak teman menebaknya.']
]
let clearAtlas
function mountAtlas(t,plan,lodging,photos,start,end){
 const [title,color,kind,ride,note,food,items,game]=atlas[t.id]
 invite.style.setProperty('--tint',color)
 const overseas=t.country!=='Indonesia'
 const map=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q+' '+t.country)
 const link=(q,s)=>`<a href="${map(q)}" target="_blank" rel="noopener">${s} ↗</a>`
 const jump=(cls,label)=>`<button data-go="${cls}">${label}</button>`
 const missing='<span class="needed">(perlu dibuat)</span>'
 const fields=rows=>'<dl class="facts">'+rows.filter(Boolean).map(([name,value])=>`<div><dt>${name}</dt><dd>${value||missing}</dd></div>`).join('')+'</dl>'
 const titles=['Ringkasan trip','Tentang Ransel','Rute & transportasi','Sorotan destinasi','Itinerary','Akomodasi','Harga & promo','Booking & ketentuan','Tanya & booking']
 const chapter=(n,body,cls='')=>`<section class="promo step${n} ${cls}"><small>RANSEL　/　0${n}</small><h2>${titles[n-1]}</h2>${body}</section>`
 const journal=select('.journal')
 journal.classList.add('step1')
 journal.querySelector('.chapter').textContent='01　/　Selangkah lagi ke'
 journal.insertAdjacentHTML('beforeend',`
 <p>${t.story}</p>
 <div class="quick">${jump('step7','Harga & promo')}${jump('step9','Tanya trip')}<button id="calendar">＋ Kalender</button></div>
 ${fields([['Durasi',plan.length+' hari · '+(plan.length-1)+' malam'],['Rute',routes[t.id].join(' · ')],['Dokumentasi'],overseas&&['Bantuan visa']])}`)
 const spread=select('.spread')
 spread.classList.add('step5')
 spread.querySelector('small').prepend('05　/　')
 spread.querySelector('h2').textContent='Itinerary '+plan.length+'H'+(plan.length-1)+'M'
 spread.insertAdjacentHTML('beforebegin',
 chapter(2,`<p class="lead">${select('#about p').textContent}</p>${fields([['Bisa ikut sendiri','Bertemu teman seperjalanan di '+t.meet+'.'],['Aktivitas bersama',game],['Foto & video perjalanan'],overseas&&['Layanan pengurusan visa'],['Ulasan & rating']])}`)+
 chapter(3,`<p class="lead">${note}</p>${fields([['Titik kumpul',link(t.meet+' '+t.city,t.meet)],['Jadwal berangkat · rute, operator & jam'],['Transportasi lokal',ride],['Jadwal perpindahan antarlokasi'],['Akhir perjalanan',plan.at(-1).at(-1)],['Jadwal pulang · rute, operator & jam']])}<p>Tiket menuju dan dari kota tujuan di luar simulasi harga.</p>`)+
 chapter(4,`<div class="views">${photos.map((src,i)=>`<button data-view="${i}" aria-label="Perbesar foto ${t.city} ${i+1}"><img src="${src}" alt="${t.city}" loading="lazy"><span>0${i+1}　⤢</span></button>`).join('')}</div>
 <div class="tourline">${routes[t.id].map((r,i)=>`<div><small>STOP 0${i+1}</small>${link(r+' '+(t.id===2?'Krabi':t.id===8?'Seoul':t.id===9?'Istanbul':''),r)}</div>`).join('')}</div>
 <p><b>Kuliner lokal</b> · ${food}</p>${fields([['Foto & deskripsi tiap lokasi']])}`))
 select('.spread aside').insertAdjacentHTML('beforeend',`<div class="pinlinks">${link(t.meet+' '+t.city,'Peta titik kumpul')}<button id="zoom">Perbesar foto ⤢</button></div>`)
 select('.days').insertAdjacentHTML('beforeend',fields([['Foto dan cerita per hari'],['Jam kegiatan & restoran terkonfirmasi']]))
 const cost=select('.cost'),form=select('#request')
 cost.classList.add('step7')
 cost.insertAdjacentHTML('beforebegin',chapter(6,fields([['Area menginap',lodging],['Jumlah malam',t.id===3?'Hotel Hanoi pada malam 1, 2 dan 4. Kabin kapal Ha Long pada malam 3.':(plan.length-1)+' malam'],['Kamar','Berdua · termasuk sarapan'],['Nama & alamat hotel'],['Kelas hotel',t.id===1?'Bintang 3 (usulan)':''],['Foto & fasilitas hotel']])))
 cost.insertAdjacentHTML('afterbegin','<div class="pricehead"><small>RANSEL　/　07</small><h2>Harga & promo</h2></div>')
 cost.insertAdjacentHTML('beforeend',fields([['Harga resmi per peserta'],['Minimal peserta'],['Tambahan kamar sendiri'],['Bonus dokumentasi']]))
 cost.insertAdjacentHTML('afterend',
 chapter(8,`<h3>Alur pendaftaran</h3>${fields([['01 · Cek tanggal & kuota','Siapkan pertanyaan lewat formulir di bawah.'],['02 · Uang muka & batas pembayaran'],['03 · Pelunasan'],['Rekening resmi & nama penerima']])}<h3>Syarat tour</h3>${fields([['Pendaftaran & kuota'],[overseas?'Paspor, visa & dokumen':'Dokumen perjalanan'],['Perubahan jadwal & pembatalan'],['Pengembalian dana & keadaan kahar']])}<p>Simulasi saja. Pemesanan dan pembayaran belum dibuka.</p>`)+
 chapter(9,'<div class="formslot"></div>')+
 `<section class="promo contact"><h2>Kontak Ransel</h2>${fields([['WhatsApp resmi'],['Email'],['Website',location.hostname?'<a href="#home">Katalog Ransel ↗</a>':''],['Instagram'],['Nama badan usaha & alamat kantor']])}</section>`)
 select('.formslot').append(form)
 form.insertAdjacentHTML('afterbegin','<label>Nama lengkap<input name="traveler" autocomplete="name" maxlength="80"></label>')
 select('#total').insertAdjacentHTML('beforebegin',`<label>Pilihan trip<select name="preference"><option>Belum memilih</option><option>Open trip</option><option>Private trip</option></select></label>
 ${overseas?'<label>Status paspor / visa<select name="documentStatus"><option>Belum diisi</option><option>Perlu informasi dokumen</option><option>Paspor siap</option><option>Dokumen lengkap</option></select></label>':''}
 <label>Catatan / preferensi bulan<textarea rows="2" name="comment" maxlength="300"></textarea></label>`)
 journal.insertAdjacentHTML('afterend',`<details class="contents"><summary>Daftar isi promo</summary><div>${titles.map((x,i)=>jump('step'+(i+1),'0'+(i+1)+'　'+x)).join('')}</div></details>`)
 invite.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{select('.contents').open=false;select('.'+b.dataset.go).scrollIntoView()})
 invite.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{select('#picture').src=photos[+b.dataset.view];select('#zoom').click()})
 select('#zoom').onclick=()=>{
 let i=photos.indexOf(select('#picture').getAttribute('src'))
 content.innerHTML='<div class="panel"><h2 id="heading"></h2><img style="width:100%;max-height:62vh;object-fit:contain"><button>Foto berikutnya →</button></div>'
 const next=content.querySelector('button')
 function view(){content.querySelector('img').src=photos[i];content.querySelector('img').alt=t.city;select('#heading').textContent=t.city+' · '+(i+1)+'/'+photos.length}
 next.hidden=photos.length===1;next.onclick=()=>{i=(i+1)%photos.length;view()};view();dialog.showModal()
 }
 select('#calendar').onclick=()=>{
 const fmt=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('')
 const until=new Date(end);until.setDate(end.getDate()+1)
 const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Ransel//Trip//ID','BEGIN:VEVENT','UID:'+t.slug+t.date+'@ransel.local','DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z','DTSTART;VALUE=DATE:'+fmt(start),'DTEND;VALUE=DATE:'+fmt(until),'SUMMARY:[Contoh] Ransel '+t.city,'LOCATION:'+t.meet.replaceAll(',', '\\,'),'STATUS:TENTATIVE','END:VEVENT','END:VCALENDAR','']
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([lines.join('\r\n')],{type:'text/calendar'}));a.download='Ransel-'+t.slug+'.ics';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
 }
 clearAtlas=weather(title,kind)
}
function weather(title,kind){
 const scene=invite
 scene.insertAdjacentHTML('beforeend','<canvas class="air" aria-hidden="true"></canvas>')
 select('.info').insertAdjacentHTML('beforeend','<button class="weather"></button>')
 const el=select('.air'),ctx=el.getContext('2d'),toggle=select('.weather')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let quiet=[]
 let on=!reduced.matches,frame,prev=0,w,h,particles=[]
 const rise=['bubble','ember','firefly','foam'].includes(kind)
 const colors={bubble:'#28abbc',splash:'#18ac99',mist:'#90aebd',snow:'#91bdef',flower:'#ffab42',ember:'#fd7934',firefly:'#c4b021',foam:'#4abce1',leaf:'#ed684c',star:'#996ad5'}
 const rand=Math.random,tau=Math.PI*2
 function seed(x=rand()*w,y=rand()*h,burst=false){
 const a=rand()*tau,v=burst?1+rand()*2.9:0
 return {x,y,a,vx:Math.cos(a)*v,vy:Math.sin(a)*v,s:.22+rand()*.65,r:3+rand()*6,life:burst?52:Infinity}
 }
 let insideTop=0,dirty=true
 function markText(){
  insideTop=select('#inside').getBoundingClientRect().top
  quiet=[...scene.querySelectorAll('header,.hello,.info,.day li,.facts,.promo p,.contents,.cost p,#request,.quick,.tabs')].map(e=>{
   const b=e.getBoundingClientRect()
   return [b.left-5,b.top-4,b.right+5,b.bottom+4]
  }).filter(b=>b[3]>0&&b[1]<h)
  dirty=false
 }
 function moved(){dirty=true}
 function size(){
 const d=Math.min(2,devicePixelRatio||1)
 w=document.documentElement.clientWidth;h=window.innerHeight
 el.width=w*d;el.height=h*d;ctx.setTransform(d,0,0,d,0,0)
 markText()
 particles=Array.from({length:w<640?32:62},()=>seed())
 }
 function paint(p){
 const r=p.r
 ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.a);ctx.scale(r,r)
 ctx.globalAlpha=Math.min(1,p.life/20)*(isFinite(p.life)?.99:.67)
 ctx.strokeStyle=colors[kind];ctx.fillStyle='#fff';ctx.lineWidth=.14;ctx.beginPath()
 if(!isFinite(p.life)&&p.y>=insideTop)ctx.globalAlpha*=.67
 if(!isFinite(p.life)&&quiet.some(([l,t,r,b])=>p.x>l&&p.x<r&&p.y>t&&p.y<b))ctx.globalAlpha*=p.y>=insideTop?.43:.09
 if(kind==='snow'){
 ctx.strokeStyle='#fff';ctx.shadowColor='#4686cd';ctx.shadowBlur=4;ctx.lineWidth=.23
 for(let j=0;j<6;j++){ctx.moveTo(0,0);ctx.lineTo(0,-1);ctx.moveTo(-.31,-.77);ctx.lineTo(0,-.52);ctx.lineTo(.31,-.77);ctx.rotate(tau/6)}ctx.stroke()
 }else if(kind==='star'||kind==='flower'){
 for(let j=0;j<(kind==='star'?4:5);j++){ctx.moveTo(0,0);if(kind==='star'){ctx.lineTo(.21,-.21);ctx.lineTo(0,-1.16);ctx.lineTo(-.21,-.21)}else ctx.bezierCurveTo(-.98,-1.2,.46,-1.6,0,0);ctx.closePath();ctx.rotate(tau/(kind==='star'?4:5))}
 ctx.fill();ctx.stroke();ctx.fillStyle=kind==='star'?colors[kind]:'#ffbe23';ctx.beginPath();ctx.arc(0,0,.32,0,tau);ctx.fill()
 }else if(kind==='leaf'||kind==='splash'){
 ctx.fillStyle=colors[kind];ctx.moveTo(0,-1.1);ctx.bezierCurveTo(-1.3,1.3,1.3,1.3,0,-1.1);ctx.fill();ctx.strokeStyle='white';ctx.beginPath();ctx.moveTo(0,.84);ctx.lineTo(0,-.28);ctx.stroke()
 }else if(kind==='mist'){
 ctx.rotate(-p.a);ctx.lineCap='round';for(let j=0;j<3;j++){ctx.moveTo(j-1.6,j*.42);ctx.lineTo(j+.15,j*.42)}ctx.stroke()
 }else if(kind==='bubble'||kind==='foam'){
 ctx.arc(0,0,.85,0,tau);ctx.fillStyle='#ffffff70';ctx.fill();ctx.stroke();ctx.beginPath()
 if(kind==='foam'){ctx.arc(.84,-.63,.32,0,tau);ctx.fill()}else{ctx.arc(0,0,.52,3.2,4.5);ctx.stroke()}
 }else{
 ctx.shadowBlur=11;ctx.shadowColor=ctx.fillStyle=colors[kind];ctx.globalAlpha*=.65+.35*Math.sin(3*p.a);ctx.ellipse(0,0,.42,kind==='ember'?.92:.42,0,0,tau);ctx.fill()
 }ctx.restore()
 }
 function tick(now){
 frame=requestAnimationFrame(tick)
 if(now-prev<24)return
 const dt=Math.min(3,(now-prev)/16.67);prev=now
 if(dirty)markText()
 ctx.clearRect(0,0,w,h)
 particles=particles.filter(p=>p.life>0)
 for(const p of particles){
 p.a+=.013*dt;p.life-=dt
 p.x+=(p.vx+.34*Math.sin(p.a)+(kind==='mist'?.7:0))*dt;p.y+=(p.vy+(rise?-1:1)*p.s*(kind==='mist'?.24:1))*dt;p.vx*=.94;p.vy*=.94
 if(p.y>h+15)p.y=-10;if(p.y< -15)p.y=h+10;if(p.x>w+15)p.x=-10;if(p.x< -15)p.x=w+10
 paint(p)
 }
 }
 let last=0
 function touch(e){
 if(!on||e.target.closest('button,a,input,label,textarea,summary'))return
 const x=e.clientX,y=e.clientY
 particles.forEach(p=>{const dx=p.x-x,dy=p.y-y,d=Math.hypot(dx,dy)||1;if(d<125){p.vx=dx/d*5;p.vy=dy/d*5}})
 if(e.type==='pointerdown'||e.timeStamp-last>100){last=e.timeStamp;for(let i=0;i<(e.type==='pointerdown'?12:3)&&particles.length<115;i++)particles.push(seed(x,y,true))}
 }
 function run(){
 cancelAnimationFrame(frame);toggle.textContent=(on?'Ⅱ  ':'▷  ')+title+(on?' · sentuh layar':' · nyalakan')
 toggle.setAttribute('aria-pressed',String(on));el.hidden=!on
 if(on&&!document.hidden)frame=requestAnimationFrame(tick)
 }
 toggle.onclick=()=>{on=!on;run()}
 const ac=new AbortController(),opts={passive:true,signal:ac.signal}
 const ro=new ResizeObserver(moved)
 ro.observe(scene);size();run()
 window.addEventListener('resize',size,opts)
 window.addEventListener('scroll',moved,opts)
 scene.addEventListener('pointermove',touch,opts)
 scene.addEventListener('pointerdown',touch,opts)
 scene.addEventListener('touchmove',e=>{
  const p=e.touches[0]
  if(p)touch({target:e.target,clientX:p.clientX,clientY:p.clientY,timeStamp:e.timeStamp})
 },opts)
 document.addEventListener('visibilitychange',run)
 return ()=>{on=false;cancelAnimationFrame(frame);ac.abort();ro.disconnect();document.removeEventListener('visibilitychange',run)}
}
