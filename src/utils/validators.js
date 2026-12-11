// Validaciones del formulario de contacto.

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim());
}

export function validateContactForm({ nombre = '', email = '', mensaje = '' }) {
  const errors = {};
  if (nombre.trim().length < 3) {
    errors.nombre = 'El nombre debe tener al menos 3 caracteres.';
  }
  if (!email.trim()) {
    errors.email = 'El correo es obligatorio.';
  } else if (!isValidEmail(email)) {
    errors.email = 'Ingresa un correo válido.';
  }
  if (mensaje.trim().length < 10) {
    errors.mensaje = 'El mensaje debe tener al menos 10 caracteres.';
  }
  return errors;
}
