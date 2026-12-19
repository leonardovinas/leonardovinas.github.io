# Herramientas opcionales

- En cualquier asistente podés pegar el cuerpo de .codex/prompts/feature.md o review.md y reemplazar $ARGUMENTS por tu pedido. Si no aparecen como comandos, usalos como texto.
- En OpenCode se incluyen .opencode/commands/feature.md y review.md para /feature y /review. Ejemplo: /feature agregar un filtro por categoría.
- Los perfiles de .opencode/agents separan coordinación, planificación, implementación y revisión. Si usás un solo asistente, seguí esas fases en docs/flujo.md.
- .agents/skills/sdd/SKILL.md resume el procedimiento repetible. Si tu herramienta no lo detecta, indicá la ruta en el pedido.
- Para verificar una web, usá Chrome DevTools mediante MCP si ya está conectado o hacé la revisión manual. Abrí la página, completá el recorrido, probá un error, revisá la consola y repetí a 375 px y en escritorio. Comprobá foco, textos y desplazamiento horizontal. Registrá resultados reales en tasks.md.
- Antes de usar perfiles o conexiones revisá los permisos en tu herramienta. No copies credenciales de otro proyecto.

Consultá la [guía de los tres clientes](clientes-ia.md) para usar las skills y perfiles nativos.

## Instalar skills al inicio

Abrí una terminal en la raíz de la copia del proyecto. La CLI de Skills requiere Node.js 22.20 o superior, `npx` y acceso a Internet. Podés verificar la versión con `node --version`.

Ejecutá los comandos que correspondan y seleccioná los asistentes que uses (Codex, Claude Code y OpenCode) si aparece el selector. La instalación es local al proyecto por defecto.

```powershell
npx skills add https://github.com/anthropics/skills --skill frontend-design
npx skills add https://github.com/vercel-labs/skills --skill find-skills
npx skills add https://github.com/mattpocock/skills --skill grill-me
npx skills add https://github.com/vercel-labs/agent-skills --skill web-design-guidelines
npx skills add https://github.com/obra/superpowers --skill systematic-debugging
```

| Skill | Cuándo usarla |
| --- | --- |
| `frontend-design` | Al definir y construir la interfaz. |
| `find-skills` | Cuando necesitás descubrir una skill para una tarea específica. |
| `grill-me` | Cuando hay que aclarar requisitos o revisar un plan mediante preguntas. |
| `web-design-guidelines` | Cuando ya hay una interfaz y querés revisar su accesibilidad y usabilidad. |
| `systematic-debugging` | Cuando un fallo requiere investigar la causa. Para un caso sencillo, la plantilla ya incluye `debugging`. Elegí una guía para ese fallo. |

Al terminar, usá `npx skills list` para comprobar qué quedó instalado. Ejemplo de pedido después de instalar: «Usá `grill-me` para revisar el alcance de mi web. Haceme una pregunta por vez».

[Documentación de la CLI de Skills](https://github.com/vercel-labs/skills)

## Configurar MCP al inicio

Para Codex y Claude Code, seguí el [paso de activación de tu cliente](clientes-ia.md#activar-chrome-devtools-mcp).

### Chrome DevTools en OpenCode 2

La copia del proyecto trae [opencode.json](../opencode.json) con el servidor desactivado. Activá Chrome DevTools si querés que el asistente compruebe la interfaz, la consola o la vista móvil. Necesitás Google Chrome, Node.js con `npx` y acceso a Internet para la primera descarga.

1. En la raíz de la copia, abrí el archivo de configuración y cambiá `"disabled": true` por `"disabled": false` en `chrome-devtools`.
2. Reiniciá OpenCode desde esa carpeta. El comando usa `npx` para obtener e iniciar el servidor cuando OpenCode intenta conectarse. La opción `--no-usage-statistics` desactiva el envío de estadísticas de uso del MCP.
3. Ejecutá `opencode mcp list` para verificar el estado. Si conecta, pedile que abra tu página de prueba y compruebe la consola y la vista a 375 px.

Si usás **OpenCode 1**, la entrada va directamente dentro de `mcp`. Este es el bloque para esa versión.

```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "chrome-devtools": {
      "type": "local",
      "command": ["npx", "-y", "chrome-devtools-mcp@latest", "--no-usage-statistics"]
    }
  }
}
```

Si ya existe configuración en el proyecto, incorporá solo la entrada del servidor en la sección correspondiente.

### Agregar otro servidor MCP

En OpenCode 2, agregá otra entrada con un nombre propio dentro de `mcp.servers`, al lado de `chrome-devtools`. Para un servidor **local**, usá `"type": "local"` y el arreglo `command` indicado por el proveedor. Para uno **remoto**, usá `"type": "remote"` y su `url` oficial. Si requiere autenticación, seguí las instrucciones del proveedor y mantené los tokens fuera del archivo del proyecto. Reiniciá OpenCode y ejecutá `opencode mcp list` para verificar la conexión.

[Configuración de servidores MCP en OpenCode](https://opencode.ai/docs/mcp-servers/) · [Chrome DevTools MCP](https://github.com/ChromeDevTools/chrome-devtools-mcp)

## Verificación y automatización
- Con OpenCode 2.6.1, ejecutá `opencode debug agents --standalone` en la copia para comprobar los perfiles. El planificador prepara documentos de la función. El implementador registra la evidencia y el revisor devuelve observaciones de solo lectura.
- GitHub Actions ejecuta .github/workflows/plantilla.yml al subir cambios, abrir una solicitud de integración o iniciarlo manualmente si está habilitado. Solo prueba la estructura. Agregá las pruebas del producto al definir su tecnología.
- Si retirás algún perfil opcional, ajustá tests/plantilla.test.js para reflejar esa decisión.
