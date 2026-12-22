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

const workouts = [
  ['Endurance','Intensità medio-bassa','Mantieni una cadenza costante in pianura e allena la resistenza sulle lunghe distanze.','M12 12C9 8 8 7 6 7a5 5 0 0 0 0 10c4 0 8-10 12-10a5 5 0 0 1 0 10c-2 0-3-1-6-5',[1,2,3,3,3,3,3,3,3,2,1]],
  ['Aerobic Training','Intensità medio-bassa','Passa dalla pianura alla salita e impara a dosare lo sforzo in zona aerobica.','M3 10C1 4 8 1 12 6c4-5 11-2 9 4M2 13h5l2-4 4 8 2-4h7M6 17l6 5 6-5',[1,2,3,4,3,2,2,3,4,3,1]],
  ['Lezioni a tema','Alta intensità','Segui una playlist, perfeziona una tecnica o pedala lungo un percorso in video.','M9 17V6l12-3v12M9 10l12-3M9 17a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0M21 15a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0',[1,3,5,2,3,4,5,3,5,4,1]],
  ['Extra','Fuori dalla bike','Completa le pedalate con brevi sequenze di esercizi da eseguire a terra.','M2 10v4m3-7v10M8 5v14m0-7h8m0-7v14m3-12v10m3-7v4',[1,2,3,2,1,2,3,2,1,2,3]],
  ['Interval Training','Lavoro e recupero','Alterna sforzi e pause a intervalli programmati per recuperare meglio tra le ripetute.','M20 14a8 8 0 1 1-16 0 8 8 0 1 1 16 0M10 2h4m-2 0v4m6 2 2-2m-8 8 3-4',[1,5,5,1,5,5,1,5,5,1,1]],
  ['Power Strength','Intensità medio-alta','Aumenta la resistenza per simulare una salita e sviluppare forza a ogni pedalata.','M2 20 9 4l4 7 2-3 5 12ZM8 10l3 2 2-3',[1,1,2,2,3,3,4,4,5,5,6]],
  ['Fartlek','Intensità medio-alta','Cambia velocità, resistenza e tecnica senza intervalli fissi, come su strada.','M2 6h3c6 0 8 12 14 12h3m-3-3 3 3-3 3M2 18h3q2 0 4-3m6-6q2-3 4-3h3m-3-3 3 3-3 3',[1,4,2,5,3,2,4,5,1,4,2]],
  ['Giorno della gara','Intensità altissima','Affronta una gara simulata. Gestisci la fatica lungo il percorso e prepara la volata finale.','M5 22V4c6-5 9 4 16 0v11c-7 4-10-5-16 0M13 5v10M5 9c6-5 9 4 16 0',[2,3,5,4,3,4,3,4,5,6,6]],
  ['High Performance Training','Alta intensità','Combina le tecniche del programma e mantieni il controllo della pedalata anche sotto sforzo.','M14 2 4 14h7l-1 8 10-13h-7Z',[2,4,6,5,6,4,6,5,6,5,2]]
]
const rail = find('#rail')
rail.innerHTML = workouts.map(([name,level,text,icon,profile],i) =>
  `<div class="glass" role="listitem">
    <div class="metrics">
      <svg class="workout-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icon}"/></svg>
      0${i+1}<div aria-hidden="true">${profile.map(n=>`<div style="height:${n*5}px"></div>`).join('')}</div></div>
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

const rideFilm = find('#metodo video')
if (rideFilm) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const startButton = find('#start-ride')
  let visible = false
  let stopped = reduced.matches
  rideFilm.muted = true
  rideFilm.playsInline = true
  function updateControl() {
    startButton.hidden = !visible || document.hidden || !rideFilm.paused
  }
  function syncRide() {
    if (!visible || document.hidden || stopped) {
      rideFilm.pause()
      updateControl()
      return
    }
    if (!rideFilm.src) {
      rideFilm.src = matchMedia('(max-width: 600px)').matches
        ? 'pedalata-mobile.mp4' : 'pedalata.mp4'
    }
    rideFilm.play().catch(updateControl)
  }
  rideFilm.onplaying = updateControl
  rideFilm.onpause = updateControl
  startButton.onclick = () => {
    stopped = false
    syncRide()
  }
  reduced.onchange = () => {
    stopped = reduced.matches
    syncRide()
  }
  window.addEventListener('pageshow', syncRide)
  document.addEventListener('visibilitychange', syncRide)
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    syncRide()
  }).observe(rideFilm)
}

// Use layout positions so our own translations never change the scroll thresholds.
const entries = [...document.querySelectorAll(`
  #metodo > small, .intro > *, .steps article,
  .railhead > *, .glass, .scene:not(.cover) > div > *,
  .demo > img, .demo > div > *, .team > :not(.portraits),
  figure, #piani > *, .faq > *, footer > *
`)].map(el => {
  el.classList.add('scroll-entry')
  return {el, footer:el.parentElement.matches('footer')}
})

const motion = matchMedia('(prefers-reduced-motion: no-preference)')
let frame = 0
let endScroll = 0
function measureEntries(){
  endScroll = document.documentElement.scrollHeight - innerHeight
  const distance = Math.min(innerHeight * .32, 310)
  for (const item of entries) {
    let top = 0
    for (let node = item.el; node; node = node.offsetParent) top += node.offsetTop
    const column = item.el.offsetLeft / innerWidth
    const stagger = item.el.matches('article, figure, .glass') ? Math.min(column, .8) : 0
    item.end = Math.min(endScroll, top - innerHeight + distance * (1 + stagger * .4))
    item.start = Math.min(item.end - 90, top - innerHeight + distance * stagger * .4)
    item.rise = item.footer ? 18 : Math.min(68, distance * .25)
    item.last = null
  }
  scheduleEntries()
}
function drawEntries(){
  frame = 0
  const y = scrollY
  for (const item of entries) {
    const progress = motion.matches ? Math.max(0, Math.min(1, (y-item.start)/(item.end-item.start))) : 1
    if (item.last === progress) continue
    item.last = progress
    const remaining = (1-progress) ** 2
    item.el.style.setProperty('--entry-opacity', progress * (2-progress))
    item.el.style.setProperty('--entry-rise', remaining * item.rise + 'px')
  }
}
function scheduleEntries(){
  if (!frame) frame = requestAnimationFrame(drawEntries)
}
addEventListener('scroll', scheduleEntries, {passive:true})
addEventListener('resize', measureEntries)
motion.addEventListener('change', scheduleEntries)
const layoutObserver = new ResizeObserver(measureEntries)
document.querySelectorAll('main section, footer, #start-ride').forEach(el => layoutObserver.observe(el))
document.fonts.ready.then(measureEntries)
measureEntries()
