# Tokens de Arte Norte

Fuente: las variables de Figma (colecciones Paleta, Roles y Medidas). Los roles apuntan a la
paleta y los componentes solo usan roles.

## Contraste por parejas

Texto: 4,5:1. Bordes de controles y foco: 3:1 (WCAG 1.4.3 y 1.4.11).

| Rol | Sobre | Contraste | Mínimo | ¿Cumple? |
|---|---|---|---|---|
| `color-text-primary` | `color-background-page` | 18,10:1 | 4,5:1 | Sí |
| `color-text-primary` | `color-background-card` | 15,93:1 | 4,5:1 | Sí |
| `color-text-secondary` | `color-background-page` | 7,00:1 | 4,5:1 | Sí |
| `color-text-secondary` | `color-background-card` | 6,16:1 | 4,5:1 | Sí |
| `color-text-tertiary` | `color-background-page` | 5,33:1 | 4,5:1 | Sí |
| `color-text-tertiary` | `color-background-card` | 4,69:1 | 4,5:1 | Sí |
| `color-action` | `color-background-page` | 18,10:1 | 3:1 | Sí |
| `color-action` | `color-background-card` | 15,93:1 | 3:1 | Sí |
| `color-on-action` | `color-action` | 18,10:1 | 4,5:1 | Sí |
| `color-brand` | `color-background-page` | 6,32:1 | 4,5:1 | Sí |
| `color-focus` | `color-background-page` | 6,32:1 | 3:1 | Sí |
| `color-focus` | `color-background-card` | 5,56:1 | 3:1 | Sí |
| `color-border` | `color-background-page` | 7,00:1 | 3:1 | Sí |
| `color-border` | `color-background-card` | 6,16:1 | 3:1 | Sí |
| `color-error` | `color-background-error` | 5,75:1 | 4,5:1 | Sí |
| `color-success` | `color-background-success` | 5,67:1 | 4,5:1 | Sí |

## Decisiones

- **Texto terciario.** Con `gris-400` daba 3,36:1 sobre blanco y 2,96:1 sobre crema: no llegaba a
  4,5:1. Opciones: apuntar el rol a `gris-600` (cumple, pero se pierde la diferencia con el texto
  secundario) o un gris nuevo en la paleta. Elegimos `gris-500` (#6B6B6B): 5,33:1 sobre blanco y
  4,69:1 sobre crema, y sigue siendo más suave que el secundario.
