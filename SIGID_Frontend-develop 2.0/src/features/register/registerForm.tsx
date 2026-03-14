import type { FormErrors } from "../../types/register/formErrors";
import type { RegisterFormData } from "../../types/register/registerFormData";

interface registerFormProps {
  handleSubmit: React.SubmitEventHandler<HTMLFormElement>;
  handleChange: React.ChangeEventHandler<HTMLInputElement, HTMLInputElement>;
  isSubmitting: boolean;
  formData: RegisterFormData;
  errors: FormErrors;
}

export default function RegisterForm(props: registerFormProps) {
  return (
    <form onSubmit={props.handleSubmit} className="auth-form">
      {/* Nombre */}
      <div className="form-group">
        <label htmlFor="name" className="form-label">
          Nombre Completo
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={props.formData.name}
          onChange={props.handleChange}
          className={`form-input ${props.errors.name ? 'form-input--error' : ''}`}
          placeholder="Ej: Juan Pérez (mín. 3 caracteres)"
          disabled={props.isSubmitting}
        />
        {props.errors.name && (
          <span className="form-error">{props.errors.name}</span>
        )}
      </div>

      {/* Email */}
      <div className="form-group">
        <label htmlFor="email" className="form-label">
          Correo Electrónico
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={props.formData.email}
          onChange={props.handleChange}
          className={`form-input ${props.errors.email ? 'form-input--error' : ''}`}
          placeholder="Ej: usuario@ejemplo.com"
          disabled={props.isSubmitting}
        />
        {props.errors.email && (
          <span className="form-error">{props.errors.email}</span>
        )}
      </div>

      {/* Contraseña */}
      <div className="form-group">
        <label htmlFor="password" className="form-label">
          Contraseña
        </label>
        <input
          type="password"
          id="password"
          name="password"
          value={props.formData.password}
          onChange={props.handleChange}
          className={`form-input ${props.errors.password ? 'form-input--error' : ''
            }`}
          placeholder="Mínimo 6 caracteres"
          disabled={props.isSubmitting}
        />
        {props.errors.password && (
          <span className="form-error">{props.errors.password}</span>
        )}
      </div>

      {/* Confirmar Contraseña */}
      <div className="form-group">
        <label htmlFor="confirmPassword" className="form-label">
          Confirmar Contraseña
        </label>
        <input
          type="password"
          id="confirmPassword"
          name="confirmPassword"
          value={props.formData.confirmPassword}
          onChange={props.handleChange}
          className={`form-input ${props.errors.confirmPassword ? 'form-input--error' : ''
            }`}
          placeholder="Repite tu contraseña"
          disabled={props.isSubmitting}
        />
        {props.errors.confirmPassword && (
          <span className="form-error">{props.errors.confirmPassword}</span>
        )}
      </div>

      {/* Botón Registrarse */}
      <button
        type="submit"
        className="form-button"
        disabled={props.isSubmitting}
      >
        {props.isSubmitting ? 'Registrando...' : 'Registrarse'}
      </button>
    </form>
  )
}