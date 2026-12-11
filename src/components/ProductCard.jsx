import { Card, Col, Button } from 'react-bootstrap';
import { formatCLP } from '../utils/cart';

// Props: product (objeto) y onAdd (callback). Componente sin estado propio.
export default function ProductCard({ product, onAdd }) {
  return (
    <Col>
      <Card className="h-100 shadow-sm">
        {product.image && (
          <img
            src={product.image}
            alt=""
            className="card-img-top object-fit-contain bg-light p-3"
            height="180"
            loading="lazy"
          />
        )}
        <Card.Body className="d-flex flex-column">
          <span className="badge text-bg-secondary align-self-start mb-2">
            {product.category}
          </span>
          <h5 className="card-title">{product.name}</h5>
          <p className="card-text text-muted small flex-grow-1">{product.description}</p>
          <p className="fw-bold fs-5 mb-3">{formatCLP(product.price)}</p>
          <Button className="w-100" onClick={() => onAdd(product)}>
            Agregar al carrito
          </Button>
        </Card.Body>
      </Card>
    </Col>
  );
}
