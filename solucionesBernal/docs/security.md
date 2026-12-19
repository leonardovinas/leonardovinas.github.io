# Revisión de seguridad

- Antes de diseñar, enumerá qué información se necesita, quién puede verla y cuándo se elimina. Usá datos sintéticos en las pruebas.
- Revisá que cada operación con datos privados compruebe los permisos donde se procesa. Documentá las acciones permitidas por rol.
- Separá configuración pública de secretos. Los valores enviados al navegador son visibles. Revisá los archivos preparados para Git antes de confirmar.
- Documentá dependencias y permisos nuevos, su finalidad y quién los mantiene. Otorgá a cada agente solo el acceso necesario para su tarea.
- Antes de entregar, verificá que logs y errores omitan datos sensibles y que exista una recuperación probada si se almacenan datos. Anotá evidencia y pendientes en validation.md.
