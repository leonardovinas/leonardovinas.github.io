(() => {
  const localFile = location.protocol === 'file:'
  const web = location.protocol === 'https:' || location.protocol === 'http:'
  const previousRoute = document.querySelector('[data-ruta-anterior]')
  if (previousRoute) {
    const destination = new URL(previousRoute.href)
    if (web) destination.pathname = destination.pathname.replace(/index\.html$/, '')
    destination.search = location.search
    destination.hash = location.hash
    location.replace(destination.href)
    return
  }

  if (web && location.pathname.endsWith('/index.html')) {
    history.replaceState(history.state, '', './' + location.search + location.hash)
  }

  // A web server resolves directory indexes. Opening files directly needs the filename.
  if (localFile) {
    for (const element of document.querySelectorAll('a[href], iframe[src]')) {
      const attribute = element.localName === 'a' ? 'href' : 'src'
      const destination = new URL(element.getAttribute(attribute), location.href)
      if (destination.protocol !== 'file:' || !destination.pathname.endsWith('/')) continue
      destination.pathname += 'index.html'
      element.setAttribute(attribute, destination.href)
    }
  }

  const claveDesplazamiento = ruta =>
    'solucionesBernal:desplazar:' + ruta.replace(/\/index\.html$/, '/')

  const movimientoReducido = matchMedia('(prefers-reduced-motion: reduce)')
  let cuadroDesplazamiento

  function cancelarDesplazamiento() {
    cancelAnimationFrame(cuadroDesplazamiento)
  }

  window.addEventListener('wheel', cancelarDesplazamiento, {passive: true})
  window.addEventListener('touchstart', cancelarDesplazamiento, {passive: true})
  window.addEventListener('popstate', cancelarDesplazamiento)
  document.addEventListener('keydown', cancelarDesplazamiento)
  movimientoReducido.addEventListener('change', cancelarDesplazamiento)

  function desplazar(nombre) {
    const destino = [...document.querySelectorAll('[data-seccion]')]
      .find(seccion => seccion.dataset.seccion === nombre)
    if (!destino) return

    cancelarDesplazamiento()
    const raiz = document.documentElement
    const margen = parseFloat(getComputedStyle(raiz).scrollPaddingTop) || 0
    // Las animaciones de entrada modifican la posición visual, pero no el layout.
    let posicion = -margen
    for (let elemento = destino; elemento; elemento = elemento.offsetParent) {
      posicion += elemento.offsetTop
    }
    const maximo = raiz.scrollHeight - raiz.clientHeight
    const final = Math.max(0, Math.min(maximo, posicion))
    const inicio = window.scrollY

    function enfocarDestino() {
      destino.tabIndex = -1
      destino.focus({preventScroll: true})
    }

    if (Math.abs(inicio - final) < 1) {
      enfocarDestino()
      return
    }

    const duracion = movimientoReducido.matches ? 380 : 950
    const suavizar = progreso => progreso * progreso * (3 - 2 * progreso)
    if (typeof desplazarConLenis === 'function' && desplazarConLenis(final, {
      duration: duracion / 1000,
      easing: suavizar,
      onComplete: enfocarDestino
    })) return

    let comienzo
    function avanzar(tiempo) {
      comienzo ??= tiempo
      const progreso = Math.min(1, (tiempo - comienzo) / duracion)
      window.scrollTo({top: inicio + (final - inicio) * suavizar(progreso), behavior: 'instant'})
      if (progreso < 1) {
        cuadroDesplazamiento = requestAnimationFrame(avanzar)
      } else {
        enfocarDestino()
      }
    }
    cuadroDesplazamiento = requestAnimationFrame(avanzar)
  }

  document.addEventListener('click', evento => {
    if (evento.defaultPrevented || evento.button !== 0 || evento.metaKey ||
        evento.ctrlKey || evento.shiftKey || evento.altKey) return
    const control = evento.target.closest('[data-desplazar]')
    if (!control) return

    if (control.localName === 'button') {
      desplazar(control.dataset.desplazar)
      return
    }

    // Al cambiar de página, el destino viaja solo dentro de la pestaña.
    const destino = new URL(control.href)
    if (destino.origin !== location.origin) return
    try {
      sessionStorage.setItem(claveDesplazamiento(destino.pathname), control.dataset.desplazar)
    } catch {
      // El enlace sigue abriendo la página si el almacenamiento está bloqueado.
    }
  })

  let seccionPendiente
  try {
    const clave = claveDesplazamiento(location.pathname)
    seccionPendiente = sessionStorage.getItem(clave)
    if (seccionPendiente) sessionStorage.removeItem(clave)
  } catch {
    // La página también se puede abrir directamente, sin un destino guardado.
  }
  if (seccionPendiente) requestAnimationFrame(() => desplazar(seccionPendiente))
})()
