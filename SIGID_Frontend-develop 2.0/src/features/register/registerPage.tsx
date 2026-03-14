import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import "./RegisterPage.css"
import type { RegisterFormData } from '../../types/register/registerFormData'
import type { FormErrors } from '../../types/register/formErrors'
import apiClient from '../../api/apiClient'
import RegisterForm from './registerForm'
import "./registerPage.css";
import alertSuccess from '../../utils/alerts/alertSuccess'


const RegisterPage: React.FC = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState<RegisterFormData>({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  //todas estas validaciones enrealidad son del backend, no se quien las puso aqui
  //#SALOMONPENDEJONOHAGAESO
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    // Validar nombre
    const nameTrimmed = formData.name.trim()
    if (!nameTrimmed) {
      newErrors.name = 'El nombre es obligatorio'
    } else if (nameTrimmed.length < 3) {
      newErrors.name = 'El nombre debe tener al menos 3 caracteres'
    } else if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(nameTrimmed)) {
      newErrors.name = 'El nombre solo puede contener letras y espacios'
    }

    // Validar email
    const emailTrimmed = formData.email.trim()
    if (!emailTrimmed) {
      newErrors.email = 'El correo es obligatorio'
    } else if (!validateEmail(emailTrimmed)) {
      newErrors.email = 'Ingresa un correo válido (ej: usuario@ejemplo.com)'
    }

    // Validar contraseña
    const passwordTrimmed = formData.password.trim()
    if (!passwordTrimmed) {
      newErrors.password = 'La contraseña es obligatoria'
    } else if (passwordTrimmed.length < 6) {
      newErrors.password = 'La contraseña debe tener mínimo 6 caracteres'
    } else if (passwordTrimmed.length > 50) {
      newErrors.password = 'La contraseña no puede exceder 50 caracteres'
    }

    // Validar confirmación de contraseña
    const confirmTrimmed = formData.confirmPassword.trim()
    if (!confirmTrimmed) {
      newErrors.confirmPassword = 'Debes confirmar la contraseña'
    } else if (passwordTrimmed !== confirmTrimmed) {
      newErrors.confirmPassword = 'Las contraseñas no coinciden'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    // Limpiar error del campo al empezar a escribir
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSuccessMessage('')

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)

    try {
      // Validaciones finales antes de enviar
      if (!formData.name.trim() || !formData.email.trim() || !formData.password.trim()) {
        setErrors({ name: 'Por favor completa todos los campos' })
        setIsSubmitting(false)
        return
      }

      // Llamar a la API de registro
      await apiClient.postForm('/auth/register');
      alertSuccess("Cuenta creada con exito!.", "Inicie sesion. En caso de alguna falla contacte con su administrador.");
      navigate("/login");
    } catch (error: any) {
      let err = error.response.data.message;
      console.error('Error en registro:', err);
      setErrors({ name: 'Error al conectar con el servidor. Intenta más tarde.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-wrapper">
        <div className="auth-card">
          {/* Logo */}
          <div className="auth-header">
            <div className="logo-container">
              <div className="logo-icon">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path 
                    d="M20 7L12 3L4 7M20 7L12 11M20 7V17L12 21M12 11L4 7M12 11V21M4 7V17L12 21" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
            <h1 className="auth-title">SIGID</h1>
          </div>
          <p className="auth-subtitle">Crea tu cuenta para acceder</p>

          {successMessage && (
            <div className="auth-success-message">{successMessage}</div>
          )}

          {/* traemos todos esos valores a traves de propiedades */}
          <RegisterForm 
          handleSubmit={handleSubmit}
          handleChange={handleChange}
          isSubmitting={isSubmitting}
          formData={formData}
          errors={errors}
          />

          {/* Link a Login */}
          <div className="auth-footer">
            <p>
              ¿Ya tienes cuenta?{' '}
              <button
                type="button"
                className="auth-link"
                onClick={() => navigate('/login')}
              >
                Inicia sesión
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RegisterPage