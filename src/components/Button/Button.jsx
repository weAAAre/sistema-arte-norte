import './Button.css';

/**
 * Botón del sistema de Arte Norte.
 *
 * Es un <button> de verdad. Si solo lleva icono, `label` es obligatorio:
 * es el nombre que anuncia el lector de pantalla.
 */
export function Button({
  variant = 'primary',
  children,
  icon,
  label,
  disabled = false,
  type = 'button',
  ...props
}) {
  const iconOnly = !children;
  return (
    <button
      type={type}
      className={`an-button an-button--${variant}${iconOnly ? ' an-button--icon-only' : ''}`}
      disabled={disabled}
      aria-label={iconOnly ? label : undefined}
      {...props}
    >
      {icon && (
        <span className="an-button__icon" aria-hidden="true">
          {icon}
        </span>
      )}
      {children}
    </button>
  );
}
