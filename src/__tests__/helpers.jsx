import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import { CartProvider } from '../context/CartContext';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const mounted = [];

// Monta un elemento React real en el DOM simulado por Jest (jsdom).
export async function render(element) {
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  await act(async () => {
    root.render(element);
  });
  mounted.push({ root, container });
  return container;
}

// Monta con Router en memoria + CartProvider (contexto global).
export function renderApp(element, route = '/') {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <CartProvider>{element}</CartProvider>
    </MemoryRouter>
  );
}

export async function cleanup() {
  while (mounted.length) {
    const { root, container } = mounted.pop();
    await act(async () => root.unmount());
    container.remove();
  }
}

export async function click(el) {
  await act(async () => {
    el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
  });
}

// Simula escribir en un input/textarea controlado por React.
export async function typeInto(el, value) {
  const setter = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), 'value').set;
  await act(async () => {
    setter.call(el, value);
    el.dispatchEvent(new Event('input', { bubbles: true }));
  });
}

export async function submit(form) {
  await act(async () => {
    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
  });
}

// Respuesta falsa de fetch para usar como mock.
export function fakeResponse(data, ok = true) {
  return Promise.resolve({ ok, json: () => Promise.resolve(data) });
}

const SAMPLE_IMAGE = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

export const SAMPLE_PRODUCTS = [
  { id: 1, name: 'Teclado Mecánico', category: 'Periféricos', price: 45990, image: SAMPLE_IMAGE, description: 'Teclado' },
  { id: 2, name: 'Mouse Gamer', category: 'Periféricos', price: 24990, image: SAMPLE_IMAGE, description: 'Mouse' },
  { id: 3, name: 'Audífonos', category: 'Audio', price: 39990, image: SAMPLE_IMAGE, description: 'Audio' },
];
