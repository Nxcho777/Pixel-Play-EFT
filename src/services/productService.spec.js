import api from './apiClient';
import { getProducts, createProduct, updateProduct, deleteProduct, sendContact } from './productService';
jest.mock('./apiClient', () => ({__esModule:true, default:{get:jest.fn(),post:jest.fn(),put:jest.fn(),delete:jest.fn()}}));
const product={name:'Monitor',category:'Pantallas',price:10000,image:'/products/placeholder.svg',description:'Producto de prueba'};
describe('Servicios Axios de la tienda', () => {
  it('consulta la API de productos y devuelve sus datos', async()=>{api.get.mockResolvedValue({data:[product]});await expect(getProducts()).resolves.toEqual([product]);expect(api.get).toHaveBeenCalledWith('/products');});
  it('informa un error si el catálogo no responde', async()=>{api.get.mockRejectedValue(new Error('Sin conexión'));await expect(getProducts()).rejects.toThrow('No se pudieron cargar los productos');});
  it('crea un producto mediante POST', async()=>{api.post.mockResolvedValue({data:{id:109,...product}});await expect(createProduct(product)).resolves.toEqual({id:109,...product});expect(api.post).toHaveBeenCalledWith('/products',product);});
  it('actualiza un producto mediante PUT', async()=>{api.put.mockResolvedValue({data:{id:109,...product}});await updateProduct(109,product);expect(api.put).toHaveBeenCalledWith('/products/109',product);});
  it('elimina un producto mediante DELETE', async()=>{api.delete.mockResolvedValue({});await deleteProduct(109);expect(api.delete).toHaveBeenCalledWith('/products/109');});
  it('envía el contacto mediante POST', async()=>{const data={nombre:'Prueba',email:'prueba@example.com',mensaje:'Consulta de prueba'};api.post.mockResolvedValue({});await sendContact(data);expect(api.post).toHaveBeenCalledWith('/contact',data);});
});
