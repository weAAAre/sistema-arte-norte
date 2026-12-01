# Sistema de diseño de Arte Norte

Librería de componentes accesibles de Arte Norte, la tienda de arte del módulo 6
del intensivo de Diseño accesible de weAAAre. Es la librería que se construye en
el módulo 8, con React, Vite y Storybook.

- **Storybook publicado:** https://arte-norte-storybook.vercel.app
- **Diseño en Figma:** https://www.figma.com/design/cG4LQeErHQzHR46VSAhTt2
  (duplícalo en tu cuenta para trabajar con tu copia)

## Puntos de partida por lección

Si te pierdes en una lección, empieza la siguiente desde aquí. Cada rama es el
proyecto tal como queda al terminar esa lección:

| Rama | Cómo queda el proyecto |
|---|---|
| `paso-8.2` | Proyecto de Vite con AGENTS.md, CLAUDE.md, el glosario y los permisos |
| `paso-8.3` | Tokens en `src/tokens/tokens.css` y la tabla de contraste en `docs/tokens.md` |
| `paso-8.4` | Storybook con su MCP y el componente Button |
| `paso-8.5` | La especificación del diálogo con su plan |
| `paso-8.6` | El diálogo de confirmación, sus pruebas y el primer ADR |
| `paso-8.7` | La página «Tu cesta», lista para publicar en Vercel |

Para descargar una rama: elígela en el selector de ramas de GitHub, pulsa
«Code» y «Download ZIP». Después, en la carpeta descargada:

```bash
npm install
npm run storybook
```

## Comandos

- `npm run storybook`: abre Storybook en http://localhost:6006
- `npx storybook tools test run`: pasa las pruebas, incluidas las de accesibilidad
- `npm run build-storybook`: genera la versión publicable en `storybook-static`

Para conectar Claude Code a Storybook (con Storybook arrancado):

```bash
claude mcp add --transport http storybook http://localhost:6006/mcp
```
