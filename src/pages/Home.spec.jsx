import Home from './Home';
import {
  renderApp,
  typeInto,
  click,
  cleanup,
  fakeResponse,
  SAMPLE_PRODUCTS,
} from '../__tests__/helpers';

describe('Página Home (mock de fetch, estados y filtro)', () => {
  beforeEach(() => {
    localStorage.clear();
  });
  afterEach(async () => { await cleanup(); jest.restoreAllMocks(); });

  it('filtra los productos al escribir en el buscador', async () => {
    jest.spyOn(window, 'fetch').mockReturnValue(fakeResponse(SAMPLE_PRODUCTS));
    const container = await renderApp(<Home />);
    await typeInto(container.querySelector('input[type="search"]'), 'mouse');
    const titles = [...container.querySelectorAll('.card-title')].map((t) => t.textContent);
    expect(titles).toEqual(['Mouse Gamer']);
  });

  it('muestra una alerta de error cuando el servicio falla', async () => {
    jest.spyOn(window, 'fetch').mockReturnValue(fakeResponse(null, false));
    const container = await renderApp(<Home />);
    const alert = container.querySelector('.alert-danger');
    expect(alert).not.toBeNull();
    expect(alert.textContent).toContain('No se pudieron cargar los productos');
  });
});
