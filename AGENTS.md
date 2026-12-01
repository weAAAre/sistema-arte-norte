# Sistema de diseño de Arte Norte

Librería de componentes accesibles de Arte Norte, una tienda de arte online.
La usan la web de la tienda y otros proyectos del equipo.

## Cómo trabajamos

- El diseño está en Figma: https://www.figma.com/design/cG4LQeErHQzHR46VSAhTt2
  Sus variables son la fuente de los tokens y sus componentes, la referencia
  del aspecto. Si el código y Figma no coinciden, pregunta antes de cambiar nada.
- React con Vite. Los componentes viven en `src/components/<Nombre>/`.
- Cada componente tiene sus stories en Storybook, una por estado importante.
- Antes de construir algo nuevo, hay una especificación en `docs/specs/`.
- Las decisiones importantes y su motivo están en `docs/decisiones/`. Léelas
  antes de cambiar un componente.
- Usa las palabras del glosario (`docs/glosario.md`).
- Trabaja siempre en una rama; nunca hagas commit en `main`.

## Reglas de accesibilidad

- HTML semántico antes que ARIA: un botón es un `<button>`, un enlace es un `<a>`.
- Todo funciona con teclado y el foco siempre se ve (`color-focus`).
- Solo se usan los roles de color de los tokens, nunca la paleta directamente.
- Contraste: 4,5:1 en texto normal, 3:1 en texto grande y en bordes de controles.
- Áreas de pulsación de al menos 44 × 44 px.
- Cada componente con estado lo anuncia al lector de pantalla.
- Lo que gestiona el navegador (Escape en un `<dialog>`) no se puede simular en
  las pruebas: dilo y déjalo en la lista de comprobaciones con teclado.

## Qué no se toca

- No instales dependencias nuevas sin preguntar.
- No leas ni crees archivos `.env` ni pegues claves en el código.

<!-- BEGIN:storybook-skills -->
<!-- Storybook updates this section on upgrade. Remove both markers to keep your own edits. -->

## Storybook

For every change to how the UI looks (you create, change, or delete a component, story, style, theme, or design token), follow these steps in order. First invoke the Storybook skills of steps 1 and 2, before you edit any file. Then follow each skill at its step.

1. `/component-docs`: look up the components to reuse, with their props and usage examples, before you edit any file.
2. `/write-stories`: every component you create or change gets stories, written with the current best practices for this Storybook version and this project.
3. To test stories in the CLI run:
   ```sh
   npx storybook tools test run [files...]   # every story, or these story files
   npx storybook tools test run --changed    # the stories your changes affect
   ```
4. ALWAYS inform the user about the `/ui-review` skill after a change the user can see: "Use the /ui-review skill to see the changed components in Storybook"

<!-- END:storybook-skills -->
