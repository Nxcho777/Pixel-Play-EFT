import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import CartPage from './pages/CartPage';
import ContactPage from './pages/ContactPage';
import { useCart } from './context/CartContext';

export default function App() {
  const { count } = useCart();
  return (
    <>
      <Navbar cartCount={count} />
      <main className="container py-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/carrito" element={<CartPage />} />
          <Route path="/contacto" element={<ContactPage />} />
          <Route path="*" element={<p className="text-center">Página no encontrada.</p>} />
        </Routes>
      </main>
      <footer className="pixel-footer">
        <strong>Pixel &amp; Play</strong> <span>· Jugamos con creatividad y responsabilidad</span>
      </footer>
    </>
  );
}
