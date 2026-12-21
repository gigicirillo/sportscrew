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
  const articles = document.querySelectorAll('article, .scene>div, #piani h2')
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.animate([{opacity:0,translate:'0 45px'}, {opacity:1,translate:'0 0'}], {duration:700,easing:'ease-out'})
      observer.unobserve(entry.target)
    }
  })
  articles.forEach(el => observer.observe(el))
  function update() {
    const fraction = Math.min(1, scrollY / innerHeight)
    photos.style.transform = 'translateY('+fraction*23+'%) scale('+(1+fraction*.14)+')'
    copy.style.opacity = Math.max(0,1-fraction*1.6)
  }
  addEventListener('scroll', update, {passive:true})
  update()
}
