import ProductCard from './ProductCard';
import { render, click, cleanup, SAMPLE_PRODUCTS } from '../__tests__/helpers';

describe('Componente ProductCard (props y eventos)', () => {
  afterEach(cleanup);

  it('muestra nombre, categoría, precio e imagen recibidos por props', async () => {
    const container = await render(<ProductCard product={SAMPLE_PRODUCTS[0]} onAdd={() => {}} />);
    expect(container.querySelector('.card-title').textContent).toBe('Teclado Mecánico');
    expect(container.querySelector('.badge').textContent).toBe('Periféricos');
    expect(container.querySelector('.fw-bold').textContent).toContain('45.990');
    expect(container.querySelector('img').getAttribute('src')).toBe(SAMPLE_PRODUCTS[0].image);
  });

  it('llama a onAdd con el producto al hacer click en "Agregar al carrito"', async () => {
    const onAdd = jest.fn(); // mock de la función recibida por props
    const container = await render(<ProductCard product={SAMPLE_PRODUCTS[1]} onAdd={onAdd} />);
    await click(container.querySelector('button'));
    expect(onAdd).toHaveBeenCalledTimes(1);
    expect(onAdd).toHaveBeenCalledWith(SAMPLE_PRODUCTS[1]);
  });
});
