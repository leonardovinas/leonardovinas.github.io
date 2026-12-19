# Arquitectura

Dibujá el recorrido de una acción real desde la interfaz hasta los datos y de vuelta. Identificá qué puede fallar en cada paso.

| Componente y ruta | Responsabilidad | Entrada y salida | Qué ocurre si falla |
| --- | --- | --- | --- |
| [nombre] | [una función] | [datos] | [respuesta y recuperación] |

Indicá dónde se controlan permisos, qué servicios externos intervienen y qué datos persisten. Si la decisión es costosa de revertir, copiá [la plantilla de decisión](decisions/plantilla.md) con un número y nombre.
