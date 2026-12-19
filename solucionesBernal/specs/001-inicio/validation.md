# Validación de la función

Versión, entorno y fecha: Primera versión local, Windows, 18/12/2026

| Requisito | Tarea | Prueba y pasos | Esperado | Observado | Estado |
| --- | --- | --- | --- | --- | --- |
| RF-01 | T1 | Inspeccionar portada y enlaces | Dos demos | Dos destinos válidos | Cumplido |
| RF-02 | T2 | Revisar contenido y retorno | Servicios, horarios, ubicación y regreso | Contenido y ancla verificados | Cumplido |
| RF-03 | T3 | Resolver enlaces relativos | Tres páginas vinculadas | Todos los archivos y anclas existen | Cumplido |
| RF-04 | T4 | Revisar contacto sin destino | Aviso de vista previa | Aviso presente | Cumplido |
| RF-04 | T4 | Consultar por WhatsApp | Mensaje editable | Falta destino comercial | Pendiente |
| RF-05 | T5 | Probar consola, teclado y anchos de 375 y 1366 px | Recorrido sin errores | Chrome agotó el tiempo de espera en dos intentos | Bloqueado |

Estados posibles: pendiente, cumplido, fallido o bloqueado. Agregá una fila por caso límite. Explicá los bloqueos y cualquier prueba omitida.

Veredicto: pendiente. Revisá los criterios de cierre de spec.md antes de dar por terminada la función.

## Control de la plantilla

- 2026-12-18. `node --test` desde la nueva copia de MAQUETA1. 7 pruebas de estructura aprobadas y 0 fallidas.
- 2026-12-18. Ficha y borrador de la primera entrega actualizados. `node --test` aprobó 7/7 pruebas de estructura. La validación funcional sigue pendiente.

## Preparación del 18/12/2026

Se compararon los archivos de ambas skills con los ZIP oficiales. Chrome DevTools MCP 1.17.0 respondió a la inicialización y enumeró 38 herramientas. La prueba list_pages agotó el tiempo de espera de 20 segundos. Pendiente confirmar la conexión desde los clientes.
- 18/12/2026. RF-02 rediseñado. Enlaces y anclas resueltos, ZIP verificado y 7/7 controles de estructura aprobados. RF-05 pendiente por errores de inicio del navegador.
- 18/12/2026. RF-03. Se comprobaron archivos, anclas, estado de navegación, integridad del ZIP y 7/7 controles de estructura. RF-05 sigue pendiente por errores al iniciar Chrome.
- RF-05 parcial. Brave mostró las cinco vistas iniciales a 375 y 1366 px. Se recorrieron por teclado ambas demos, Productos, Galería y los retornos. Pendiente revisar consola y foco en móvil.
18/12/2026. Portada en Brave a 375 y 1366 px. Anclas, cambio de tema y mensaje de prueba correctos. ZIP verificado. 7 pruebas de estructura aprobadas. Sin envío real.

- Rediseño de portada. Brave a 375 px con movimiento reducido y a 761 y 1366 px con Lenis y ScrollTrigger activos. Verificados tema, navegación al contacto, separación del Canvas, Escape en menú, mensaje con datos ficticios y testimonios ocultos. Se abrieron ambas demos. Se comprobó la conservación de rutas, atributos e IDs y de la lógica del formulario y menú. node --test 7/7. Pendiente envío a WhatsApp comercial.

- 19/12/2026. Preparación para GitHub Pages bajo /solucionesBernal/. Se compararon por hash los 13 archivos de la copia y se verificaron 67 referencias locales. Las 7 pruebas de node --test pasaron. Git y curl no pudieron resolver GitHub desde la terminal. Se abrió la carga en Brave. Pendientes el commit, el despliegue y la revisión de la URL pública.

- 19/12/2026. Publicación en GitHub Pages, commit 413f9a8 en main y ejecución 50444361334 exitosa. Se abrieron la URL pública, Distrito, Inicio, Productos y Galería de La Miga. Se probaron los enlaces de regreso. Brave mostró foco visible en la tarjeta de Distrito con Tab y abrió ambas demos con Enter. A 375 px se probó en la portada la apertura del menú y su cierre con Escape. La consola de la portada mostró 0 mensajes durante esa revisión. Pendiente completar la consola y el recorrido móvil de las demos para RF-05. El aviso de WhatsApp en vista previa se comprobó en la URL pública.

## Direcciones y formulario en la copia local

- RF-01 a RF-03. Se resolvieron 72 referencias internas desde ocho documentos, incluidos los enlaces anteriores y la animación independiente que enlaza a la portada. Se verificaron archivos, hojas de estilo, imágenes referenciadas y anclas. Se simularon la normalización de index.html, las redirecciones de La Miga y la apertura por file://.
- RF-04. La política CSP bloquea el envío nativo del formulario y los controles están deshabilitados hasta que se instala el manejador que cancela el envío. Se verificó la estructura y el orden en el código. Sigue pendiente probar con JavaScript habilitado y deshabilitado en el navegador.
- RF-05. La comprobación visual, el teclado y la consola de este ajuste quedaron pendientes porque el acceso del navegador al servidor local fue rechazado.
- Pasaron las 7 pruebas de node --test, los controles de sintaxis de rutas.js e inicio.js y 11 comprobaciones ejecutadas sin navegador. GitHub Pages exige HTTPS en el dominio vigente. La actualización se hizo solo en la copia local.

## Navegación local sin fragmentos

- Se comprobaron cinco páginas y 30 controles HTML. Los controles internos son botones, los enlaces entre páginas tienen rutas limpias y las secciones de destino ya no usan identificadores navegables por fragmento.
- Pasaron 14 comprobaciones en un entorno simulado. Contacto desplaza y enfoca su sección sin cambiar la dirección. Abrir /#contacto no activa ningún desplazamiento. También se comprobaron la preferencia de movimiento reducido, el desplazamiento al volver de las demos, las categorías de La Miga y la alternativa cuando el navegador bloquea el almacenamiento.
- Pasaron las 7 pruebas de estructura y los controles de sintaxis de rutas.js e inicio.js. Pendientes las pruebas de entorno real con consola, teclado y ancho de 375 px.

## Recuperación del desplazamiento suave

- RF-05. En la vista local de Brave, Contacto llevó al formulario en escritorio. A 375 px, Tab y Enter desde el menú llevaron a Soluciones, cerraron el menú y dejaron el foco visible en el destino. La dirección se mantuvo en la raíz y la consola mostró 0 mensajes durante el recorrido de la portada.
- Pasaron las 7 pruebas de estructura, la comprobación de sintaxis y 14 comprobaciones simuladas de Lenis, interpolación local, foco, cancelación y movimiento reducido. Continúa pendiente el recorrido completo de RF-05 en las demos.
- RF-05. Brave local mostró una posición intermedia entre Inicio y Contacto y luego el formulario. Tab alcanzó la consulta. Se accionó el menú a 375 px con Tab y Enter. Consola sin mensajes. Pasaron node --test y la sintaxis de ambos scripts. Pendiente comprobar visualmente el fundido entre documentos.
- RF-01. Favicon y marca de la barra visibles en Brave en la portada local. El PNG se comparte en ambos lugares. Pasaron 7 pruebas de estructura.
