import { Row } from 'react-bootstrap';
import ProductCard from './ProductCard';

// Grilla responsiva de Bootstrap: 1 col (móvil), 2 (sm), 3 (lg), 4 (xl).
export default function ProductList({ products, onAdd }) {
  if (products.length === 0) {
    return <p className="text-center text-muted">No se encontraron productos.</p>;
  }
  return (
    <Row xs={1} sm={2} lg={3} xl={4} className="g-4">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} onAdd={onAdd} />
      ))}
    </Row>
  );
}
