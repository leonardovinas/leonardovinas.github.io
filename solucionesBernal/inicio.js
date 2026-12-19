const whatsapp = ''
const $ = selector => document.querySelector(selector)
const root = document.documentElement
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)')
let smoothScroll
let motionContext
const menu = $('#menu')
const compact = matchMedia('(max-width:1024px)')
function setMenu(open) {
  menu.setAttribute('aria-expanded',String(open))
  menu.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú')
}
menu.hidden=false
menu.addEventListener('click',()=>setMenu(menu.getAttribute('aria-expanded')!=='true'))
document.addEventListener('click',event=>{
  if(!menu.contains(event.target)) setMenu(false)
})
document.addEventListener('keydown',event=>{
  if(event.key==='Escape' && menu.getAttribute('aria-expanded')==='true'){
    setMenu(false)
    menu.focus()
  }
})
compact.addEventListener('change',()=>setMenu(false))
const header = $('header')
let headerHeight = 0
function updateHeaderColor() {
  const scroll = Math.max(0, window.scrollY)
  const progress = headerHeight > 0 ? Math.min(scroll / headerHeight, 1) : 0
  header.style.setProperty('--header-scroll', (progress * 100) + '%')
  header.classList.toggle('scrolled', scroll > headerHeight)
}
function measureHeader() {
  headerHeight = header.getBoundingClientRect().height
  root.style.setProperty('--header-height', headerHeight + 'px')
  updateHeaderColor()
}
measureHeader()
new ResizeObserver(measureHeader).observe(header)
window.addEventListener('scroll', updateHeaderColor, {passive:true})
let sectionScrollFrame
function cancelSectionScroll() {
  cancelAnimationFrame(sectionScrollFrame)
}
window.addEventListener('wheel', cancelSectionScroll, {passive:true})
window.addEventListener('touchstart', cancelSectionScroll, {passive:true})
window.addEventListener('popstate', cancelSectionScroll)
document.addEventListener('keydown', cancelSectionScroll)
document.addEventListener('click', event => {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
      event.ctrlKey || event.shiftKey || event.altKey) return
  const link = event.target.closest('a[href^="#"]')
  if (!link) return
  const target = document.getElementById(link.hash.slice(1))
  if (!target) return

  event.preventDefault()
  cancelSectionScroll()
  const start = window.scrollY
  const offset = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0
  let destination = -offset
  // Read layout offsets so a ScrollTrigger reveal cannot shift the destination.
  for (let element = target; element; element = element.offsetParent) {
    destination += element.offsetTop
  }
  const maxScroll = root.scrollHeight - root.clientHeight
  const end = Math.max(0, Math.min(maxScroll, destination))
  if (location.hash !== link.hash) history.pushState(null, '', link.hash)

  function focusDestination() {
    if (!target.hasAttribute('tabindex')) target.tabIndex = -1
    target.focus({preventScroll:true})
  }
  if (smoothScroll) {
    smoothScroll.scrollTo(end,{duration:.65, onComplete:focusDestination})
    return
  }

  const started = performance.now()
  function step(timestamp) {
    const progress = Math.min(1, (timestamp - started) / 520)
    const eased = progress * progress * (3 - 2 * progress)
    window.scrollTo({top:start + (end - start) * eased, behavior:'instant'})
    if (progress < 1) {
      sectionScrollFrame = requestAnimationFrame(step)
    } else {
      focusDestination()
    }
  }
  sectionScrollFrame = requestAnimationFrame(step)
})
const theme = $('#theme')
function setTheme(light) {
  root.dataset.theme = light ? 'light' : 'dark'
  theme.textContent = light ? '☾' : '☼'
  theme.setAttribute('aria-label','Activar modo '+(light?'oscuro':'claro'))
}
try {setTheme(localStorage.getItem('tema')==='claro')} catch {setTheme(false)}
theme.onclick=()=>{
  setTheme(root.dataset.theme !== 'light')
  try {localStorage.setItem('tema',root.dataset.theme === 'light'?'claro':'oscuro')} catch {}
  draw()
}
document.querySelectorAll('.tools img').forEach(img=>{
  img.onerror=()=>img.hidden=true
  if(img.complete&&!img.naturalWidth) img.hidden=true
})
const observer=new ResizeObserver(entries=>{
  for(const {target,contentRect} of entries){
    target.style.setProperty('--desktop-scale', contentRect.width / 1500)
    target.style.setProperty('--phone-scale', contentRect.width / 1600)
  }
})
document.querySelectorAll('.devices').forEach(el=>observer.observe(el))
const form=$('form'), send=$('#enviar')
const url='https://wa.me/'+whatsapp
if(whatsapp){
  $('#aviso').hidden=true
  document.querySelectorAll('.direct').forEach(a=>a.href=url)
}
form.oninput=e=>{
  e.target.setCustomValidity('')
  send.hidden=true
  $('output').textContent=''
}
form.onsubmit=e=>{
  e.preventDefault()
  const lines=['Hola Leonardo, quiero cotizar una página web.']
  for(const field of form.querySelectorAll('input,textarea')){
    if(!field.value.trim()){
      field.setCustomValidity('Completá este campo.')
      field.reportValidity()
      return
    }
    lines.push(field.parentNode.firstChild.textContent+': '+field.value.trim())
  }
  const msg=lines.join('\n')
  $('output').textContent=msg
  if(whatsapp){send.href=url+'?text='+encodeURIComponent(msg);send.hidden=false}
}
const art = $('.art')
const canvas = art.querySelector('canvas')
const ctx = canvas.getContext('2d')
const mobile = matchMedia('(max-width:760px)')
let time = 0, dx = 0, dy = 0, targetX = 0, targetY = 0, visible = true, last = 0
const darkColors = ['#63b9ff', '#ad84ff', '#ff9a5a']
const lightColors = ['#175cb7', '#6742c4', '#be4c0b']
const sphereRadius = .37
const spherePerspective = .18

