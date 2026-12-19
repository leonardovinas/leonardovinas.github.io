# Usar la plantilla con Codex, Claude Code y OpenCode

Abrí la raíz de tu copia de MAQUETA1 en el cliente que prefieras. Los tres comparten AGENTS.md, MEMORY.md, docs y specs. Si cambiás de herramienta, abrí una sesión en la misma carpeta y pedile que retome la tarea anotada en MEMORY.md.

| Cliente local | Cómo abrirlo desde la raíz | Skills y perfiles |
| --- | --- | --- |
| Codex | Ejecutá `codex` o abrí la carpeta en su cliente local. Si solicita confianza, revisá la carpeta antes de aceptarla. | Las skills viven en `.agents/skills/`. Pedí `$sdd` o `$plan-cambio`. Los perfiles `planner`, `implementer` y `reviewer` están en `.codex/agents/`. |
| Claude Code | Ejecutá `claude`. El archivo `CLAUDE.md` importa las reglas de `AGENTS.md`. | Las skills viven en `.claude/skills/`. Usá `/sdd` o `/plan-cambio`. Los perfiles están en `.claude/agents/` y podés comprobarlos con `/agents`. |
| OpenCode 2 | Ejecutá `opencode`. | Lee las skills en `.agents/skills/`. Podés pedir «Usá la skill sdd» o usar `/feature` y `/review`. Los perfiles están en `.opencode/agents/`, incluido el coordinador. |

Podés empezar con el mensaje del README y un solo asistente. Si querés delegar, pedí expresamente el perfil que necesitás y detallá la tarea. Por ejemplo, «Usá el perfil reviewer para comprobar RF-01 y devolveme los hallazgos».

Las skills base tienen una copia para Claude Code. Al modificar una skill base, aplicá el mismo cambio en ambos directorios. Las pruebas de estructura verifican que coincidan. Las [skills externas](herramientas.md#instalar-skills-al-inicio) se instalan eligiendo los clientes que quieras usar.

## Activar Chrome DevTools MCP

La plantilla trae la configuración de proyecto para los tres clientes y deja el servidor desactivado hasta que lo necesites. Hace falta Chrome, Node.js con `npx` y conexión para descargar el paquete. Usá el navegador con páginas del proyecto durante la prueba.

| Cliente | Activar en la copia del proyecto | Comprobar después de reiniciar |
| --- | --- | --- |
| Codex local | Cambiá `enabled = false` a `enabled = true` en [.codex/config.toml](../.codex/config.toml). La sesión debe confiar en el proyecto para cargar la configuración. | Ejecutá `/mcp` en la sesión del proyecto. |
| Claude Code | Quitá `"chrome-devtools"` de `disabledMcpjsonServers` en [settings.json](../.claude/settings.json), dejando el arreglo vacío si era la única entrada. El servidor está definido en [.mcp.json](../.mcp.json). Aprobalo si Claude Code lo pide. | Ejecutá `/mcp` en la sesión del proyecto. |
| OpenCode 2 | Cambiá `"disabled": true` a `"disabled": false` en [opencode.json](../opencode.json). | Usá `/mcps` o ejecutá `opencode mcp list` desde la raíz. |

Cuando se conecte, pedile que abra la web de prueba, revise la consola y pruebe el ancho móvil. Estas configuraciones corresponden al cliente local. En una sesión alojada, usá las herramientas de navegador y los servidores disponibles en ese entorno.

Los comandos MCP de Codex y Claude Code están preparados para Windows. Si llevás la copia a macOS o Linux, cambiá `cmd.exe` por `npx` y quitá los tres argumentos iniciales (`/d`, `/c` y `npx`). En Codex también podés quitar `env_vars`, que enumera variables de Windows.

## Agregar otro MCP

Sumá solo la entrada del servidor nuevo. Así podés agregarlo para un cliente o para los tres sin perder los demás ajustes.

| Cliente | Dónde agregarlo |
| --- | --- |
| Codex | Nueva tabla `[mcp_servers.nombre]` en `.codex/config.toml`. Usá `command` y `args` para un servidor local, o `url` para HTTP. |
| Claude Code | Nueva entrada bajo `mcpServers` en `.mcp.json`. Usá el transporte indicado por el proveedor. |
| OpenCode 2 | Nueva entrada bajo `mcp.servers` en `opencode.json`. Usá `type: local` y `command`, o `type: remote` y `url`. |

Seguí las instrucciones de autenticación del proveedor y mantené los tokens fuera de los archivos versionados. Para OpenCode 1, consultá el [ejemplo de configuración anterior](herramientas.md#configurar-mcp-al-inicio).

Documentación oficial de [Codex](https://learn.chatgpt.com/docs/config-file/config-basic), [Claude Code](https://code.claude.com/docs/en/settings) y [OpenCode](https://opencode.ai/docs/mcp-servers/).
