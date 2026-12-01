import { useEffect, useRef, useState } from 'react';
import { Button } from '../components/Button/Button';
import { ConfirmDialog } from '../components/ConfirmDialog/ConfirmDialog';
import { IconTrash } from '../components/Icon/icons';
import './TuCesta.css';

// Las obras de la pantalla «Tu cesta» de Figma. Las imágenes son las mismas
// formas, dibujadas en SVG.
const OBRAS = [
  {
    id: 'arco',
    titulo: 'Arco',
    autoria: 'Lucía Vera',
    precio: 1340,
    alt: 'Un arco de color teja sobre fondo crema.',
    dibujo: <path d="M28 104V60a32 32 0 0 1 64 0v44H76V60a16 16 0 0 0-32 0v44z" fill="#C8553D" />,
  },
  {
    id: 'lunas',
    titulo: 'Lunas',
    autoria: 'Lucía Vera',
    precio: 690,
    alt: 'Dos círculos que se tocan, uno negro y otro gris, sobre fondo crema.',
    dibujo: (
      <>
        <circle cx="46" cy="52" r="24" fill="#161616" />
        <circle cx="78" cy="72" r="18" fill="#8C8C8C" />
      </>
    ),
  },
  {
    id: 'dos-torres',
    titulo: 'Dos torres',
    autoria: 'Hierro',
    precio: 2100,
    alt: 'Dos rectángulos verticales, uno verde y otro teja más bajo, sobre fondo crema.',
    dibujo: (
      <>
        <rect x="30" y="30" width="24" height="74" fill="#1E6B3A" />
        <rect x="66" y="48" width="24" height="56" fill="#A63D2A" />
      </>
    ),
  },
];

const euros = (n) =>
  new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0, useGrouping: 'always' }).format(n);

export function TuCesta() {
  const [obras, setObras] = useState(OBRAS);
  const [pendiente, setPendiente] = useState(null);
  const [anuncio, setAnuncio] = useState('');
  const [enfocarTitulo, setEnfocarTitulo] = useState(false);
  const tituloRef = useRef(null);

  useEffect(() => {
    if (enfocarTitulo) {
      tituloRef.current?.focus();
      setEnfocarTitulo(false);
    }
  }, [enfocarTitulo]);

  const total = obras.reduce((suma, obra) => suma + obra.precio, 0);

  return (
    <div className="cesta">
      <header>
        <p className="cesta__marca">Arte Norte</p>
      </header>
      <main>
        <h1 ref={tituloRef} tabIndex={-1} className="cesta__titulo">
          Tu cesta ({obras.length} {obras.length === 1 ? 'obra' : 'obras'})
        </h1>
        <ul className="cesta__obras">
          {obras.map((obra) => (
            <li key={obra.id} className="cesta__obra">
              <svg className="cesta__imagen" viewBox="0 0 120 120" role="img" aria-label={obra.alt}>
                {obra.dibujo}
              </svg>
              <div className="cesta__datos">
                <h2 className="cesta__obra-titulo">{obra.titulo}</h2>
                <p className="cesta__autoria">{obra.autoria}</p>
                <p className="cesta__precio">{euros(obra.precio)}</p>
              </div>
              <Button
                variant="secondary"
                icon={<IconTrash />}
                aria-label={`Quitar de la cesta: ${obra.titulo}`}
                onClick={() => setPendiente(obra)}
              >
                Quitar de la cesta
              </Button>
            </li>
          ))}
        </ul>
        <p role="status" className="cesta__anuncio">
          {anuncio}
        </p>
        <div className="cesta__total">
          <p className="cesta__total-texto">Total: {euros(total)}</p>
          <Button>Ir al pago</Button>
        </div>
      </main>
      <ConfirmDialog
        open={pendiente !== null}
        title={`¿Quitar «${pendiente?.titulo ?? ''}» de tu cesta?`}
        actionLabel="Quitar de la cesta"
        keepLabel="Mantener en la cesta"
        onClose={() => setPendiente(null)}
        onConfirm={() => {
          setObras((actuales) => actuales.filter((o) => o.id !== pendiente.id));
          setAnuncio(`Has quitado ${pendiente.titulo} de tu cesta`);
          setPendiente(null);
          setEnfocarTitulo(true);
        }}
      >
        {pendiente &&
          `${pendiente.titulo}, de ${pendiente.autoria} · ${euros(pendiente.precio)}. Es una pieza única: si la quitas, otra persona podrá comprarla.`}
      </ConfirmDialog>
    </div>
  );
}
