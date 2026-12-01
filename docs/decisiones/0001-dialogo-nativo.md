# 0001 · El diálogo usa el elemento dialog del navegador

- Fecha: 2026-12-02
- Estado: aceptada

## Contexto

Necesitamos un diálogo modal para confirmar acciones que no se pueden deshacer,
como quitar una obra única de la cesta (`docs/specs/dialogo-confirmar.md`).
Tiene que cumplir los diez criterios de la especificación: foco al abrir, foco
atrapado dentro, lo de detrás inerte, Escape, foco al cerrar y anuncio del
resultado.

## Decisión

Usamos el elemento `<dialog>` del navegador, abierto con `showModal()`. El
navegador ya hace inerte lo de detrás, mantiene el foco dentro, cierra con
Escape y devuelve el foco al botón que lo abrió. Nosotros solo ponemos el foco
inicial en «mantener» y movemos el foco al título de la cesta cuando el botón
que lo abrió ya no existe.

## Alternativas descartadas

- **Una librería de diálogos.** Resuelve lo mismo, pero añade una dependencia
  que hay que mantener y que no controlamos. AGENTS.md pide no instalar
  dependencias sin preguntar.
- **Un diálogo hecho a mano con `div` y ARIA.** Habría que programar el foco
  atrapado, lo de detrás inerte y Escape. Es donde más errores de accesibilidad
  vemos en las auditorías.

## Consecuencias

- Menos código y menos que probar: lo que hace el navegador no lo programamos.
- Escape lo gestiona el navegador y las pruebas automáticas no lo pueden
  simular: se comprueba con el teclado en cada cambio del diálogo.
- No se cambia el diálogo por otra solución sin un ADR nuevo que sustituya a
  este.
