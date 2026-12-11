import { validateProduct, productPayload, EMPTY_PRODUCT } from './productValidation';
const valid={name:' Teclado ',category:' Periféricos ',price:'25000',image:'/products/k120.png',description:' Descripción '};
describe('Validación de productos',()=>{
  it('rechaza campos vacíos',()=>expect(Object.keys(validateProduct(EMPTY_PRODUCT))).toEqual(['name','category','price','description']));
  it('rechaza nombres con solo espacios',()=>expect(validateProduct({...valid,name:'   '}).name).toBeDefined());
  it('rechaza precios negativos',()=>expect(validateProduct({...valid,price:'-10'}).price).toBeDefined());
  it('rechaza precios decimales',()=>expect(validateProduct({...valid,price:'1.5'}).price).toBeDefined());
  it('rechaza imágenes que no pertenecen al catálogo',()=>expect(validateProduct({...valid,image:'foto.png'}).image).toBeDefined());
  it('acepta datos válidos',()=>expect(validateProduct(valid)).toEqual({}));
  it('convierte el precio en número y elimina espacios',()=>expect(productPayload(valid)).toEqual({name:'Teclado',category:'Periféricos',price:25000,image:'/products/k120.png',description:'Descripción'}));
});
