import { isValidEmail, validateContactForm } from './validators';

describe('Validaciones del formulario (utils/validators)', () => {
  it('isValidEmail acepta correos válidos y rechaza inválidos', () => {
    expect(isValidEmail('ana@duocuc.cl')).toBe(true);
    expect(isValidEmail('ana@duocuc')).toBe(false);
    expect(isValidEmail('sin-arroba.cl')).toBe(false);
  });

  it('validateContactForm retorna errores para todos los campos vacíos', () => {
    const errors = validateContactForm({ nombre: '', email: '', mensaje: '' });
    expect(Object.keys(errors).sort()).toEqual(['email', 'mensaje', 'nombre']);
  });
});
