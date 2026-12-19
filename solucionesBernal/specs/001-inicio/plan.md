# Plan de implementación aprobado el 18/12/2026

Propongo cinco páginas estáticas con HTML semántico y CSS. Las rutas relativas permiten abrir index.html directamente. Los enlaces y las galerías funcionan sin instalar dependencias del sitio.

| Requisito | Archivos y decisiones | Verificación |
| --- | --- | --- |
| RF-01 | index.html, estilos.css e imagenes/. Portada con servicio, dos vistas previas y acceso a presupuesto. | Reconocer la oferta y abrir las dos demos. |
| RF-02 | barberia/index.html y barberia/estilos.css. Secciones de servicios, horarios y ubicación con identidad propia. | Recorrer las secciones y volver a Ejemplos. |
| RF-03 | panaderia/index.html, productos.html, galeria.html y estilos.css en panaderia/. Usar imágenes locales. | Navegar entre las tres páginas, entrar directamente a Galería y volver a la portada. |
| RF-04 | index.html. Centralizar el enlace de WhatsApp en contacto. Mientras falte el destino, mostrar el aviso de vista previa. | Comprobar el aviso y, con destino confirmado, verificar destinatario y texto editable sin enviar. |
| RF-05 | Las cinco páginas y sus hojas de estilo. Foco visible, textos alternativos y diseño adaptable. | Probar Tab, Mayús+Tab y Enter, consola, imágenes y desbordes a 375 px y en escritorio. |

Registrar los resultados en validation.md. El riesgo principal son enlaces rotos desde las subcarpetas. Si una tarea falla, restaurar solo sus cambios y repetir el recorrido. La entrega será local. La publicación requiere autorización independiente.

## Ajuste local de direcciones y formulario

- RF-01 a RF-03. Enlazar a directorios, añadir Productos y Galería como páginas índice y mantener las direcciones públicas anteriores con compatibilidad para sus anclas. Conservar la apertura directa de archivos con JavaScript.
- RF-04. Mantener el formulario deshabilitado hasta que tenga su manejador y bloquear envíos nativos con CSP. Verificar que preparar el mensaje no ponga datos del formulario en la dirección.
- RF-05. Revisar el recorrido y la consola en escritorio y a 375 px. El alcance de esta actualización es la copia local.
