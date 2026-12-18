const trips = [
  ['Labuan Bajo','Indonesia','Pulau Padar','Bertemu di Labuan Bajo dan makan malam di Kampung Ujung.','Naik kapal ke Pulau Kelor dan snorkeling di Manjarite.','Trekking di Padar, lalu bersantai di Pink Beach.','Cari oleh-oleh di kota sebelum ke bandara.'],
  ['Kyoto','Jepang','Kyoto','Bertemu di Stasiun Kyoto dan jelajahi Gion.','Susuri gerbang Fushimi Inari dan cicipi jajanan Nishiki Market.','Jalan pagi di Arashiyama dan piknik di tepi Sungai Katsura.','Naik kereta ke Uji untuk mencoba teh lokal.','Mampir ke Kiyomizu-dera sebelum kembali ke stasiun.'],
  ['Krabi','Thailand','Krabi','Bertemu di Ao Nang dan menikmati senja di pantai.','Naik perahu ke Railay dan jalan ke Phra Nang.','Jelajahi laguna Hong Island dan snorkeling jika cuaca mendukung.','Sarapan bersama sebelum menuju bandara.'],
  ['Hanoi & Ha Long','Vietnam','Teluk Ha Long','Bertemu di Hanoi dan berburu kuliner di Old Quarter.','Kunjungi Temple of Literature dan coba kopi telur.','Berangkat ke Ha Long untuk berlayar di antara pulau kapur.','Kayak pagi bersama pemandu dan kembali ke Hanoi.','Jalan pagi di Danau Hoan Kiem sebelum pulang.'],
  ['Ubud','Indonesia','Tegallalang','Bertemu di Ubud dan makan malam bersama.','Jalan pagi di Tegallalang dan ikut kelas memasak Bali.','Coba lokakarya kerajinan di Mas dan jelajahi pusat Ubud.','Susuri Campuhan Ridge sebelum berpisah.'],
  ['Bromo','Indonesia','Gunung Bromo','Bertemu di Malang dan lanjut ke Cemoro Lawang.','Berburu matahari terbit di Penanjakan dan menyusuri Laut Pasir sesuai kondisi kawasan.','Sarapan dan kembali ke Malang.'],
  ['Magelang','Indonesia','Borobudur','Bertemu di Yogyakarta dan menuju desa wisata Candirejo.','Kunjungi kawasan Borobudur dan belajar membuat gerabah di Karanganyar.','Nikmati pagi di Punthuk Setumbu dan kembali ke Yogyakarta.'],
  ['Lombok','Indonesia','Lombok','Bertemu di Kuta Mandalika dan menuju Bukit Merese.','Ikut kelas selancar pemula di Selong Belanak.','Belajar menenun di Sukarara dan mampir ke Desa Sade.','Santai di Tanjung Aan sebelum perjalanan ke bandara.'],
  ['Seoul','Korea Selatan','Seoul','Bertemu di Hongdae dan makan bersama.','Kunjungi Gyeongbokgung dan jelajahi Insadong.','Berburu jajanan di Gwangjang Market dan menyusuri Cheonggyecheon.','Jelajahi kafe di Seongsu dan piknik di tepi Sungai Han.','Belanja di Myeongdong sebelum pulang.'],
  ['Istanbul','Turki','Selat Bosporus','Bertemu di Sultanahmet dan kenali kawasan kota tua.','Kunjungi Masjid Biru dan jelajahi Grand Bazaar.','Naik feri ke Kadıköy dan coba kuliner lokal.','Susuri Balat dan nikmati senja di Galata.','Jelajahi Spice Bazaar dan naik kapal di Bosporus.','Sarapan khas Turki sebelum perjalanan ke bandara.']
].map(([city,country,spot,...days],id)=>({city,country,spot,days,id,image:'images/'+id+'.webp'}))

