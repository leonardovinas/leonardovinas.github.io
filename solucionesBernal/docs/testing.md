# Estrategia de pruebas

Ejecutá `node --test` en la raíz con Node 24 para controlar la estructura. No requiere instalar paquetes. Si el proyecto adopta otro entorno, documentá sus comandos en la ficha y adaptá el control de integración.

| Cambio | Comprobación mínima |
| --- | --- |
| Regla de negocio | Entrada válida, valor límite y error |
| Datos | Guardar, reabrir y comprobar compatibilidad con datos ficticios previos |
| Interfaz web | Recorrido principal, teclado, consola, escritorio y ancho de 375 px |
| Servicio externo | Respuesta válida, demora y servicio no disponible |
| Corrección | Reproducir el fallo antes y repetir el caso después |

Registrá el resultado por RF en validation.md. Un caso sin ejecutar queda pendiente. Si usás un navegador, aislá los datos de prueba de los reales.
