import {
  addItem,
  removeItem,
  updateQuantity,
  getTotal,
  getCount,
  formatCLP,
} from './cart';

describe('Lógica del carrito (utils/cart)', () => {
  const teclado = { id: 1, name: 'Teclado', price: 10000 };
  const mouse = { id: 2, name: 'Mouse', price: 5000 };

  it('addItem agrega un producto nuevo con cantidad 1', () => {
    const result = addItem([], teclado);
    expect(result.length).toBe(1);
    expect(result[0].quantity).toBe(1);
  });

  it('addItem incrementa la cantidad si el producto ya existe y no muta el arreglo original', () => {
    const original = [{ ...teclado, quantity: 1 }];
    const result = addItem(original, teclado);
    expect(result.length).toBe(1);
    expect(result[0].quantity).toBe(2);
    expect(original[0].quantity).toBe(1);
  });

  it('getTotal suma precio por cantidad de todos los productos', () => {
    const items = [{ ...teclado, quantity: 2 }, { ...mouse, quantity: 3 }];
    expect(getTotal(items)).toBe(35000);
    expect(getTotal([])).toBe(0);
  });
});
