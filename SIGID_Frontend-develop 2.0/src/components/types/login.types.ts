// Datos del formulario de login
export interface LoginFormData {
  email: string;
  password: string;
}

// Errores de validación
export interface ValidationErrors {
  email?: string;
  password?: string;
}

// Respuesta de la API de login
export interface LoginResponse {
  success: boolean;
  message?: string;
  token?: string;
  user?: UserData;
}

// Datos del usuario
export interface UserData {
  email: string;
  name?: string;
  id?: string;
  role?: string;
}

// Props comunes para inputs
export interface InputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  disabled?: boolean;
}

// Estado del formulario
export interface LoginFormState {
  isLoading: boolean;
  errors: ValidationErrors;
  formData: LoginFormData;
}