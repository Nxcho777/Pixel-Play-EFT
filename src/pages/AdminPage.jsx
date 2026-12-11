import { useEffect, useState } from 'react';
import { Alert, Button, Card, Col, Form, Row, Table } from 'react-bootstrap';
import { getProducts, createProduct, updateProduct, deleteProduct } from '../services/productService';
import { EMPTY_PRODUCT, IMAGE_OPTIONS, validateProduct, productPayload } from '../utils/productValidation';
import { formatCLP } from '../utils/cart';
export default function AdminPage() {
  const [products,setProducts]=useState([]);
  const [values,setValues]=useState(EMPTY_PRODUCT);
  const [editing,setEditing]=useState(null);
  const [errors,setErrors]=useState({});
  const [feedback,setFeedback]=useState(null);
  const [busy,setBusy]=useState(false);
  const [loading,setLoading]=useState(true);
  useEffect(()=>{let active=true;getProducts().then(data=>{if(active)setProducts(data);}).catch(e=>{if(active)setFeedback({type:'danger',text:e.message});}).finally(()=>{if(active)setLoading(false);});return()=>{active=false;};},[]);
  function reset(){setValues(EMPTY_PRODUCT);setEditing(null);setErrors({});}
  function edit(p){setEditing(p.id);setValues({...p,price:String(p.price)});setErrors({});setFeedback(null);}
  async function save(e){
    e.preventDefault();setFeedback(null);const found=validateProduct(values);setErrors(found);
    if(Object.keys(found).length)return;
    setBusy(true);
    try {
      const p=editing===null?await createProduct(productPayload(values)):await updateProduct(editing,productPayload(values));
      setProducts(prev=>editing===null?[...prev,p]:prev.map(old=>old.id===editing?p:old));
      setFeedback({type:'success',text:editing===null?'Producto registrado correctamente.':'Producto actualizado correctamente.'});reset();
    } catch(e){setFeedback({type:'danger',text:e.message});} finally{setBusy(false);}
  }
  async function remove(p){
    if(!window.confirm(`¿Eliminar ${p.name}?`))return;
    setBusy(true);setFeedback(null);
    try{await deleteProduct(p.id);setProducts(prev=>prev.filter(x=>x.id!==p.id));if(editing===p.id)reset();setFeedback({type:'success',text:'Producto eliminado correctamente.'});}
    catch(e){setFeedback({type:'danger',text:e.message});}finally{setBusy(false);}
  }
  const change=key=>e=>setValues(prev=>({...prev,[key]:e.target.value}));
  const field=(key,label,props={})=><Form.Group className="mb-3" controlId={`product-${key}`}><Form.Label>{label}</Form.Label><Form.Control {...props} value={values[key]} onChange={change(key)} isInvalid={!!errors[key]} required /><Form.Control.Feedback type="invalid">{errors[key]}</Form.Control.Feedback></Form.Group>;
  return <section><h1 className="h3 mb-3 pixel-section-title">Administración de productos</h1><p>Los cambios se reflejan en el catálogo público.</p>
    {feedback && <Alert variant={feedback.type} role="alert">{feedback.text}</Alert>}
    <Row className="g-4"><Col xs={12} lg={4}><Card><Card.Body><h2 className="h5">{editing===null?'Nuevo producto':'Editar producto'}</h2><Form noValidate onSubmit={save}>
      {field('name','Nombre',{placeholder:'Ej: Mouse gamer',autoComplete:'off',maxLength:120})}
      {field('category','Categoría',{placeholder:'Ej: Periféricos',autoComplete:'off',maxLength:80})}
      {field('price','Precio (CLP)',{type:'number',min:1,max:100000000,step:1,placeholder:'Ej: 24990',autoComplete:'off'})}
      <Form.Group controlId="product-image" className="mb-3"><Form.Label>Imagen del catálogo</Form.Label><Form.Select value={values.image} onChange={change('image')} isInvalid={!!errors.image}>{IMAGE_OPTIONS.map(i=><option key={i} value={i}>{i.split('/').pop()}</option>)}</Form.Select><Form.Control.Feedback type="invalid">{errors.image}</Form.Control.Feedback></Form.Group>
      {field('description','Descripción',{as:'textarea',rows:3,placeholder:'Describe el producto',maxLength:500})}
      <Button type="submit" disabled={busy||loading}>{editing===null?'Guardar producto':'Guardar cambios'}</Button>{editing!==null&&<Button className="ms-2" variant="outline-secondary" onClick={reset} disabled={busy}>Cancelar edición</Button>}
    </Form></Card.Body></Card></Col><Col xs={12} lg={8}><Card><Card.Body><h2 className="h5">Productos existentes</h2>
      {loading?<p role="status">Cargando productos...</p>:<Table responsive striped hover variant="dark" className="align-middle mb-0"><thead><tr><th scope="col">ID</th><th scope="col">Nombre</th><th scope="col">Categoría</th><th scope="col">Precio</th><th scope="col">Acciones</th></tr></thead><tbody>{products.map(p=><tr key={p.id}><td>{p.id}</td><td>{p.name}</td><td>{p.category}</td><td>{formatCLP(p.price)}</td><td><div className="d-flex flex-wrap gap-2"><Button size="sm" variant="outline-info" onClick={()=>edit(p)} disabled={busy} aria-label={`Editar ${p.name}`}>Editar</Button><Button size="sm" variant="outline-danger" onClick={()=>remove(p)} disabled={busy} aria-label={`Eliminar ${p.name}`}>Eliminar</Button></div></td></tr>)}</tbody></Table>}
      {!loading&&!products.length&&<p className="mt-3">No hay productos registrados.</p>}
    </Card.Body></Card></Col></Row></section>;
}
