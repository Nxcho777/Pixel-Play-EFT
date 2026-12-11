import { Link } from 'react-router-dom';
import CartItem from '../components/CartItem';
import { useCart } from '../context/CartContext';
import { formatCLP } from '../utils/cart';

export default function CartPage() {
  const { items, total, setQuantity, removeFromCart, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="text-center py-5">
        <h1 className="h3">Tu carrito está vacío</h1>
        <Link to="/" className="btn btn-primary mt-3">
          Ir a comprar
        </Link>
      </div>
    );
  }

  return (
    <>
      <h1 className="h3 mb-4">Carrito de compras</h1>
      <ul className="list-group mb-4">
        {items.map((item) => (
          <CartItem
            key={item.id}
            item={item}
            onQuantityChange={setQuantity}
            onRemove={removeFromCart}
          />
        ))}
      </ul>
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3">
        <button className="btn btn-outline-danger" onClick={clearCart}>
          Vaciar carrito
        </button>
        <h2 className="h4 mb-0">
          Total: <span data-testid="total">{formatCLP(total)}</span>
        </h2>
      </div>
    </>
  );
}
