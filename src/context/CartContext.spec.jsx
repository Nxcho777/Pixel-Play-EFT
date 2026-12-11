import { useCart } from './CartContext';
import { render, renderApp, click, cleanup, SAMPLE_PRODUCTS } from '../__tests__/helpers';

function CartProbe() {
  const cart = useCart();
  return <>
    <span data-testid="count">{cart.count}</span>
    <span data-testid="total">{cart.total}</span>
    <button onClick={() => cart.addToCart(SAMPLE_PRODUCTS[0])}>agregar</button>
    <button onClick={() => cart.removeFromCart(SAMPLE_PRODUCTS[0].id)}>quitar</button>
    <button onClick={() => cart.clearCart()}>vaciar</button>
  </>;
}

describe('CartContext: estado compartido y persistencia', () => {
  beforeEach(() => localStorage.clear());
  afterEach(async () => { await cleanup(); jest.restoreAllMocks(); });

  it('agrega productos, actualiza el total y vacía el carrito', async () => {
    const container = await renderApp(<CartProbe />);
    expect(container.querySelector('[data-testid="count"]').textContent).toBe('0');
    await click([...container.querySelectorAll('button')][0]);
    expect(container.querySelector('[data-testid="count"]').textContent).toBe('1');
    expect(container.querySelector('[data-testid="total"]').textContent).toBe('45990');
    await click([...container.querySelectorAll('button')][2]);
    expect(container.querySelector('[data-testid="count"]').textContent).toBe('0');
  });
});