const select = selector => document.querySelector(selector)
const dialog = select('dialog')
const content = select('#content')
const heart = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 21 3 12C-2 5 7 0 12 6 17 0 26 5 21 12Z"/></svg>'
const pin = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13Z"/><circle cx="12" cy="9" r="2.6"/></svg>'
let saved = new Set()
try { saved = new Set(JSON.parse(localStorage.getItem('ransel-trips'))) } catch {}
let region = 0
function card(t){
  return `<article><button class="trip" data-trip="${t.id}">
    <span class="photo"><img loading="lazy" src="${t.image}" alt=""></span>
    <strong>${t.city}</strong><small>${t.country} · ${t.days.length} hari / ${t.days.length-1} malam</small>
    </button><button class="save" aria-label="Favorit ${t.city}" aria-pressed="${saved.has(t.id)}" data-save="${t.id}">${heart}</button></article>`
}
function render(){
  const visible = trips.filter(t=>region===0 || (region===1)===(t.country==='Indonesia'))
  select('#grid').innerHTML = visible.map(card).join('')
  select('#saved').innerHTML = heart+' Favorit'+(saved.size?' ('+saved.size+')':'')
}
function showSaved(){
  const list = trips.filter(t=>saved.has(t.id)).map(card).join('')
  content.innerHTML = `<div class="panel"><h2 id="heading">Trip favorit</h2>${list||'<p>Tekan ikon hati pada foto untuk menyimpan trip.</p><a class="primary" href="#trips">Pilih trip</a>'}</div>`
  content.querySelector('a')?.addEventListener('click',()=>dialog.close())
  dialog.showModal()
  dialog.scrollTop=0
}
function showTrip(t){
  const itinerary = t.days.map((day,i)=>`<p><b>Hari ${i+1}</b>${day}</p>`).join('')
  const text = ['Ransel | '+t.city+' • Contoh rute',...t.days.map((day,i)=>'Hari '+(i+1)+' - '+day)].join('\n\n')
  content.innerHTML = `<img src="${t.image}" alt="${t.spot}"><div class="panel">
    Contoh rute · ${t.days.length} hari di ${t.country}
    <h2 id="heading">${t.city}</h2>${itinerary}
    <a class="primary" download="Ransel - ${t.city}.txt" href="data:text/plain;charset=utf-8,${encodeURIComponent(text)}">Unduh rute</a></div>`
  dialog.showModal()
  dialog.scrollTop=0
}
document.addEventListener('click',event=>{
  const button = event.target.closest('button')
  if(!button) return
  if(button.hasAttribute('data-trip')) showTrip(trips[button.dataset.trip])
  if(button.hasAttribute('data-save')){
    const id = Number(button.dataset.save)
    if(saved.has(id)) saved.delete(id)
    else saved.add(id)
    try { localStorage.setItem('ransel-trips',JSON.stringify([...saved])) } catch {}
    button.setAttribute('aria-pressed',saved.has(id))
    select('#saved').innerHTML = heart+' Favorit'+(saved.size?' ('+saved.size+')':'')
    if(dialog.open){
      render()
      showSaved()
    }
  }
})
const filters = [...document.querySelectorAll('#filters button')]
filters.forEach((button,index)=>button.onclick=()=>{
  region=index
  filters.forEach(item=>item.setAttribute('aria-pressed',item===button))
  render()
})
select('#saved').onclick=showSaved
select('#close').onclick=()=>dialog.close()
const slides=[trips[0],trips[2],trips[5]]
let current=0
function slide(delta){
  current=(current+delta+slides.length)%slides.length
  const t=slides[current]
  select('#cover').src=t.image
  select('#cover').alt=t.spot
  select('#place').innerHTML=pin+t.spot+', '+t.country
  select('#place').onclick=()=>showTrip(t)
  select('#progress').innerHTML=`0${current+1}<i><b style="width:${(current+1)*100/slides.length}%"></b></i>03`
}
select('#prev').onclick=()=>slide(-1)
select('#next').onclick=()=>slide(1)
slide(0)
render()
