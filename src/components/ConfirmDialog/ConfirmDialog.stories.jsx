import { useEffect, useRef, useState } from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { Button } from '../Button/Button';
import { ConfirmDialog } from './ConfirmDialog';

export default {
  title: 'Componentes/Diálogo de confirmación',
  component: ConfirmDialog,
  parameters: { layout: 'padded' },
};

const OBRAS = ['Arco', 'Lunas', 'Dos torres'];

/** Una cesta mínima para probar el diálogo: no es la cesta de la tienda. */
function CestaDePrueba() {
  const [obras, setObras] = useState(OBRAS);
  const [pendiente, setPendiente] = useState(null);
  const [anuncio, setAnuncio] = useState('');
  const [enfocarTitulo, setEnfocarTitulo] = useState(false);
  const tituloRef = useRef(null);

  useEffect(() => {
    // Criterio 8: el botón que abrió el diálogo ya no existe; el foco va al título.
    if (enfocarTitulo) {
      tituloRef.current?.focus();
      setEnfocarTitulo(false);
    }
  }, [enfocarTitulo]);

  return (
    <section>
      <h1 ref={tituloRef} tabIndex={-1}>
        Tu cesta ({obras.length} {obras.length === 1 ? 'obra' : 'obras'})
      </h1>
      <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 'var(--space-3)' }}>
        {obras.map((obra) => (
          <li key={obra} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
            <span style={{ minWidth: '8rem' }}>{obra}</span>
            <Button
              variant="secondary"
              aria-label={`Quitar de la cesta: ${obra}`}
              onClick={() => setPendiente(obra)}
            >
              Quitar de la cesta
            </Button>
          </li>
        ))}
      </ul>
      {/* Criterio 9: la región existe antes de que cambie su texto. */}
      <p role="status">{anuncio}</p>
      <ConfirmDialog
        open={pendiente !== null}
        title={`¿Quitar «${pendiente ?? ''}» de tu cesta?`}
        actionLabel="Quitar de la cesta"
        keepLabel="Mantener en la cesta"
        onClose={() => setPendiente(null)}
        onConfirm={() => {
          setObras((actuales) => actuales.filter((o) => o !== pendiente));
          setAnuncio(`Has quitado ${pendiente} de tu cesta`);
          setPendiente(null);
          setEnfocarTitulo(true);
        }}
      >
        Es una pieza única: si la quitas, otra persona podrá comprarla.
      </ConfirmDialog>
    </section>
  );
}

export const Abierto = {
  args: {
    open: true,
    title: '¿Quitar «Arco» de tu cesta?',
    children: 'Arco, de Lucía Vera · 1.340 €. Es una pieza única: si la quitas, otra persona podrá comprarla.',
    actionLabel: 'Quitar de la cesta',
    keepLabel: 'Mantener en la cesta',
  },
};

export const EnUnaCesta = {
  name: 'En una cesta de prueba',
  render: () => <CestaDePrueba />,
};

// Escape (criterio 5) lo gestiona el navegador y una prueba simulada no lo
// dispara: se comprueba con el teclado.
export const Mantener = {
  name: 'Prueba · mantener y Cerrar',
  render: () => <CestaDePrueba />,
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    const quitarArco = canvas.getByRole('button', { name: 'Quitar de la cesta: Arco' });

    await step('1 · Al abrirse, el foco está en «Mantener en la cesta»', async () => {
      await userEvent.click(quitarArco);
      const dialogo = await canvas.findByRole('dialog', { name: '¿Quitar «Arco» de tu cesta?' });
      await expect(within(dialogo).getByRole('button', { name: 'Mantener en la cesta' })).toHaveFocus();
    });

    await step('7 · «Mantener» cierra sin quitar y el foco vuelve a «Quitar»', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Mantener en la cesta' }));
      await waitFor(() => expect(canvas.queryByRole('dialog')).toBeNull());
      await expect(quitarArco).toHaveFocus();
      await expect(canvas.getByRole('heading', { level: 1 })).toHaveTextContent('3 obras');
    });

    await step('6 · «Cerrar» tiene nombre y no quita la obra', async () => {
      await userEvent.click(quitarArco);
      const dialogo = await canvas.findByRole('dialog');
      await userEvent.click(within(dialogo).getByRole('button', { name: 'Cerrar' }));
      await waitFor(() => expect(canvas.queryByRole('dialog')).toBeNull());
      await expect(canvas.getByRole('heading', { level: 1 })).toHaveTextContent('3 obras');
    });
  },
};

export const Confirmar = {
  name: 'Prueba · confirmar',
  render: () => <CestaDePrueba />,
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Quitar de la cesta: Arco' }));
    const dialogo = await canvas.findByRole('dialog');

    await step('8 · Al confirmar, el foco va al título de la cesta', async () => {
      await userEvent.click(within(dialogo).getByRole('button', { name: 'Quitar de la cesta' }));
      await waitFor(() => expect(canvas.getByRole('heading', { level: 1 })).toHaveFocus());
      await expect(canvas.getByRole('heading', { level: 1 })).toHaveTextContent('2 obras');
    });

    await step('9 · Se anuncia el resultado', async () => {
      await expect(canvas.getByRole('status')).toHaveTextContent('Has quitado Arco de tu cesta');
    });
  },
};
