import { AuthProvider, useAuth } from './AuthContext';
import { authService } from '../services/authService';
import ProtectedRoute from '../components/ProtectedRoute';
import LoginPage from '../pages/LoginPage';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { render, click, typeInto, submit, cleanup } from '../__tests__/helpers';
jest.mock('../services/authService',()=>({authService:{session:jest.fn(),login:jest.fn(),logout:jest.fn()}}));
afterEach(cleanup);
function TestApp({initial='/admin'}) {return <MemoryRouter initialEntries={[initial]}><AuthProvider><Routes><Route path="/admin" element={<ProtectedRoute><Private/></ProtectedRoute>}/><Route path="/login" element={<LoginPage/>}/></Routes></AuthProvider></MemoryRouter>;}
function Private(){const auth=useAuth();return <><h1>Panel privado</h1><button onClick={()=>auth.logout()}>Salir</button></>;}
it('redirige al login cuando no hay sesión',async()=>{authService.session.mockRejectedValue(new Error('401'));const c=await render(<TestApp/>);expect(c.textContent).toContain('Iniciar sesión');expect(c.textContent).not.toContain('Panel privado');});
it('permite ver la ruta privada con sesión válida',async()=>{authService.session.mockResolvedValue({username:'admin'});const c=await render(<TestApp/>);expect(c.textContent).toContain('Panel privado');});
it('no envía credenciales vacías',async()=>{authService.session.mockRejectedValue(new Error('401'));const c=await render(<TestApp initial="/login"/>);await submit(c.querySelector('form'));expect(authService.login).not.toHaveBeenCalled();expect(c.textContent).toContain('Completa usuario y contraseña');});
it('muestra el error de credenciales incorrectas',async()=>{authService.session.mockRejectedValue(new Error('401'));authService.login.mockRejectedValue(new Error('Credenciales incorrectas'));const c=await render(<TestApp initial="/login"/>);await typeInto(c.querySelector('#username'),'admin');await typeInto(c.querySelector('#password'),'valor-ficticio');await submit(c.querySelector('form'));expect(c.textContent).toContain('Credenciales incorrectas');});
it('entra al panel cuando el login es correcto',async()=>{authService.session.mockRejectedValue(new Error('401'));authService.login.mockResolvedValue({username:'admin'});const c=await render(<TestApp initial="/login"/>);await typeInto(c.querySelector('#username'),'admin');await typeInto(c.querySelector('#password'),'valor-ficticio');await submit(c.querySelector('form'));expect(c.textContent).toContain('Panel privado');});
it('cierra la sesión y retorna al login',async()=>{authService.session.mockResolvedValue({username:'admin'});authService.logout.mockResolvedValue();const c=await render(<TestApp/>);await click(c.querySelector('button'));expect(authService.logout).toHaveBeenCalled();expect(c.textContent).toContain('Iniciar sesión');});
