// Funciones puras para la lógica del carrito (fáciles de probar con Jasmine).

export function addItem(items, product) {
  const existing = items.find((i) => i.id === product.id);
  if (existing) {
    return items.map((i) =>
      i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
    );
  }
  return [...items, { ...product, quantity: 1 }];
}

export function removeItem(items, id) {
  return items.filter((i) => i.id !== id);
}

export function updateQuantity(items, id, quantity) {
  if (quantity <= 0) return removeItem(items, id);
  return items.map((i) => (i.id === id ? { ...i, quantity } : i));
}

export function getTotal(items) {
  return items.reduce((acc, i) => acc + i.price * i.quantity, 0);
}

export function getCount(items) {
  return items.reduce((acc, i) => acc + i.quantity, 0);
}

export function formatCLP(value) {
  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    maximumFractionDigits: 0,
  }).format(value);
}
