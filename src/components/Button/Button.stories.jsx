import { Button } from './Button';
import { IconClose, IconTrash } from '../Icon/icons';

export default {
  title: 'Componentes/Botón',
  component: Button,
  args: { children: 'Quitar de la cesta', variant: 'primary', disabled: false },
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary'] },
    icon: { control: false },
  },
};

export const Principal = {};

export const Secundario = { args: { variant: 'secondary', children: 'Mantener en la cesta' } };

export const Desactivado = { args: { disabled: true } };

export const ConIcono = {
  name: 'Con icono',
  args: { variant: 'secondary', icon: <IconTrash /> },
};

export const SoloIcono = {
  name: 'Solo icono',
  args: { variant: 'secondary', children: undefined, icon: <IconClose />, label: 'Cerrar' },
};
