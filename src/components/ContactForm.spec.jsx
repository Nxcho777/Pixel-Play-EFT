import ContactForm from './ContactForm';
import { render, typeInto, submit, cleanup } from '../__tests__/helpers';

describe('Componente ContactForm (estado, validación y DOM)', () => {
  afterEach(cleanup);

  it('muestra mensajes de error y no envía cuando el formulario está vacío', async () => {
    const onSubmit = jest.fn();
    const container = await render(<ContactForm onSubmit={onSubmit} />);
    await submit(container.querySelector('form'));
    expect(container.querySelectorAll('.invalid-feedback').length).toBe(3);
    expect(container.querySelector('#nombre').classList.contains('is-invalid')).toBe(true);
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('envía los datos, limpia el formulario y muestra confirmación cuando es válido', async () => {
    const onSubmit = jest.fn();
    const container = await render(<ContactForm onSubmit={onSubmit} />);
    await typeInto(container.querySelector('#nombre'), 'Valentina');
    await typeInto(container.querySelector('#email'), 'valen@duocuc.cl');
    await typeInto(container.querySelector('#mensaje'), 'Quiero consultar por un producto.');
    await submit(container.querySelector('form'));

    expect(onSubmit).toHaveBeenCalledWith({
      nombre: 'Valentina',
      email: 'valen@duocuc.cl',
      mensaje: 'Quiero consultar por un producto.',
    });
    expect(container.querySelector('.alert-success')).not.toBeNull();
    expect(container.querySelector('#nombre').value).toBe('');
  });
});
