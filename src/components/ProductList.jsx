import ProductCard from './ProductCard';

// Grilla responsiva de Bootstrap: 1 col (móvil), 2 (sm), 3 (lg), 4 (xl).
export default function ProductList({ products, onAdd }) {
  if (products.length === 0) {
    return <p className="text-center text-muted">No se encontraron productos.</p>;
  }
  return (
    <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 row-cols-xl-4 g-4">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} onAdd={onAdd} />
      ))}
    </div>
  );
}
