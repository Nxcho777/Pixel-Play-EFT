import { Form, Button } from 'react-bootstrap';
import { useState } from 'react';
import { validateContactForm } from '../utils/validators';

const EMPTY = { nombre: '', email: '', mensaje: '' };

// Formulario controlado: estado `values` (inputs), `errors` (validación) y `sent` (éxito).
// Prop: onSubmit(values) se llama sólo si la validación pasa.
export default function ContactForm({ onSubmit }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [busy,setBusy]=useState(false);
  const [serverError,setServerError]=useState('');

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
    setSent(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');setSent(false);
    const found = validateContactForm(values);
    setErrors(found);
    if (Object.keys(found).length === 0) {
      setBusy(true);
      try { await onSubmit({nombre:values.nombre.trim(),email:values.email.trim(),mensaje:values.mensaje.trim()}); setValues(EMPTY); setSent(true); }
      catch (e) { setServerError(e.message || 'No se pudo enviar el mensaje.'); }
      finally {setBusy(false);}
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
          placeholder="Escribe tu consulta" maxLength={2000} required disabled={busy}
          className={`form-control${errors[name] ? ' is-invalid' : ''}`}
          value={values[name]}
          onChange={handleChange}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={props.type || 'text'}
          autoComplete={name==='nombre'?'name':'email'} placeholder={name==='nombre'?'Tu nombre':'correo@ejemplo.cl'} maxLength={name==='nombre'?120:254} required disabled={busy}
          className={`form-control${errors[name] ? ' is-invalid' : ''}`}
          value={values[name]}
          onChange={handleChange}
        />
      )}
      {errors[name] && <div className="invalid-feedback">{errors[name]}</div>}
    </div>
  );

  return (
    <Form onSubmit={handleSubmit} noValidate>
      {serverError && <div className="alert alert-danger" role="alert">{serverError}</div>}
      {sent && (
        <div className="alert alert-success" role="status">
          ¡Mensaje enviado correctamente!
        </div>
      )}
      {field('nombre', 'Nombre')}
      {field('email', 'Correo electrónico', { type: 'email' })}
      {field('mensaje', 'Mensaje', { as: 'textarea' })}
      <Button type="submit" disabled={busy}>{busy?'Enviando...':'Enviar'}</Button>
    </Form>
  );
}
