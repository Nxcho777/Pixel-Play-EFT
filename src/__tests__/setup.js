// Jest/jsdom no garantiza fetch. Cada prueba de Home puede usar jest.spyOn(window, 'fetch').
if (typeof window.fetch !== 'function') {
  window.fetch = jest.fn();
}
