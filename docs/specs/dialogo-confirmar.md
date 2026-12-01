# Diálogo de confirmación

## Para quién y por qué

En Arte Norte cada obra es única. Si alguien quita una obra de su cesta por
error, otra persona puede comprarla. Antes de una acción que no se puede
deshacer (quitar de la cesta, retirar una puja, borrar una dirección) pedimos
confirmación, y lo hacemos siempre igual para que quien usa teclado o lector
de pantalla aprenda un solo comportamiento.

## Qué hace

Un diálogo modal con título, un texto y dos botones del sistema (Button).
Diseño: el componente «Diálogo de confirmación» en Figma
(https://www.figma.com/design/cG4LQeErHQzHR46VSAhTt2?node-id=3-2).

Propiedades:
- título: la pregunta, con el nombre de la obra («¿Quitar «Arco» de tu cesta?»).
- texto: qué pasa si se confirma.
- acción: el texto del botón que confirma («Quitar de la cesta»).
- mantener: el texto del botón que no hace nada («Mantener en la cesta»).
- Nunca «Sí» y «No»: los botones dicen la acción.

Tiene además un botón de cerrar con icono.

## Cómo sabremos que está bien

1. Cuando se abre, el foco está en el botón «mantener».
2. Cuando se abre, el lector de pantalla anuncia que es un diálogo y lee su título.
3. Mientras está abierto, Tab y Mayúsculas + Tab solo recorren el diálogo.
4. Mientras está abierto, lo de detrás no responde al ratón ni al teclado.
5. Cuando se pulsa Escape, el diálogo se cierra sin hacer la acción.
6. El botón de cerrar tiene el nombre accesible «Cerrar» y no hace la acción.
7. Cuando se cierra sin confirmar, el foco vuelve al botón que lo abrió.
8. Cuando se confirma y el botón que lo abrió ya no existe (la obra ha salido
   de la cesta), el foco va al título de la cesta.
9. Cuando se confirma, se anuncia el resultado: «Has quitado Arco de tu cesta».
10. Se usan solo los roles de los tokens, el foco se ve en todos los botones y
    cada botón mide al menos 44 × 44 px.

## Fuera de alcance

- La cesta, los favoritos y las direcciones: solo construimos el diálogo y las
  stories que lo prueban.
- Animaciones de entrada y salida.

## Preguntas abiertas

- ¿Un clic fuera del diálogo lo cierra? **Respuesta:** no. Solo se cierra con
  «Mantener en la cesta», con «Cerrar» o con Escape, para que nadie lo cierre
  sin querer.
- ¿Cómo se ve en una pantalla de móvil? **Respuesta:** ocupa el ancho de la
  pantalla menos un margen de `space-3` y los botones se apilan, con «Mantener
  en la cesta» arriba.

## Plan

1. `src/components/ConfirmDialog/ConfirmDialog.jsx` con el elemento `<dialog>`
   del navegador abierto con `showModal()`: así lo de detrás queda inerte
   (criterio 4), Tab no sale del diálogo (3) y Escape lo cierra (5).
2. El título es un `<h2>` conectado con `aria-labelledby` (2) y el texto, con
   `aria-describedby`.
3. Al abrirse, el foco va a «mantener» con `autoFocus` (1).
4. «Cerrar» es un Button de solo icono con `label="Cerrar"` (6).
5. Al cerrarse sin confirmar, el foco vuelve al botón que lo abrió (7). Al
   confirmar, quien usa el diálogo decide adónde va el foco (8): la propiedad
   `onConfirm` lo hace después de quitar la obra.
6. El anuncio del resultado (9) es una región `role="status"` de la cesta, que
   ya está en la página antes de cambiar su texto.
7. Solo roles de los tokens, foco con `focus-width` y `focus-offset`, y Button
   para los botones (10).
8. Stories: el diálogo abierto, y una cesta de prueba con tres obras para
   comprobar los criterios 7, 8 y 9. Pruebas de interacción para 1, 5, 6 y 7.
