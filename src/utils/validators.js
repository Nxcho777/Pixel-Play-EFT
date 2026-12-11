// Validaciones del formulario de contacto.

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim());
}

export function validateContactForm({ nombre = '', email = '', mensaje = '' }) {
  const errors = {};
  if (nombre.trim().length < 3) {
    errors.nombre = 'El nombre debe tener al menos 3 caracteres.';
  }
  if (nombre.trim().length > 120) errors.nombre = 'El nombre no puede superar 120 caracteres.';
  if (!email.trim()) {
    errors.email = 'El correo es obligatorio.';
  } else if (email.trim().length > 254 || !isValidEmail(email)) {
    errors.email = 'Ingresa un correo válido.';
  }
  if (mensaje.trim().length < 10) {
    errors.mensaje = 'El mensaje debe tener al menos 10 caracteres.';
  }
  if (mensaje.trim().length > 2000) errors.mensaje = 'El mensaje no puede superar 2000 caracteres.';
  return errors;
}
