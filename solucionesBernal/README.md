# MAQUETA1 · Del primer pedido a la entrega

**Para empezar, duplicá esta carpeta completa fuera del curso.** Renombrá la copia, abrila como raíz en tu editor y comprobá que incluya las carpetas con punto. Trabajá en la copia. No hace falta instalar nada para definir el proyecto.

## 0. Elegí el cliente y prepará las herramientas

Abrí la copia en Codex, Claude Code u OpenCode. Consultá la [guía de los tres clientes](docs/clientes-ia.md) para usar los perfiles, skills y MCP de cada uno.

Para una web, podés empezar con `grill-me` para aclarar el alcance y `frontend-design` para diseñar la interfaz. Consultá los [comandos de instalación](docs/herramientas.md#instalar-skills-al-inicio) y ejecutalos desde la raíz de tu nuevo proyecto.

Para revisar la web, podés [activar Chrome DevTools](docs/clientes-ia.md#activar-chrome-devtools-mcp) en el cliente que elijas.

## 1. Pegá este mensaje en tu asistente

> Leé AGENTS.md y MEMORY.md. Mi idea es [contá tu idea en una frase]. Haceme una pregunta por vez, empezando por quién va a usar el producto y qué necesita lograr. Usá la ficha del proyecto para elegir un nivel y explicame qué dejarías para después. Presentame el alcance y la primera especificación con un ejemplo de éxito y uno de error. Esperá mi aprobación antes de planificar. Todavía no programes.

## 2. Elegí cuánto proceso necesitás

| Nivel | Ejemplo | Qué usar |
| --- | --- | --- |
| Básico | Sitio informativo | Ficha, primera especificación, plan breve y prueba manual |
| Intermedio | Catálogo con datos guardados | Lo anterior más arquitectura, pruebas de regresión y recuperación |
| Avanzado | Servicio con cuentas y permisos | Lo anterior más decisiones técnicas, revisión de accesos y despliegue ensayado |

El nivel depende del riesgo. Si una página empieza a recibir información personal, revisá el nivel aunque tenga una sola pantalla.

## 3. Revisá el resultado de cada etapa

- [Ficha del proyecto](docs/proyecto.md) y [principios](docs/constitution.md). Acordá qué entra en la primera versión.
- [Primera función](specs/001-inicio/spec.md). Definí qué debería pasar. Después aprobá el plan y sus tareas.
- [Flujo de trabajo](docs/flujo.md). Implementá de a una tarea y revisá la evidencia.
- [Herramientas opcionales](docs/herramientas.md) y [colaboración](CONTRIBUTING.md). Podés trabajar con un solo asistente.

Para comprobar la copia con Node instalado, ejecutá `node --test` desde la raíz. Estas pruebas verifican la plantilla. El producto tendrá sus propias pruebas cuando exista código.

Al entregar tu proyecto, adaptá este README con su propósito, instalación, uso y pruebas. Conservá la guía de trabajo en docs.
