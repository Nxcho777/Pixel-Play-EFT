import CartPage from './CartPage';
import { useCart } from '../context/CartContext';
import { renderApp, click, cleanup, SAMPLE_PRODUCTS } from '../__tests__/helpers';

// Componente auxiliar que precarga productos en el contexto global.
function Seed({ products }) {
  const { addToCart } = useCart();
  return (
    <>
      {products.map((p) => (
        <button key={p.id} data-seed={p.id} onClick={() => addToCart(p)}>
          seed
        </button>
      ))}
      <CartPage />
    </>
  );
}

describe('Página CartPage + CartContext (estado global)', () => {
  beforeEach(() => localStorage.clear());
  afterEach(async () => { await cleanup(); jest.restoreAllMocks(); });

  it('calcula el total y permite aumentar la cantidad', async () => {
    const container = await renderApp(<Seed products={[SAMPLE_PRODUCTS[0]]} />);
    await click(container.querySelector('[data-seed="1"]'));
    expect(container.querySelector('[data-testid="total"]').textContent).toContain('45.990');

    await click(container.querySelector('[aria-label="Aumentar Teclado Mecánico"]'));
    expect(container.querySelector('[data-testid="qty"]').textContent).toBe('2');
    expect(container.querySelector('[data-testid="total"]').textContent).toContain('91.980');
  });
});
