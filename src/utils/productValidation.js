export const IMAGE_OPTIONS = ['/products/k120.png','/products/g203.png','/products/h390.png','/products/t35f.png','/products/c920s.png','/products/z207.png','/products/ugreen-15925.png','/products/revodok-107.png','/products/placeholder.svg'];
export const EMPTY_PRODUCT = {name:'',category:'',price:'',image:'/products/placeholder.svg',description:''};
export function validateProduct(p) {
  const errors={};
  if(!p.name.trim() || p.name.trim().length>120) errors.name='Ingresa un nombre de 1 a 120 caracteres.';
  if(!p.category.trim() || p.category.trim().length>80) errors.category='Ingresa una categoría de 1 a 80 caracteres.';
  const price=Number(p.price);
  if(!String(p.price).trim() || !Number.isInteger(price) || price<1 || price>100000000) errors.price='El precio debe ser un número entero entre 1 y 100.000.000.';
  if(!IMAGE_OPTIONS.includes(p.image)) errors.image='Selecciona una imagen disponible.';
  if(!p.description.trim() || p.description.trim().length>500) errors.description='Ingresa una descripción de 1 a 500 caracteres.';
  return errors;
}
export function productPayload(p) {return {name:p.name.trim(),category:p.category.trim(),price:Number(p.price),image:p.image,description:p.description.trim()};}
