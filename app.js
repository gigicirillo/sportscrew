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
  document.querySelectorAll('.photos img:not(.light-show)').forEach((img,i) => img.classList.toggle('active', i === index))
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
    photos.querySelectorAll('img:first-child, .cycling, .light-show').forEach(layer => layer.animate(
      [{transform:"scale(1.12)"}, {transform:"scale(1)"}],
      {duration:1250, easing}
    ))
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

const rail = find('#rail')
if (rail) {
  const workouts = [
    ['Endurance','Intensità medio-bassa','Mantieni una cadenza costante in pianura e allena la resistenza sulle lunghe distanze.','endurance.svg',[1,2,3,3,3,3,3,3,3,2,1]],
    ['Aerobic Training','Intensità medio-bassa','Passa dalla pianura alla salita e impara a dosare lo sforzo in zona aerobica.','aerobic-training.svg',[1,2,3,4,3,2,2,3,4,3,1]],
    ['Lezioni a tema','Alta intensità','Segui una playlist, perfeziona una tecnica o pedala lungo un percorso in video.','lezioni-a-tema.svg',[1,3,5,2,3,4,5,3,5,4,1]],
    ['Extra','Fuori dalla bike','Completa le pedalate con brevi sequenze di esercizi da eseguire a terra.','extra.svg',[1,2,3,2,1,2,3,2,1,2,3]],
    ['Interval Training','Lavoro e recupero','Alterna sforzi e pause a intervalli programmati per recuperare meglio tra le ripetute.','interval-training.svg',[1,5,5,1,5,5,1,5,5,1,1]],
    ['Power Strength','Intensità medio-alta','Aumenta la resistenza per simulare una salita e sviluppare forza a ogni pedalata.','power-strength.svg',[1,1,2,2,3,3,4,4,5,5,6]],
    ['Fartlek','Intensità medio-alta','Cambia velocità, resistenza e tecnica senza intervalli fissi, come su strada.','fartlek.svg',[1,4,2,5,3,2,4,5,1,4,2]],
    ['Giorno della gara','Intensità altissima','Affronta una gara simulata. Gestisci la fatica lungo il percorso e prepara la volata finale.','giorno-della-gara.svg',[2,3,5,4,3,4,3,4,5,6,6]],
    ['High Performance Training','Alta intensità','Combina le tecniche del programma e mantieni il controllo della pedalata anche sotto sforzo.','high-performance-training.svg',[2,4,6,5,6,4,6,5,6,5,2]]
  ]
  const iconBase = new URL('icone/', document.currentScript.src)
  rail.innerHTML = workouts.map(([name,level,text,icon,profile],i) =>
    `<div class="glass" role="listitem">
      <div class="metrics">
        <img class="workout-icon" src="${iconBase}${icon}" alt="" width="42" height="42">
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

}

const rideFilm = find('#metodo video, .cover video')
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
      const file = matchMedia('(max-width: 600px)').matches
        ? 'pedalata-mobile.mp4' : 'pedalata.mp4'
      rideFilm.src = new URL(file, rideFilm.poster).href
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
  #metodo > small, .intro > *, .steps,
  .railhead > *, .glass, .scene:not(.cover) > div > *,
  .journey img, .stage > *, .team > :not(.portraits),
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
    const travel = item.el.closest("#metodo") ? Math.min(distance, innerHeight * .23) : distance
    item.end = Math.min(endScroll, top - innerHeight + travel * (1 + stagger * .4))
    item.start = Math.min(item.end - 90, top - innerHeight + distance * stagger * .4)
    item.rise = item.footer ? 18 : Math.min(68, distance * .25)
    item.last = null
  }
  scheduleEntries()
}
const stages = [...document.querySelectorAll('.journey li')]
function updateJourney(){
  const cursor = innerHeight * .56
  const markers = stages.map(step => {
    const rect = step.getBoundingClientRect()
    return rect.top + parseFloat(getComputedStyle(step, '::before').width) / 2
  })
  stages.forEach((step, i) => {
    const passed = !motion.matches || cursor >= markers[i]
    step.classList.toggle('reached', passed)
    if (i + 1 < stages.length) {
      const fraction = (cursor - markers[i]) / (markers[i+1] - markers[i])
      step.style.setProperty('--progress', motion.matches ? Math.min(1, Math.max(0, fraction)) : 1)
    }
  })
}
function drawEntries(){
  if (stages.length) updateJourney()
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

// Some browsers settle on a neighbouring snap point during fragment navigation.
const lessonLink = find('.scroll-cue[href="#lezioni"]')
lessonLink?.addEventListener('click', event => {
  if (matchMedia("(pointer:coarse), (max-width:850px)").matches) return
  if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  const destination = find('section#lezioni')
  const controller = new AbortController()
  const check = setTimeout(() => {
    controller.abort()
    if (location.hash !== lessonLink.hash) return
    const offset = destination.getBoundingClientRect().top - find('header').getBoundingClientRect().bottom
    if (Math.abs(offset) > 2) destination.scrollIntoView({block: 'start', behavior: 'instant'})
  }, 1000)
  function cancel() {
    clearTimeout(check)
    controller.abort()
  }
  for (const type of ['wheel', 'touchstart', 'pointerdown', 'keydown']) {
    window.addEventListener(type, cancel, {signal: controller.signal, passive: true})
  }
})

for (const film of document.querySelectorAll('.cycling')) {
  const slide = film.closest('.photos') && film.previousElementSibling
  let visible = false
  function syncFilm() {
    if (!visible || !motion.matches || document.hidden || (slide && !slide.classList.contains('active'))) {
      film.pause()
      film.classList.remove('playing')
      return
    }
    film.muted = true
    if (!film.src) film.src = film.dataset.src
    film.play().catch(() => film.classList.remove('playing'))
  }
  film.onplaying = () => film.classList.add('playing')
  film.onerror = () => film.classList.remove('playing')
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    syncFilm()
  }).observe(film)
  if (slide) new MutationObserver(syncFilm).observe(slide, {attributes:true, attributeFilter:['class']})
  motion.addEventListener('change', syncFilm)
  document.addEventListener('visibilitychange', syncFilm)
  window.addEventListener('pageshow', syncFilm)
}
