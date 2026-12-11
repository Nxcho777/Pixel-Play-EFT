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

// El mensaje de éxito solo aparece cuando el servidor confirma el envío.
it('conserva el formulario y muestra error si el servidor falla', async()=>{const onSubmit=jest.fn().mockRejectedValue(new Error('Servidor no disponible'));const c=await render(<ContactForm onSubmit={onSubmit}/>);try {await typeInto(c.querySelector('#nombre'),'Persona Prueba');await typeInto(c.querySelector('#email'),'prueba@example.com');await typeInto(c.querySelector('#mensaje'),'Mensaje para la tienda');await submit(c.querySelector('form'));expect(c.querySelector('.alert-danger').textContent).toContain('Servidor no disponible');expect(c.querySelector('.alert-success')).toBeNull();expect(c.querySelector('#nombre').value).toBe('Persona Prueba');}finally{await cleanup();}});
