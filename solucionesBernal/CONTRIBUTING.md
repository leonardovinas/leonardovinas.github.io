# Cómo colaborar

Iniciá un repositorio propio en la copia cuando decidas usar Git. Comprobá su raíz con `git rev-parse --show-toplevel` antes de preparar archivos.

1. Vinculá el cambio a un RF o informe de error. Usá una rama corta como feat/002-busqueda o fix/filtro-vacio.
2. Revisá `git status --short` y `git diff`. Prepará solo archivos relacionados. Leé `git diff --cached`.
3. Ejecutá las [pruebas](docs/testing.md). Usá mensajes concretos como «fix: recuperar el catálogo al limpiar el filtro».
4. En equipo, abrí una revisión con evidencia y riesgos. Si trabajás solo, usá la misma lista antes de integrar.
5. Actualizá el historial y seguí la [guía de entrega](docs/deployment.md). No publiques ni subas cambios sin autorización.
