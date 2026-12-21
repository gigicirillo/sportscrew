const find = selector => document.querySelector(selector)
const menu = find('#menu')
function toggleMenu(open) {
  find('nav').classList.toggle('open', open)
  menu.setAttribute('aria-expanded', open)
  menu.textContent = open ? '×' : '☰'
}
menu.onclick = () => toggleMenu(menu.getAttribute('aria-expanded') !== 'true')
find('nav').onclick = () => toggleMenu(false)
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') toggleMenu(false)
})

if (find("#home")) {
const copy = find('.copy')
const slides = [
  [find('small').textContent, find('h1').innerHTML, find('p').innerHTML],
  ['Lezioni live','Trova il<br><em>ritmo.</em>', 'Dal lunedì al sabato, sali in sella in diretta. <br>La crew pedala con te.'],
]
let index = 0
function change(direction) {
  index = (index + direction + slides.length) % slides.length
  document.querySelectorAll('.photos img').forEach((img,i) => img.classList.toggle('active', i === index))
  const [label,title,description] = slides[index]
  find('small').textContent = label
  find('h1').innerHTML = title
  find('p').innerHTML = description
  find('strong').textContent = '0' + (index + 1)
  find('progress').value = index + 1
}
document.querySelectorAll('.controls button').forEach((button,i) => button.onclick = () => change(i ? 1 : -1))
let start
find('#home').addEventListener('touchstart', e => start = e.touches[0], {passive:true})
find('#home').addEventListener('touchend', e => {
  const end = e.changedTouches[0]
  const dx = end.clientX - start.clientX
  if (Math.abs(dx) > Math.max(55, Math.abs(end.clientY - start.clientY))) change(dx < 0 ? 1 : -1)
})
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const photos = find('.photos')
  if (!location.hash || location.hash === "#home") {
    const easing = "cubic-bezier(.2,.8,.2,1)"
    photos.querySelector("img").animate(
      [{transform:"scale(1.12)"}, {transform:"scale(1)"}],
      {duration:1250, easing}
    )
    const reveal = (selector, delay, offset) => {
      find(selector).animate(
        [{opacity:0, translate:offset}, {opacity:1, translate:"0 0"}],
        {duration:580, delay, easing, fill:"backwards"}
      )
    }
    reveal(".copy small", 0, "-24px 0")
    reveal("h1", 90, "-.45em 0")
    reveal("h1 em", 240, "-.45em 0")
    reveal(".copy p", 370, "0 18px")
    reveal(".actions", 460, "0 18px")
  }
  const scrollHero = () => {
    const fraction = Math.min(1, scrollY / innerHeight)
    photos.style.transform = "translateY("+fraction*23+"%) scale("+(1+fraction*.14)+")"
    copy.style.opacity = Math.max(0,1-fraction*1.6)
  }
  addEventListener("scroll", scrollHero, {passive:true})
  scrollHero()
}
}
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const articles = document.querySelectorAll('.scene>div, #piani h2, .demo>div, figure, .guide .workouts')
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.animate([{opacity:0,translate:'0 45px'}, {opacity:1,translate:'0 0'}], {duration:700,easing:'ease-out'})
      observer.unobserve(entry.target)
    }
  })
  articles.forEach(el => observer.observe(el))
}

const workouts = [
  ['Endurance','Intensità medio-bassa','Mantieni una cadenza costante in pianura e allena la resistenza sulle lunghe distanze.',[1,2,3,3,3,3,3,3,3,2,1]],
  ['Aerobic Training','Intensità medio-bassa','Passa dalla pianura alla salita e impara a dosare lo sforzo in zona aerobica.',[1,2,3,4,3,2,2,3,4,3,1]],
  ['Lezioni a tema','Alta intensità','Segui una playlist, perfeziona una tecnica o pedala lungo un percorso in video.',[1,3,5,2,3,4,5,3,5,4,1]],
  ['Extra','Fuori dalla bike','Completa le pedalate con brevi sequenze di esercizi da eseguire a terra.',[1,2,3,2,1,2,3,2,1,2,3]],
  ['Interval Training','Lavoro e recupero','Alterna sforzi e pause a intervalli programmati per recuperare meglio tra le ripetute.',[1,5,5,1,5,5,1,5,5,1,1]],
  ['Power Strength','Intensità medio-alta','Aumenta la resistenza per simulare una salita e sviluppare forza a ogni pedalata.',[1,1,2,2,3,3,4,4,5,5,6]],
  ['Fartlek','Intensità medio-alta','Cambia velocità, resistenza e tecnica senza intervalli fissi, come su strada.',[1,4,2,5,3,2,4,5,1,4,2]],
  ['Giorno della gara','Intensità altissima','Affronta una gara simulata. Gestisci la fatica lungo il percorso e prepara la volata finale.',[2,3,5,4,3,4,3,4,5,6,6]],
  ['High Performance Training','Alta intensità','Combina le tecniche del programma e mantieni il controllo della pedalata anche sotto sforzo.',[2,4,6,5,6,4,6,5,6,5,2]]
]
const rail = find('#rail')
rail.innerHTML = workouts.map(([name,level,text,profile],i) =>
  `<div class="glass" role="listitem">
    <div class="metrics">0${i+1}<div aria-hidden="true">${profile.map(n=>`<div style="height:${n*5}px"></div>`).join('')}</div></div>
    <h4>${name}</h4><small>${level}</small><p>${text}</p>
  </div>`).join('')
const [prev,next] = document.querySelectorAll('.railhead button')
function updateRail(){
  prev.disabled = rail.scrollLeft < 2
  next.disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2
}
function moveRail(direction){
  const step = rail.children[1].offsetLeft - rail.children[0].offsetLeft
  rail.scrollBy({left:step * direction})
}
prev.onclick = () => moveRail(-1)
next.onclick = () => moveRail(1)
rail.addEventListener('scroll', updateRail, {passive:true})
new ResizeObserver(updateRail).observe(rail)
updateRail()

const method = find('#metodo')
if (method && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const entrance = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue
      target.classList.add('in-view')
      entrance.unobserve(target)
    }
  }, {rootMargin:'0px 0px -24px 0px'})
  method.querySelectorAll('.intro, article, .glass').forEach(el => entrance.observe(el))
}
const rideFilm = find('#metodo video')
if (rideFilm) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const pause = find('#pause-ride')
  let visible = false
  let stopped = false
  function syncRide() {
    if (!visible || document.hidden || stopped || reduced.matches) {
      rideFilm.pause()
      return
    }
    if (!rideFilm.src) rideFilm.src = 'pedalata.mp4'
    rideFilm.play().catch(() => {})
  }
  rideFilm.onplaying = () => {
    pause.hidden = false
    pause.textContent = 'Pausa video'
  }
  pause.onclick = () => {
    stopped = !stopped
    pause.textContent = stopped ? 'Riprendi video' : 'Pausa video'
    syncRide()
  }
  reduced.onchange = () => {
    pause.hidden = reduced.matches
    syncRide()
  }
  document.addEventListener('visibilitychange', syncRide)
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    syncRide()
  }).observe(rideFilm)
}
