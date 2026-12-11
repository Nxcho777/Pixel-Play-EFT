// Servicio de productos. Usa fetch, por lo que en las pruebas se reemplaza con un mock (spy).

export async function getProducts() {
  const response = await fetch('/products.json');
  if (!response.ok) {
    throw new Error('No se pudieron cargar los productos');
  }
  return response.json();
}