function nearby(nodes, radius, maxLinks) {
  const pairs = new Map()
  nodes.forEach(([x, y, z], a) => {
    nodes.map(([px, py, pz], b) => ({b, distance: Math.hypot(x-px, y-py, z-pz)}))
      .filter(({b, distance}) => a !== b && distance < radius)
      .sort((first, second) => first.distance - second.distance)
      .slice(0, maxLinks)
      .forEach(({b}) => {
        const from = Math.min(a, b), to = Math.max(a, b)
        pairs.set(from + ':' + to, [from, to])
      })
  })
  return [...pairs.values()]
}

const sphere = Array.from({length:142}, (_, index) => {
  const y = 1-2*(index+.5)/142, radius = Math.sqrt(1-y*y)
  return [radius*Math.cos(index*2.399963),y,radius*Math.sin(index*2.399963)]
})
const edges = nearby(sphere,.48,5)

const neonSprites = new Map()
function neonSprite(color) {
  if (neonSprites.has(color)) return neonSprites.get(color)
  const sprite = document.createElement('canvas')
  const center = 32
  sprite.width = sprite.height = center * 2
  const paint = sprite.getContext('2d')
  const halo = paint.createRadialGradient(center, center, 0, center, center, center)
  halo.addColorStop(0, '#fff')
  halo.addColorStop(.12, '#fff')
  halo.addColorStop(.24, color)
  halo.addColorStop(.43, color + '85')
  halo.addColorStop(.70, color + '26')
  halo.addColorStop(1, color + '00')
  paint.fillStyle = halo
  paint.fillRect(0, 0, sprite.width, sprite.height)
  neonSprites.set(color, sprite)
  return sprite
}

function drawNeonPoint(x, y, color, radius) {
  ctx.drawImage(neonSprite(color), x - radius, y - radius, 2 * radius, 2 * radius)
}

