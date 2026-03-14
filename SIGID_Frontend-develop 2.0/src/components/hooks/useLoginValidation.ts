import { useState } from 'react';

export interface ValidationErrors {
  email?: string;
  password?: string;
}

export interface LoginFormData {
  email: string;
  password: string;
}

export const useLoginValidation = () => {
  const [errors, setErrors] = useState<ValidationErrors>({});

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateForm = (formData: LoginFormData): boolean => {
    const newErrors: ValidationErrors = {};

    // Validar email
    if (!formData.email.trim()) {
      newErrors.email = 'El campo de correo electrónico es obligatorio';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'El correo debe tener un formato correcto';
    }

    // Validar contraseña
    if (!formData.password.trim()) {
      newErrors.password = 'El campo de contraseña es obligatorio';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const clearError = (field: keyof ValidationErrors) => {
    setErrors(prev => ({ ...prev, [field]: undefined }));
  };

  const clearAllErrors = () => {
    setErrors({});
  };

  return {
    errors,
    validateForm,
    clearError,
    clearAllErrors
  };
};