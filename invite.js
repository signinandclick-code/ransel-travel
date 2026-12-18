// Contoh paket. Harga per orang dari titik kumpul, dalam rupiah.
const packages = [
  ['labuan-bajo','2027-05-14',4950000,'Bandara Komodo','Kapal ke Kelor, senja di laut, dan jalur berbukit di Padar.','Perahu antarpulau dan alat snorkeling'],
  ['jepang','2027-04-03',11900000,'Stasiun Ueno, Tokyo','Enam hari bersama keluarga di Tokyo, Kawaguchiko dan Disneyland.','Usulan paket keluarga dengan hotel bintang 3, pemandu berbahasa Indonesia, mobil privat ke Fuji dan tiket satu hari Tokyo Disneyland, menunggu konfirmasi'],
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
const themes=[["blue · yung kai", "musik/blue-bajo.mp3"], ["Sparkle · RADWIMPS", "musik/sparkle-japan.mp3"], ["Ombak Railay", "musik/02.mp3"], ["Kabut Ha Long", "musik/03.mp3"], ["Until I Found You · Stephen Sanchez", "musik/until-i-found-you-bali.mp3"], ["Fajar Bromo", "musik/05.mp3"], ["Batu dan Cahaya", "musik/06.mp3"], ["Angin Merese", "musik/07.mp3"], ["Neon Hongdae", "musik/08.mp3"], ["Feri Bosporus", "musik/09.mp3"]]
let timer,music,manualPause=false,detachMusic
function stopEffects(){
 clearAtlas?.()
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
  ['Kelor','Padar','Pink Beach'],['Asakusa','Kawaguchiko','Disneyland'],['Ao Nang','Railay','Hong Island'],
  ['Old Quarter','Hoan Kiem','Ha Long'],['Tegallalang','Mas','Campuhan'],
  ['Malang','Penanjakan','Laut Pasir'],['Candirejo','Borobudur','Setumbu'],
  ['Merese','Selong Belanak','Sade'],['Hongdae','Insadong','Han'],['Sultanahmet','Kadıköy','Balat']
]
const greetings=[
 'Bawa sandal dan baju renang. Kita akan menyusuri pulau-pulau kecil di Flores.',
 'Satu hotel untuk lima malam. Ajak si kecil dan orang tua menikmati pagi di tepi Danau Kawaguchi, lalu habiskan sehari di Tokyo Disneyland.',
 'Siapkan satu pagi untuk naik perahu ke Railay. Kita cari pantai favoritmu di Krabi.',
 'Kita mulai dengan secangkir kopi telur di Hanoi. Lalu, bagaimana kalau mendayung kayak di Ha Long?',
 'Yuk, belajar meracik bumbu Bali dan makan siang bareng dari hasil masakan kita sendiri.',
 'Bawa jaket hangat, ya. Kita berangkat saat masih gelap untuk melihat matahari terbit di Penanjakan.',
 'Kita punya waktu untuk jalan pagi di Borobudur dan bikin gerabah sendiri di desa.',
 'Mau belajar selancar bareng? Kita mulai di Selong Belanak, lalu mampir ke desa penenun.',
 'Sisakan ruang untuk jajanan pasar. Kita berburu camilan di Gwangjang dan piknik di tepi Sungai Han.',
 'Yuk, naik feri ke Kadıköy dan cari sarapan favorit kita di sisi Asia Istanbul.'
]
const agenda=[["Labuan Bajo · sekitar Marina", [["Kenalan di tepi laut", "Ketemu di Bandara Komodo, titip koper di hotel.", "Makan ikan kuah asam di sekitar Marina.", "Check-in, lalu berburu foto perahu di Waterfront.", "Pilih ikan bakar di Kampung Ujung dan main dua fakta satu kebohongan."], ["Kelor & Manjarite", "Ambil bekal sarapan, naik kapal ke Kelor dan jalan ke titik pandang.", "Makan nasi bungkus di kapal, lalu cek perlengkapan snorkeling.", "Snorkeling bareng pemandu di Manjarite atau santai di kapal. Kembali ke Marina.", "Dinner di sekitar pelabuhan dan tebak nama ikan dari foto grup."], ["Padar & Pink Beach", "Berangkat pagi dengan bekal dari hotel. Trekking di Pulau Padar bersama pemandu.", "Makan siang di kapal menuju Pink Beach.", "Jalan di pasir merah muda, berenang bila kondisi memungkinkan, lalu kembali ke Bajo.", "Makan seafood di Kampung Ujung dan pilih foto favorit trip."], ["Kopi Flores sebelum pulang", "Sarapan di hotel lalu mampir ke kedai kopi di sekitar Marina.", "Check-out, cari oleh-oleh dan makan nasi ikan di pusat kota.", "Antar ke Bandara Komodo sesuai jadwal grup."]]], ["Tokyo · Ueno", [["Selamat datang di Tokyo", "Bertemu di Stasiun Ueno, titip koper di hotel dan kenalan bareng pendamping.", "Pilih set nasi ikan panggang di sekitar stasiun.", "Jalan santai di Taman Ueno, lalu check-in. Ada pilihan langsung istirahat di hotel.", "Dinner udon di Ueno dan bingo kenalan keluarga."], ["Dari Asakusa ke tepi Sumida", "Setelah sarapan, mulai dari Kaminarimon. Susuri Nakamise menuju Senso-ji sambil mencari motif kipas favorit.", "Coba tempura di Asakusa lalu rehat di kedai teh.", "Foto keluarga di tepi Sumida. Pilih santai di taman atau lanjut ke Tokyo Solamachi.", "Makan omurice di Solamachi dan kembali ke Ueno."], ["Sehari mencari Fuji", "Berangkat dengan mobil privat setelah sarapan. Singgah untuk rehat sebelum menuju Oishi Park di Danau Kawaguchi.", "Coba mi hoto hangat di kawasan Fujikawaguchiko.", "Nikmati tepian danau, lalu pilih kafe dengan pemandangan atau museum bila hujan. Fuji bisa tertutup awan.", "Kembali ke Tokyo. Dinner ringan di Ueno dan pilih foto danau favorit."], ["Keajaiban Disneyland", "Sarapan lebih awal dan naik kereta ke Maihama. Masuk Tokyo Disneyland dan pilih wahana keluarga sesuai kondisi serta antrean.", "Istirahat dan makan di area World Bazaar. Tentukan titik temu untuk rombongan.", "Pilih parade sesuai jadwal atau waktu bebas untuk wahana dan belanja. Ada opsi pulang lebih awal bersama keluarga.", "Makan di area Maihama dan kembali ke hotel. Pertunjukan mengikuti jadwal taman."], ["Shibuya dalam satu bingkai", "Mulai lebih siang setelah sarapan. Foto di Hachiko dan lihat Shibuya Crossing.", "Makan kari Jepang di Shibuya lalu istirahat di kafe.", "Berburu oleh-oleh di Shibuya atau kembali ke Ueno untuk jalan santai di Ameyoko.", "Dinner perpisahan di Ueno. Setiap keluarga memilih satu foto untuk diceritakan."], ["Oleh-oleh terakhir", "Sarapan, check-out dan titip barang di hotel. Cari camilan di sekitar Stasiun Ueno bila waktu cukup.", "Brunch soba di Ueno dan ambil koper.", "Berpisah di Stasiun Ueno. Lanjut mandiri ke bandara sesuai jadwal penerbangan."]]], ["Krabi · Ao Nang", [["Kaki di pasir Ao Nang", "Ketemu di Ao Nang, titip tas dan cari teman satu tim.", "Cicipi pad thai di kedai dekat pantai.", "Masuk hotel, susuri pantai dan main tantangan foto warna senja.", "Cari sate ayam dan mango sticky rice di Ao Nang Landmark Night Market."], ["Perahu panjang ke Railay", "Sarapan di hotel. Naik longtail boat ke Railay West dan jalan ke Phra Nang.", "Makan nasi goreng nanas di area Railay Walking Street.", "Santai di pantai atau berenang sesuai kondisi. Kembali ke Ao Nang dengan perahu.", "Dinner kari hijau di Ao Nang dan kuis tebak rasa bersama."], ["Laguna Hong Island", "Sarapan lebih awal dan naik kapal ke gugusan Hong. Masuk laguna bila pasang mendukung.", "Nikmati bekal di area piknik pantai Hong.", "Snorkeling bersama pemandu bila laut tenang atau jelajahi jalur pantai. Kembali ke hotel.", "Makan ikan panggang dekat Nopparat Thara dan tukar foto bawah air."], ["Oleh-oleh dari Krabi", "Sarapan dan jalan santai di Nopparat Thara.", "Check-out, beli camilan kelapa dan makan mi di Ao Nang.", "Berangkat ke Bandara Krabi bersama grup."]]], ["Hanoi · Old Quarter", [["Satu mangkuk pho pertama", "Bertemu di Old Quarter, titip koper dan kenali jalan sekitar hotel.", "Makan pho di kawasan Hang Trong.", "Check-in, keliling Danau Hoan Kiem dan lihat Jembatan The Huc.", "Coba bun cha di Old Quarter lalu main tebak bumbu per tim."], ["Kopi telur & halaman kuil", "Sarapan di hotel dan jelajahi kompleks Temple of Literature.", "Cicipi banh mi di kawasan Van Mieu.", "Kembali ke pusat kota untuk mencicipi kopi telur di sekitar Nguyen Huu Huan.", "Dinner cha ca di Old Quarter. Siapkan tas kecil untuk menginap di kapal."], ["Berlayar di antara karst", "Sarapan, check-out dan naik kendaraan ke pelabuhan Tuan Chau.", "Naik kapal, dengarkan pengarahan lalu makan siang di ruang makan kapal.", "Jelajahi satu gua sesuai rute operator dan nikmati senja di dek.", "Dinner di kapal dan permainan sambung cerita sebelum masuk kabin.", "Ha Long · kabin berdua di kapal wisata"], ["Kayak & kembali ke Hanoi", "Sarapan di kapal lalu kayak bersama pemandu di zona yang diizinkan bila cuaca baik.", "Brunch di kapal, keluar kabin dan turun di Tuan Chau.", "Perjalanan kembali ke Hanoi dan check-in di Old Quarter.", "Makan mi di sekitar Hang Bac dan lihat foto terbaik dari teluk."], ["Pagi di Hoan Kiem", "Jalan pagi di danau, sarapan di hotel dan cari kopi kemasan di Old Quarter.", "Check-out dan makan bun bo di sekitar hotel.", "Berpisah di Old Quarter untuk perjalanan lanjutan."]]], ["Ubud · sekitar Jalan Hanoman", [["Berkenalan di Ubud", "Kumpul di pusat Ubud, titip tas dan kunjungi area Puri Saren.", "Coba nasi campur di Jalan Raya Ubud.", "Check-in dan berburu motif kain di Pasar Seni Ubud.", "Dinner di Jalan Hanoman dan main bingo kenalan."], ["Sawah & dapur Bali", "Sarapan, jalan di teras sawah Tegallalang lalu kembali ke Ubud untuk kelas memasak.", "Racik bumbu dan santap hasil masakan di dapur kelas.", "Tukar resep lalu bersantai di kedai kopi Jalan Goutama.", "Coba sate lilit di sekitar Hanoman dan adakan kuis rempah."], ["Berkarya di Desa Mas", "Sarapan lalu temui perajin di Mas untuk mencoba teknik ukir dasar.", "Makan ayam betutu di warung sekitar Mas.", "Kembali ke pusat Ubud dan jelajahi halaman Saraswati sesuai akses.", "Dinner di Goutama dan pamerkan hasil karya masing-masing."], ["Jalan pagi Campuhan", "Susuri Campuhan Ridge lalu kembali untuk sarapan di hotel.", "Check-out, cari oleh-oleh dan makan nasi ayam di pusat Ubud.", "Berpisah di pusat Ubud."]]], ["Cemoro Lawang · kawasan pintu masuk Bromo", [["Dari kota ke lereng", "Kumpul di Stasiun Malang dan kenalan di perjalanan.", "Makan bakso di Malang sebelum melanjutkan ke Cemoro Lawang.", "Check-in, nikmati pemandangan dari desa dan siapkan pakaian hangat.", "Makan sup hangat di penginapan, pengarahan jeep dan tidur awal."], ["Cahaya pertama di kaldera", "Jeep dini hari ke Penanjakan, nikmati fajar dan buka bekal sarapan.", "Lintasi Laut Pasir sesuai akses, lalu makan nasi rawon di Cemoro Lawang.", "Istirahat dan jalan sore di desa bila kondisi kawasan memungkinkan.", "Dinner di penginapan, wedang jahe dan lomba cerita dari satu foto."], ["Sarapan di atas awan", "Sarapan di penginapan, foto grup dan check-out.", "Perjalanan ke Malang dan makan cwie mie di pusat kota.", "Mampir ke toko oleh-oleh lalu berpisah di Stasiun Malang."]]], ["Magelang · sekitar Desa Borobudur", [["Masuk kampung Candirejo", "Kumpul di Stasiun Yogyakarta dan berangkat ke Candirejo.", "Makan sayur lodeh di rumah makan desa.", "Jalan bersama pemandu desa dan ikuti permainan tradisional sebelum check-in.", "Dinner di sekitar Borobudur dan kuis perkenalan."], ["Candi & tanah liat", "Sarapan dan kunjungi pelataran Borobudur sesuai tiket.", "Makan mangut di rumah makan kawasan Borobudur.", "Belajar membentuk gerabah di Karanganyar dan pilih karya paling unik.", "Makan mi jawa di sekitar penginapan lalu santai bersama."], ["Fajar Punthuk Setumbu", "Berangkat sebelum terang ke Punthuk Setumbu. Kembali untuk sarapan dan check-out.", "Makan kupat tahu di kawasan Borobudur lalu berangkat ke Yogyakarta.", "Berpisah di Stasiun Yogyakarta."]]], ["Lombok · Kuta Mandalika", [["Warna senja Merese", "Kumpul di Kuta Mandalika dan titip tas.", "Cicipi ayam taliwang di warung Kuta.", "Check-in, lanjut ke Bukit Merese untuk tantangan foto siluet.", "Dinner ikan bakar di Kuta dan permainan kenalan berpasangan."], ["Ombak pertama", "Sarapan lalu ke Selong Belanak. Pelajari teknik berdiri di papan bersama instruktur.", "Makan ikan dan plecing kangkung di warung pantai.", "Latihan selancar bila ombak sesuai atau main voli pantai.", "Kembali ke Kuta, makan nasi campur dan tonton cuplikan aksi grup."], ["Cerita di balik kain", "Sarapan dan belajar menenun bersama perajin Sukarara.", "Makan nasi balap di sekitar Praya.", "Kunjungi Desa Sade bersama pemandu dan pelajari bentuk rumah Sasak.", "Dinner bersama di Kuta dan kuis motif tenun."], ["Tanjung Aan sebelum pulang", "Sarapan dan jalan pagi di Pantai Tanjung Aan.", "Kembali ke hotel, check-out dan makan sate rembiga di Kuta.", "Berangkat ke Bandara Lombok."]]], ["Seoul · Hongdae", [["Ritme Hongdae", "Bertemu di Stasiun Hongik University dan titip koper.", "Makan bibimbap di kawasan kampus Hongik.", "Check-in lalu susuri Gyeongui Line Forest Park.", "Dinner BBQ Korea di Hongdae dan foto grup di bilik foto."], ["Istana & kedai teh", "Sarapan lalu jelajahi Gyeongbokgung. Sewa hanbok opsional.", "Makan kalguksu di Insadong.", "Cari suvenir di Ssamziegil dan coba teh tradisional.", "Makan mandu di Jongno lalu main tebak kata Korea."], ["Jajanan Gwangjang", "Sarapan dan jalan pagi di sekitar Dongdaemun Design Plaza.", "Berburu bindaetteok dan gimbap di Gwangjang Market.", "Susuri Cheonggyecheon. Tiap tim memotret tiga tekstur kota.", "Dinner ayam goreng di Hongdae dan pilih kolase terbaik."], ["Piknik Sungai Han", "Sarapan dan keliling kafe bekas bangunan industri di Seongsu.", "Makan mi dingin di Seongsu sebelum ke Seoul Forest.", "Piknik di Ttukseom Hangang Park atau nongkrong di kafe bila hujan.", "Makan ramyeon di area taman dan main tebak lagu sebelum pulang."], ["Belanja di Myeongdong", "Sarapan, check-out, titip koper dan naik metro ke Myeongdong.", "Belanja oleh-oleh lalu makan sup ayam ginseng di Myeongdong.", "Ambil koper dan berpisah di Stasiun Hongik University."]]], ["Istanbul · Sultanahmet", [["Langkah pertama di kota tua", "Bertemu di Sultanahmet dan titip koper.", "Coba köfte di sekitar alun-alun.", "Check-in dan jelajahi bekas Hippodrome serta air mancur Jerman.", "Dinner kebab di Sultanahmet dan main tebak kota asal."], ["Kubah biru & lorong pasar", "Sarapan, kunjungi Masjid Biru di luar waktu ibadah dan lihat Hagia Sophia dari luar.", "Makan pide di sekitar Çemberlitaş.", "Jelajahi Grand Bazaar dan cari motif keramik favorit tiap tim.", "Cicipi sup lentil dan baklava di Sirkeci."], ["Menyeberang ke Kadıköy", "Sarapan lalu naik feri dari Eminönü menuju Kadıköy.", "Jelajahi pasar dan coba lahmacun di sekitar Çarşı.", "Jalan ke pesisir Moda dan mampir untuk es krim.", "Dinner di Kadıköy lalu kembali dengan feri sesuai jadwal."], ["Dari Balat ke Galata", "Sarapan dan ikuti jalan foto di Fener dan Balat.", "Coba gözleme di kedai Balat.", "Lanjut ke Karaköy dan jalan ke sekitar Menara Galata saat senja.", "Makan meze di Galata lalu adakan tantangan foto berpasangan."], ["Rempah & Bosporus", "Sarapan dan berburu rempah di Spice Bazaar.", "Makan roti isi ikan di Eminönü.", "Ikuti pelayaran singkat di Bosporus dan tandai bangunan yang dilewati di peta.", "Dinner perpisahan di Sirkeci dan kuis aroma rempah."], ["Teh terakhir di Istanbul", "Sarapan ala Turki di hotel lalu jalan pagi di Gülhane Park.", "Check-out, beli lokum dan makan ringan di Sultanahmet.", "Berangkat ke bandara sesuai jadwal grup."]]]]
function renderInvitation(t){
  const [lodging,plan]=agenda[t.id]

  const departure=new Date(t.date+'T00:00:00+07:00')
  const start=new Date(t.date+'T12:00:00')
  const end=new Date(start)
  end.setDate(start.getDate()+t.days.length-1)
  const dates=formatDate(start)+' – '+formatDate(end)
  const photos=[t.image]
  if(t.slug!=='lombok') photos.push('images/'+t.id+'-0.webp','images/'+t.id+'-1.webp')
  if(t.id===1)for(let n=1;n<photos.length;n++)photos[n]+="?v=fuji"
  const params=new URLSearchParams(location.hash.split('?')[1]||location.search)
  const guest=(params.get('to')||'').trim().slice(0,60)
  document.title=t.city+' • Undangan Ransel'
  invite.innerHTML=`
    <aside class="panorama" style="background-image:url('${t.image}')">
      <div class="mast"><a class="brand" href="#home">${logo}</a><span>RANSEL　/　TRIP ${String(t.id+1).padStart(2,'0')}</span></div>
      <div class="poster"><em>Jelajah ${t.country}</em><strong>${t.city}</strong>
      <p>${routes[t.id].join('　·　')}</p><div class="when"><strong>${plan.length}H${plan.length-1}M</strong><span>${dates}</span></div></div>
      <div class="stub"><span>RANSEL　✈　${t.country.toUpperCase()}</span><i></i></div>
    </aside>
    <div class="scene">
      <header><a class="brand" href="#home">${logo}</a><button title="${themes[t.id][0]}" id="music" aria-pressed="false">♫ Putar musik</button><a href="#trips">Semua trip ↗</a></header>
      <section class="bloom">
        <div class="hello">
          <div class="guestline">Undangan untuk <strong id="guest"></strong></div>
          <h1 class="${t.city.length>8?'long':t.city.length>6?'mid':''}">${t.city}</h1>
          <div class="route">${pin} ${t.country} <span>•</span> ${routes[t.id].join(' · ')}</div>
        </div>
        <div class="vista">
          <div class="passlabel">TRIP PASS　 /　 ${t.country.toUpperCase()}</div>
          <div class="arch"><img id="mainPhoto" src="${t.image}" alt="${t.city}"></div>
          ${photos.length>1?`<button id="swap" aria-label="Ganti foto destinasi"><img src="${photos.at(-1)}" alt=""><span>↻</span></button>`:''}
          <div class="buddy" aria-hidden="true">${logo.slice(0,logo.indexOf('</svg>')+6)}</div>
          <svg class="rays" viewBox="0 0 90 84" aria-hidden="true"><path d="M17 56Q9 46 5 35M32 44 31 9M49 49 75 20"/></svg>
        </div>
        <div class="info">
          <p>${greetings[t.id]}</p>
          <div class="when"><strong>${t.days.length} hari, ${t.days.length-1} malam</strong><span>${dates}</span></div>
          <div class="decision"><button class="primary" id="open"><svg viewBox="0 0 34 34" aria-hidden="true"><path fill="var(--lilac)" d="M2 14 31 3 21 31 14 20Z"/><path d="M14 20 31 3M14 20l-1 8 5-4"/></svg>Eksplor Keseruan</button>
          <div class="price"><small>Harga contoh / orang</small><b>${money(t.price)}</b></div></div>
          <button class="personalize">Buat undangan personal</button><div style="font-size:13px;margin:4px 0;color:#563f60">♫ ${themes[t.id][0]}</div>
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
        <section class="days"><small>${t.country} · ${dates}</small><h2>Hari demi hari</h2>
        <p class="note">Contoh perjalanan. Geser atau pilih hari untuk melihat agendanya. Lokasi makan dan menginap masih berupa usulan.</p>
        <nav class="tabs" aria-label="Pilih hari">${plan.map((d,i)=>`<button data-day="${i}" aria-pressed="${!i}">Hari ${i+1}</button>`).join('')}</nav>
        ${plan.map(([title,morning,lunch,pm,evening,stay],i)=>`<article class="day" ${i?'hidden':''}>
          <div class="date">${formatDate(new Date(start.getTime()+i*86400000))}</div>
          <h3>${title}</h3>
          <ol>${[morning,lunch,pm,evening].map((item,k)=>item?`<li><b>${['Pagi','Siang',evening?'Sore':'Akhir trip','Malam'][k]}</b>${item}</li>`:'').join('')}</ol>
          ${evening?`<div class="stay"><b>Menginap · malam ${i+1}</b><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(stay?'Tuan Chau Ha Long':lodging.replace(' · ', ' '))}" target="_blank" rel="noopener">${stay||'Hotel di '+lodging} ↗</a></div>`:''}
        </article>`).join('')}
        <button id="print">Cetak / simpan semua hari ↗</button></section>
        <aside>
          <div class="gallery"><img id="picture" alt="Pemandangan ${t.city}" src="${photos[1]||t.image}">
          ${photos.length>1?'<button id="photo">Foto berikutnya →</button>':''}</div>
          ${t.id===1?`<h3>Jalan bareng tiga generasi</h3><p>Setiap hari ada jeda untuk duduk dan makan. Sampaikan kebutuhan stroller, akses lift, tempat salat atau menu khusus sebelum memesan agar rutenya bisa disesuaikan.</p><br>`:''}
          <small>TITIK KUMPUL</small><h3>${t.meet}</h3>
          <p>Penginapan · Sekamar berdua. Nama penginapan belum ditetapkan.</p>
          <p>Berangkat mandiri ke titik kumpul. Jadwal dan aktivitas luar ruang mengikuti cuaca, izin, serta arahan pemandu.</p>
        </aside>
      </div>
      <section class="cost">
        <div><small>SIMULASI HARGA PER ORANG</small><h2>${money(t.price)}</h2>
        <p>Contoh promo grup · Hemat 5% untuk 4 orang atau lebih.</p></div>
        <div><b>Termasuk</b><p>${t.id===3?'Hotel 3 malam dan kabin kapal 1 malam':'Hotel '+(plan.length-1)+' malam'}, sarapan, transportasi lokal, dan pendamping. ${t.extra}.</p>
        <b>Di luar paket</b><p>Tiket pulang-pergi ke kota tujuan, visa bila perlu, asuransi, pengeluaran pribadi, serta makan siang dan malam dalam agenda.</p></div>
        <form id="request"><label>Jumlah peserta <input id="pax" type="number" min="1" max="12" value="1" required></label>
        <output id="total"></output><button class="primary">Siapkan pesan WhatsApp ↗</button>
        <p>Harga dan jadwal contoh. Draf bisa ditinjau sebelum dibagikan. Pemesanan belum dibuka.</p></form>
      </section>
    </div>`
  select('#guest').textContent=guest||'teman Ransel'
  let frame=matchMedia("(min-width:981px)").matches&&photos.length>1?1:0
  if(frame){select("#mainPhoto").src=photos[frame];select("#swap img").src=photos[0]}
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
  mountAtlas(t,plan,lodging,photos,start,end)
  select('.personalize').onclick=()=>personalize(t,guest)
  const tabs=[...invite.querySelectorAll('[data-day]')]
  const panels=[...invite.querySelectorAll('.day')]
  let active=0,origin
  function showDay(i){
    active=Math.max(0,Math.min(i,plan.length-1))
    tabs.forEach((btn,k)=>{btn.setAttribute('aria-pressed',String(k===active));panels[k].hidden=k!==active})
  }
  tabs.forEach((btn,k)=>btn.onclick=()=>showDay(k))
  const days=select('.days')
  days.ontouchstart=e=>{origin=e.touches[0]}
  days.ontouchend=e=>{
    if(!origin)return
    const end=e.changedTouches[0],x=end.clientX-origin.clientX
    if(Math.abs(x)>55 && Math.abs(x)>1.6*Math.abs(end.clientY-origin.clientY))showDay(active-Math.sign(x))
    origin=null
  }
  select('#open').onclick=()=>{
    select('.journal').scrollIntoView()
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
    let message=`Halo Ransel, saya tertarik trip ${t.city} untuk ${pax.value} orang. Saya lihat contoh jadwal ${dates} dengan estimasi total ${money(total())}. Boleh minta tanggal dan harga resminya?`
    const data=new FormData(event.currentTarget)
    for(const [key,label] of [['traveler','Nama'],['preference','Pilihan'],['documentStatus','Dokumen'],['comment','Catatan']]){
      const v=data.get(key)?.trim()
      if(v&&!v.startsWith('Belum '))message+='\n'+label+': '+v
    }
    content.innerHTML='<div class="panel"><h2 id="heading">Draf WhatsApp</h2><p></p><a class="primary" target="_blank" rel="noopener">Pilih kontak di WhatsApp ↗</a></div>'
    content.querySelector('p').style.whiteSpace='pre-line';content.querySelector('p').textContent=message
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
