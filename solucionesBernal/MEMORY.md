# Memoria del proyecto

- Estado: portada y dos demos publicadas como vista previa en GitHub Pages. RF-04 y RF-05 conservan pruebas pendientes.
- Carpeta activa: specs/001-inicio/
- Próximo paso: confirmar el destino comercial de WhatsApp y completar la revisión móvil y de consola en las demos.
- Decisiones: la portada ofrecerá sitios web a comercios de barrio y mostrará una barbería de página única y una panadería con varias páginas. Se cotiza cada proyecto. WhatsApp y HTML/CSS sin dependencias se proponen para la primera versión.
- Errores a evitar: los ejemplos y campos entre corchetes no son requisitos.
- Verificación: enlaces y anclas válidos. Chrome agotó el tiempo de espera. Pendientes consola, teclado y vista móvil.

## Base de la plantilla
- Codex, Claude Code y OpenCode comparten reglas, memoria y especificaciones. Las skills base de Claude Code se sincronizan con .agents/skills.
- La configuración de Chrome DevTools queda preparada para activarse por cliente. La guía está en docs/clientes-ia.md.

## Verificaciones
- 2026-12-18. Nueva copia de MAQUETA1 comprobada con `node --test` (7/7).
- frontend-design y web-design-guidelines instaladas en Claude Code y OpenCode. MCP habilitado en ambos. Codex local pendiente por permisos. La consulta de páginas de Chrome agotó el tiempo de espera.
- 18/12/2026. Distrito incorpora portada fotográfica, relato del club, servicios y navegación al local. ZIP actualizado.
- 18/12/2026. La Miga presenta el obrador, tres categorías y cuatro fotos. ZIP actualizado.
- RF-05. Revisión visual inicial completada en Brave en ambos anchos y recorrido por teclado en escritorio. Pendientes consola y foco móvil.
Portada 18/12/2026 con inicio.css, inicio.js y retrato. Logo provisional. WhatsApp pendiente en inicio.js. Automatización e IA a futuro.

- Rediseño de portada con HTML, CSS y JavaScript. Lenis y ScrollTrigger se cargan desde CDN y la navegación conserva una alternativa local. Verificación en Brave a 375, 761 y 1366 px. WhatsApp comercial pendiente.

- 19/12/2026. GitHub Pages publicó la portada y ambas demos en /solucionesBernal/ con el commit 413f9a8 en main. Recorrido público verificado en Brave. Pendientes el destino comercial de WhatsApp y completar RF-05 en las demos.

- Ajuste local de rutas: los enlaces web usan directorios y conservan anclas y direcciones antiguas. El formulario bloquea envíos nativos. Pasaron 7 pruebas de estructura, 11 comprobaciones y 72 referencias. Próximo paso: prueba visual local cuando esté disponible. La versión pública sigue en 413f9a8.

- Ajuste local aprobado: los botones se desplazan sin escribir fragmentos en la URL. Al ir a una categoría o volver de una demo se recuerda el destino solo en la pestaña. Se verificaron 30 controles, 14 comprobaciones de navegación y 7 pruebas de estructura. Pendiente la revisión visual en navegador.

- Portada local: desplazamiento suave restaurado con Lenis y curva local de respaldo. Se verificó en Brave en escritorio y a 375 px, con dirección limpia, foco visible y consola sin mensajes.
- Transiciones locales de navegación de 950 ms, 380 ms con movimiento reducido y fundido entre páginas compatibles. Verificado el recorrido a Contacto en Brave.
- La portada local usa el mismo PNG de marca en el favicon y en la barra. Ambos se verificaron en Brave.
