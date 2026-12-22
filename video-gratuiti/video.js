const modal = document.querySelector('dialog')
const player = modal.querySelector('#player')
if (modal.showModal) {
  document.querySelectorAll('.lessons a').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      const id = new URL(link.href).searchParams.get('v')
      const frame = document.createElement('iframe')
      frame.title = link.querySelector('h2').textContent
      frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'
      frame.allowFullscreen = true
      frame.referrerPolicy = 'strict-origin-when-cross-origin'
      frame.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&playsinline=1&rel=0'
      modal.querySelector('h2').textContent = frame.title
      modal.querySelector('a').href = link.href
      player.replaceChildren(frame)
      modal.showModal()
    })
  })
  modal.querySelector('button').onclick = () => modal.close()
  modal.onclick = event => {
    const box = modal.getBoundingClientRect()
    if (event.target === modal && (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom)) modal.close()
  }
  modal.onclose = () => player.replaceChildren()
}

const track = document.querySelector('.lessons')
const slides = [...track.children]
const counter = document.querySelector('.lesson-nav output')
const slideNumber = n => String(n).padStart(2, '0')
const [previous, next] = document.querySelectorAll('.lesson-nav button')
const stride = () => slides[1].offsetLeft - slides[0].offsetLeft

function updateSlider() {
  const count = Number(getComputedStyle(track).getPropertyValue('--count'))
  const last = slides.length - count
  const index = Math.max(0, Math.min(last, Math.round(track.scrollLeft / stride())))
  const range = count > 1 ? '–' + slideNumber(index + count) : ''
  counter.value = slideNumber(index + 1) + range + ' / ' + slideNumber(slides.length)
  previous.disabled = index === 0
  next.disabled = index === last
}

function moveLesson(step) {
  const index = Math.round(track.scrollLeft / stride()) + step
  track.scrollTo({left: slides[index].offsetLeft - slides[0].offsetLeft})
}
previous.onclick = () => moveLesson(-1)
next.onclick = () => moveLesson(1)
track.addEventListener('scroll', updateSlider, {passive:true})
new ResizeObserver(updateSlider).observe(track)
updateSlider()
