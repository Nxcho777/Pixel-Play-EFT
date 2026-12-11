import { formatCLP } from '../utils/cart';

// Props: item, onQuantityChange(id, qty), onRemove(id).
export default function CartItem({ item, onQuantityChange, onRemove }) {
  return (
    <li className="list-group-item">
      <div className="row align-items-center g-2">
        <div className="col-12 col-md-5 d-flex align-items-center gap-2">
          {item.image && (
            <img
              src={item.image}
              alt=""
              className="object-fit-contain bg-light rounded flex-shrink-0"
              width="48"
              height="48"
            />
          )}
          <div>
            <strong>{item.name}</strong>
            <div className="text-muted small">{formatCLP(item.price)} c/u</div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="input-group input-group-sm">
            <button
              className="btn btn-outline-secondary"
              aria-label={`Disminuir ${item.name}`}
              onClick={() => onQuantityChange(item.id, item.quantity - 1)}
            >
              −
            </button>
            <span className="form-control text-center" data-testid="qty">
              {item.quantity}
            </span>
            <button
              className="btn btn-outline-secondary"
              aria-label={`Aumentar ${item.name}`}
              onClick={() => onQuantityChange(item.id, item.quantity + 1)}
            >
              +
            </button>
          </div>
        </div>
        <div className="col-4 col-md-2 text-md-end fw-bold">
          {formatCLP(item.price * item.quantity)}
        </div>
        <div className="col-2 col-md-2 text-end">
          <button
            className="btn btn-sm btn-outline-danger"
            aria-label={`Quitar ${item.name}`}
            onClick={() => onRemove(item.id)}
          >
            ✕
          </button>
        </div>
      </div>
    </li>
  );
}
