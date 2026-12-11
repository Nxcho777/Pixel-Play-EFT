import { getProducts } from './productService';

describe('Servicio de productos: respuestas simuladas', () => {
  afterEach(() => jest.restoreAllMocks());

  it('solicita /products.json y entrega los productos recibidos', async () => {
    const products = [{ id: 9, name: 'Monitor' }];
    const fetchSpy = jest.spyOn(window, 'fetch').mockResolvedValue({
      ok: true,
      json: jest.fn().mockResolvedValue(products),
    });
    await expect(getProducts()).resolves.toEqual(products);
    expect(fetchSpy).toHaveBeenCalledWith('/products.json');
  });
});
