import axios from 'axios';

// Vite reenvía /api al backend local: la cookie de sesión permanece en el mismo origen.
const apiClient = axios.create({ baseURL: '/api/v1', withCredentials: true });
apiClient.interceptors.request.use(async (config) => {
  if (['post', 'put', 'patch', 'delete'].includes(config.method?.toLowerCase())) {
    // Solicitar un token actualizado también después del login o logout.
    const { data } = await axios.get('/api/v1/auth/csrf', { withCredentials: true });
    config.headers.set(data.headerName, data.token);
  }
  return config;
});
apiClient.interceptors.response.use(response => response, error => {
  const data = error.response?.data;
  const status = error.response?.status;
  let mensaje = 'Error de conexión con el servidor.';
  if (status === 401) {
    mensaje = 'Credenciales incorrectas o sesión finalizada.';
    if (!error.config?.url?.endsWith('/auth/login') && !error.config?.url?.endsWith('/auth/session')) {
      window.dispatchEvent(new Event('pixel:session-expired'));
    }
  } else if (status === 403) mensaje = 'Acceso denegado. Vuelve a iniciar sesión si es necesario.';
  else if (data?.detalles) mensaje = Object.entries(data.detalles).map(([k,v]) => `${k}: ${v}`).join(' | ');
  else if (data?.mensaje) mensaje = data.mensaje;
  else if (status) mensaje = `La solicitud no pudo completarse (${status}).`;
  const result = new Error(mensaje);
  result.status = status;
  return Promise.reject(result);
});
export default apiClient;
