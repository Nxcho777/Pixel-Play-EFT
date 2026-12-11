import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { Alert, Button, Form, Row, Col } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';
export default function LoginPage() {
  const {user,loading,login}=useAuth();
  const [username,setUsername]=useState('');
  const [password,setPassword]=useState('');
  const [error,setError]=useState('');
  const [busy,setBusy]=useState(false);
  if(loading) return <p role="status">Comprobando sesión...</p>;
  if(user) return <Navigate to="/admin" replace />;
  async function submit(e) {
    e.preventDefault(); setError('');
    if(!username.trim() || !password) {setError('Completa usuario y contraseña.');return;}
    setBusy(true);
    try { await login(username.trim(),password); } catch(e) {setError(e.message);setPassword('');}
    finally {setBusy(false);}
  }
  return <Row className="justify-content-center"><Col xs={12} md={8} lg={6}><section className="pixel-contact-panel">
    <h1 className="h3 mb-3">Administración · Iniciar sesión</h1><p>Acceso exclusivo del administrador de Pixel &amp; Play.</p>
    {error && <Alert variant="danger" role="alert">{error}</Alert>}
    <Form onSubmit={submit} noValidate>
      <Form.Group className="mb-3" controlId="username"><Form.Label>Usuario</Form.Label><Form.Control value={username} autoComplete="username" placeholder="Usuario administrador" onChange={e=>setUsername(e.target.value)} required /></Form.Group>
      <Form.Group className="mb-3" controlId="password"><Form.Label>Contraseña</Form.Label><Form.Control type="password" autoComplete="current-password" value={password} placeholder="Tu contraseña" onChange={e=>setPassword(e.target.value)} required /></Form.Group>
      <Button type="submit" disabled={busy}>{busy?'Ingresando...':'Iniciar sesión'}</Button>
    </Form></section></Col></Row>;
}
