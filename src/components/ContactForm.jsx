import { useState } from 'react';
import { validateContactForm } from '../utils/validators';

const EMPTY = { nombre: '', email: '', mensaje: '' };

// Formulario controlado: estado `values` (inputs), `errors` (validación) y `sent` (éxito).
// Prop: onSubmit(values) se llama sólo si la validación pasa.
export default function ContactForm({ onSubmit }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
    setSent(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validateContactForm(values);
    setErrors(found);
    if (Object.keys(found).length === 0) {
      onSubmit(values);
      setValues(EMPTY);
      setSent(true);
    }
  };

  const field = (name, label, props = {}) => (
    <div className="mb-3">
      <label htmlFor={name} className="form-label">
        {label}
      </label>
      {props.as === 'textarea' ? (
        <textarea
          id={name}
          name={name}
          rows="4"
          className={`form-control${errors[name] ? ' is-invalid' : ''}`}
          value={values[name]}
          onChange={handleChange}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={props.type || 'text'}
          className={`form-control${errors[name] ? ' is-invalid' : ''}`}
          value={values[name]}
          onChange={handleChange}
        />
      )}
      {errors[name] && <div className="invalid-feedback">{errors[name]}</div>}
    </div>
  );

  return (
    <form onSubmit={handleSubmit} noValidate>
      {sent && (
        <div className="alert alert-success" role="status">
          ¡Mensaje enviado correctamente!
        </div>
      )}
      {field('nombre', 'Nombre')}
      {field('email', 'Correo electrónico', { type: 'email' })}
      {field('mensaje', 'Mensaje', { as: 'textarea' })}
      <button type="submit" className="btn btn-primary">
        Enviar
      </button>
    </form>
  );
}
