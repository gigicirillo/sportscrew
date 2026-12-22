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
