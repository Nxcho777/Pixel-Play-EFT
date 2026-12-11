import api from './apiClient';
export async function getProducts() {
  try { return (await api.get('/products')).data; }
  catch (error) { throw new Error('No se pudieron cargar los productos', { cause: error }); }
}
export async function createProduct(product) { return (await api.post('/products', product)).data; }
export async function updateProduct(id, product) { return (await api.put(`/products/${id}`, product)).data; }
export async function deleteProduct(id) { await api.delete(`/products/${id}`); }
export async function sendContact(data) { await api.post('/contact', data); }
