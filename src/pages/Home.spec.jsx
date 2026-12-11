import Home from './Home';
import api from '../services/apiClient';
jest.mock('../services/apiClient',()=>({__esModule:true,default:{get:jest.fn()}}));
import {
  renderApp,
  typeInto,
  click,
  cleanup,
  SAMPLE_PRODUCTS,
} from '../__tests__/helpers';

describe('Página Home (mock de Axios, estados y filtro)', () => {
  beforeEach(() => {
    localStorage.clear();
  });
  afterEach(async () => { await cleanup(); jest.restoreAllMocks(); });

  it('filtra los productos al escribir en el buscador', async () => {
    api.get.mockResolvedValue({data:SAMPLE_PRODUCTS});
    const container = await renderApp(<Home />);
    await typeInto(container.querySelector('input[type="search"]'), 'mouse');
    const titles = [...container.querySelectorAll('.card-title')].map((t) => t.textContent);
    expect(titles).toEqual(['Mouse Gamer']);
  });

  it('muestra una alerta de error cuando el servicio falla', async () => {
    api.get.mockRejectedValue(new Error('Sin conexión')); 
    const container = await renderApp(<Home />);
    const alert = container.querySelector('.alert-danger');
    expect(alert).not.toBeNull();
    expect(alert.textContent).toContain('No se pudieron cargar los productos');
  });
});
