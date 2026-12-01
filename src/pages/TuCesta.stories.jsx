import { expect, within } from 'storybook/test';
import { TuCesta } from './TuCesta';

export default {
  title: 'Páginas/Tu cesta',
  component: TuCesta,
  parameters: { layout: 'fullscreen' },
};

export const TuCestaPagina = {
  name: 'Tu cesta',
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    await step('Los encabezados no saltan niveles', async () => {
      const niveles = canvas.getAllByRole('heading').map((h) => Number(h.tagName[1]));
      await expect(niveles[0]).toBe(1);
      niveles.slice(1).forEach((n) => expect(n).toBe(2));
    });
    await step('Cada «Quitar de la cesta» dice de qué obra es', async () => {
      const nombres = canvas
        .getAllByRole('button', { name: /^Quitar de la cesta/ })
        .map((b) => b.getAttribute('aria-label'));
      await expect(new Set(nombres).size).toBe(3);
    });
  },
};
