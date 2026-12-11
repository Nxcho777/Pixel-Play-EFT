import { Container } from 'react-bootstrap';
import LoginPage from './pages/LoginPage';
import AdminPage from './pages/AdminPage';
import ProtectedRoute from './components/ProtectedRoute';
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
      <Container as="main" className="py-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/carrito" element={<CartPage />} />
          <Route path="/contacto" element={<ContactPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/admin" element={<ProtectedRoute><AdminPage /></ProtectedRoute>} />
          <Route path="*" element={<p className="text-center">Página no encontrada.</p>} />
        </Routes>
      </Container>
      <footer className="pixel-footer">
        <strong>Pixel &amp; Play</strong> <span>· Jugamos con creatividad y responsabilidad</span>
      </footer>
    </>
  );
}
