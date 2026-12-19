# Trabajar por requisitos

1. **Entrevista.** Leé la ficha y preguntá solo lo que falte. Acordá nivel, primera acción útil, límites y forma de probar. Registrá el acuerdo en docs/proyecto.md.
2. **Especificación.** Usá la carpeta activa de MEMORY.md. Definí requisitos funcionales (RF) observables. Revisá contradicciones, casos límite y principios. Presentá la propuesta y registrá la aprobación real en spec.md.
3. **Plan.** Asociá cada RF a archivos, tareas y pruebas. Explicá los riesgos y cómo volver atrás. Esperá la aprobación del plan y las tareas antes de implementar.
4. **Ejecución.** Trabajá en una tarea por vez. Escribí primero una prueba si es viable. En caso contrario definí pasos manuales antes de editar. Si falla, dejá la tarea abierta. Si cambia el alcance, actualizá y volvé a aprobar lo afectado.
5. **Cierre.** Anotá en validation.md el resultado observado por RF. Cerrá solo con evidencia suficiente. Actualizá tareas, memoria y CHANGELOG.md. Registrá decisiones duraderas en docs/decisions/.

## Ejemplo de una entrega verificable

Para un catálogo, RF-01 pide mostrar “Sin resultados” ante una búsqueda sin coincidencias. T1 implementa el estado vacío. El control consiste en buscar una palabra ausente y luego vaciar el filtro. Deben reaparecer todos los productos. Registrá lo observado, incluso si solo falla el segundo paso.

## Siguiente cambio

- Función nueva. Copiá templates/feature/ en specs/ con el siguiente número libre y un nombre corto, por ejemplo 002-busqueda. Actualizá la carpeta activa en MEMORY.md sin borrar el historial.
- Error reproducible. Copiá templates/bugfix/informe.md en una nueva carpeta numerada junto con los documentos de función. Vinculá el RF afectado y probá que no vuelva a fallar.
- Ajuste de texto sin cambio funcional. Basta un plan breve, revisar la vista afectada y actualizar la memoria. No abras una especificación nueva.