function draw() {
  const size = canvas.clientWidth
  if (!ctx || !size) return
  const ratio = canvas.width / size
  ctx.setTransform(ratio,0,0,ratio,size*ratio/2,size*ratio/2)
  ctx.clearRect(-size/2,-size/2,size,size)
  const colors = root.dataset.theme === 'light' ? lightColors : darkColors
  const turn = time*.35+dx*.95
  const pitch = .22+dy*.8
  const cosTurn = Math.cos(turn), sinTurn = Math.sin(turn)
  const cosPitch = Math.cos(pitch), sinPitch = Math.sin(pitch)
  const points = sphere.map(([x,y,z]) => {
    const rx = x*cosTurn-z*sinTurn
    const depth = z*cosTurn+x*sinTurn
    const ry = y*cosPitch-depth*sinPitch
    const rz = depth*cosPitch+y*sinPitch
    const scale = size*sphereRadius/(1-rz*spherePerspective)
    return [rx*scale,ry*scale,rz]
  })

  ctx.lineWidth = 1
  edges.forEach(([from,to], edge) => {
    const [x,y,z] = points[from], [nx,ny,nz] = points[to]
    ctx.globalAlpha = .16+.18*Math.max(0,(z+nz)/2)
    ctx.strokeStyle = colors[edge%5===0 ? 1 : 0]
    ctx.beginPath()
    ctx.moveTo(x,y)
    ctx.lineTo(nx,ny)
    ctx.stroke()

    if (edge%7 !== 0) return
    const phase = (time*.53+edge*.373)%1
    const colorIndex = edge % 3
    ctx.globalAlpha = Math.sin(phase*Math.PI)*.86*(colorIndex === 0 ? .3 : 1)
    drawNeonPoint(x+(nx-x)*phase, y+(ny-y)*phase, colors[colorIndex], 12)
  })
  points.forEach(([x,y,z], node) => {
    const colorIndex = node%11===0 ? 2 : node%4===0 ? 1 : 0
    ctx.globalAlpha = (.68+z*.27)*(colorIndex === 0 ? .3 : 1)
    drawNeonPoint(x, y, colors[colorIndex], 8+z*2.5)
  })
  ctx.globalAlpha = 1
}
function resize(){
  canvas.width=canvas.height=Math.round(canvas.clientWidth*Math.min(devicePixelRatio,2))
  draw()
}
let spherePositionFrame
function updateSpherePosition() {
  spherePositionFrame = undefined
  const bounds = art.getBoundingClientRect()
  const viewWidth = root.clientWidth
  const viewHeight = window.innerHeight
  const distance = Math.min(viewHeight * .72, bounds.height + headerHeight)
  const progress = Math.max(0, Math.min(1, window.scrollY / Math.max(1, distance)))
  const eased = progress * progress * (3 - 2 * progress)
  const x = (viewWidth / 2 - bounds.left - bounds.width / 2) * eased
  const y = (viewHeight / 2 - bounds.top - bounds.height / 2) * eased
  // The projected globe uses only part of the square canvas.
  const diameter = bounds.width * 2 * sphereRadius / Math.sqrt(1 - spherePerspective ** 2)
  const targetScale = diameter > 0 ? viewWidth * .70 / diameter : 1

  art.style.setProperty('--sphere-x', x + 'px')
  art.style.setProperty('--sphere-y', y + 'px')
  art.style.setProperty('--sphere-scale', 1 + (targetScale - 1) * eased)
  art.style.setProperty('--sphere-glow', (1 - eased) ** 2)
  art.parentElement.style.setProperty('--hero-glow', (1 - eased) ** 2)
  art.style.setProperty('--sphere-opacity', 1 - .76 * eased)
  art.style.setProperty('--sphere-ring', 1 - eased)
}
function scheduleSpherePosition() {
  if (spherePositionFrame === undefined) {
    spherePositionFrame = requestAnimationFrame(updateSpherePosition)
  }
}
window.addEventListener('scroll', scheduleSpherePosition, {passive:true})
window.addEventListener('resize', scheduleSpherePosition)
new ResizeObserver(scheduleSpherePosition).observe(art)
scheduleSpherePosition()
window.addEventListener('resize',resize)
window.addEventListener('pointermove',e=>{
  if(e.pointerType==='mouse'){
    targetX = e.clientX/innerWidth-.5
    targetY = e.clientY/innerHeight-.5
  }
})
new IntersectionObserver(([entry])=>visible=entry.isIntersecting).observe(canvas)
function animate(now){
  if(visible&&now-last>(mobile.matches?48:30)){
    const elapsed = Math.min(now-last,65)
    time += elapsed/1000
    const ease = 1 - Math.exp(-elapsed/115)
    dx += (targetX-dx)*ease
    dy += (targetY-dy)*ease
    last=now
    draw()
  }
  requestAnimationFrame(animate)
}
resize();requestAnimationFrame(animate)

