import { useEffect, useState } from 'react';
import ProductList from '../components/ProductList';
import { getProducts } from '../services/productService';
import { useCart } from '../context/CartContext';

// Estados: products, loading, error, query (filtro de búsqueda).
export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState('');
  const { addToCart } = useCart();

  useEffect(() => {
    let active = true;
    getProducts()
      .then((data) => active && setProducts(data))
      .catch((err) => active && setError(err.message))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, []);

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <>
      <section className="pixel-hero" aria-label="Presentación Pixel & Play">
        <div className="pixel-eyebrow">Accesorios gamer · juegos de mesa</div>
        <h1>Pixel &amp; Play</h1>
        <p>
          Un espacio para jugar, crear y conectar. Explora accesorios gamer y juegos de mesa
          inspirados en el diseño responsable, con materiales reciclados y fabricación 3D.
        </p>
      </section>
      <div className="row mb-4 align-items-center">
        <div className="col-12 col-md-6">
          <h2 className="h3 mb-3 mb-md-0 pixel-section-title">Catálogo de productos</h2>
        </div>
        <div className="col-12 col-md-6">
          <input
            type="search"
            className="form-control"
            placeholder="Buscar productos..."
            aria-label="Buscar productos"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      {loading && <p className="text-center">Cargando productos...</p>}
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}
      {!loading && !error && <ProductList products={filtered} onAdd={addToCart} />}
    </>
  );
}
