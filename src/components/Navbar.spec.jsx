import { MemoryRouter } from 'react-router-dom';
import Navbar from './Navbar';
import { render, click, cleanup } from '../__tests__/helpers';

describe('Componente Navbar (props, estado y navegación)', () => {
  afterEach(cleanup);

  const mount = (count) =>
    render(
      <MemoryRouter>
        <Navbar cartCount={count} />
      </MemoryRouter>
    );

  it('el botón hamburguesa alterna el estado del menú (clase "show") para diseño responsivo', async () => {
    const container = await mount(0);
    const menu = container.querySelector('.navbar-collapse');
    const toggler = container.querySelector('.navbar-toggler');
    expect(menu.classList.contains('show')).toBe(false);
    await click(toggler);
    expect(menu.classList.contains('show')).toBe(true);
    expect(toggler.getAttribute('aria-expanded')).toBe('true');
    await click(toggler);
    expect(menu.classList.contains('show')).toBe(false);
  });
});
