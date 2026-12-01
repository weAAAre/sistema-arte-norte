import { useEffect, useId, useRef } from 'react';
import { Button } from '../Button/Button';
import { IconClose } from '../Icon/icons';
import './ConfirmDialog.css';

/**
 * Diálogo del patrón «Confirmar una acción».
 * Especificación: docs/specs/dialogo-confirmar.md
 * Decisión: docs/decisiones/0001-dialogo-nativo.md
 */
export function ConfirmDialog({
  open,
  title,
  children,
  actionLabel,
  keepLabel,
  onConfirm,
  onClose,
}) {
  const dialogRef = useRef(null);
  const keepRef = useRef(null);
  const titleId = useId();
  const textId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.returnValue = '';
      dialog.showModal();
      // Criterio 1: el foco empieza en la opción que no destruye nada.
      keepRef.current?.focus();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    // Escape, «Cerrar» y «mantener» cierran sin hacer la acción. El navegador
    // devuelve el foco al botón que abrió el diálogo (criterio 7).
    const handleClose = () => {
      if (dialog.returnValue === 'confirm') onConfirm?.();
      else onClose?.();
    };
    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
  }, [onConfirm, onClose]);

  return (
    <dialog
      ref={dialogRef}
      className="an-dialog"
      aria-labelledby={titleId}
      aria-describedby={textId}
    >
      <div className="an-dialog__header">
        <h2 id={titleId} className="an-dialog__title">
          {title}
        </h2>
        <Button
          variant="secondary"
          icon={<IconClose />}
          label="Cerrar"
          onClick={() => dialogRef.current?.close('cancel')}
        />
      </div>
      <p id={textId} className="an-dialog__text">
        {children}
      </p>
      <div className="an-dialog__actions">
        <Button
          ref={keepRef}
          variant="secondary"
          onClick={() => dialogRef.current?.close('cancel')}
        >
          {keepLabel}
        </Button>
        <Button onClick={() => dialogRef.current?.close('confirm')}>{actionLabel}</Button>
      </div>
    </dialog>
  );
}