function attachPointerEffects() {
  for (const card of document.querySelectorAll('.cards article')) {
    card.addEventListener('pointermove', event => {
      if (event.pointerType !== 'mouse' || motionPreference.matches) return
      const rect = card.getBoundingClientRect()
      card.style.setProperty('--spot-x', (event.clientX - rect.left) + 'px')
      card.style.setProperty('--spot-y', (event.clientY - rect.top) + 'px')
    })
  }
  for (const button of document.querySelectorAll('.cta')) {
    button.addEventListener('pointermove', event => {
      if (event.pointerType !== 'mouse' || motionPreference.matches) return
      const rect = button.getBoundingClientRect()
      button.style.setProperty('--magnet-x', ((event.clientX - rect.left - rect.width/2)*.11) + 'px')
      button.style.setProperty('--magnet-y', ((event.clientY - rect.top - rect.height/2)*.16) + 'px')
    })
    button.addEventListener('pointerleave', () => {
      button.style.removeProperty('--magnet-x')
      button.style.removeProperty('--magnet-y')
    })
  }
}

let scrollClock
function configureMotion() {
  const { gsap, ScrollTrigger, Lenis } = window
  root.classList.toggle('paused', motionPreference.matches)
  motionContext?.revert()
  if (scrollClock) scrollClock()
  smoothScroll?.destroy()
  smoothScroll = undefined
  scrollClock = undefined
  if (motionPreference.matches) return

  if (gsap && ScrollTrigger) gsap.registerPlugin(ScrollTrigger)
  if (Lenis) {
    const instance = new Lenis({
      prevent: node => node.id === 'principal' || node.closest?.('.tools')
    })
    smoothScroll = instance
    if (gsap) {
      if (ScrollTrigger) instance.on('scroll', ScrollTrigger.update)
      const tick = seconds => instance.raf(seconds * 1000)
      gsap.ticker.add(tick)
      scrollClock = () => gsap.ticker.remove(tick)
    } else {
      let frame
      function tick(timestamp) {
        instance.raf(timestamp)
        frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
      scrollClock = () => cancelAnimationFrame(frame)
    }
  }
  if (!gsap) return
  motionContext = gsap.context(() => {
    if (window.scrollY < headerHeight) {
      gsap.from('.hero h1, .hero p, .hero .actions, .hero .art', {
        y: 28, opacity: 0, duration: .8, ease: 'power3.out', stagger: .10,
        clearProps: 'opacity,transform'
      })
    }
    if (!ScrollTrigger) return
    for (const element of document.querySelectorAll('.block, .cards article, .demo')) {
      if (element.getBoundingClientRect().top < innerHeight * .92) continue
      gsap.from(element, {
        y: 28, opacity: 0, duration: .8, ease: 'power3.out',
        clearProps: 'opacity,transform',
        scrollTrigger: { trigger: element, start: 'top 92%', once: true }
      })
    }
  })
}
attachPointerEffects()
configureMotion()
motionPreference.addEventListener('change', configureMotion)
