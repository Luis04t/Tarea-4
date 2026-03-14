import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Importar useNavigate
import { useLoginValidation } from '../../components/hooks/useLoginValidation';
import EmailInput from './EmailInput';
import PasswordInput from './PasswordInput';
import SubmitButton from './SubmitButton';
import apiClient from '../../api/apiClient';
import type LoginResponseDTO from '../../types/auth/loginResponse.dto';
import type LoginRequestDTO from '../../types/auth/loginRequest.dto';
import { getToken, removeAtLogout, saveTokenAtLogin } from '../../utils/jwtHandler';
import alertSuccess from '../../utils/alerts/alertSuccess';
import alertError from '../../utils/alerts/alertError';

const LoginForm: React.FC = () => {
  // removeAtLogout();
  const [formData, setFormData] = useState<LoginRequestDTO>({
    email: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const { errors, validateForm, clearError } = useLoginValidation();
  // movernos entre rutas
  const navigate = useNavigate();
  

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (!validateForm(formData)) {
      return;
    }

    setIsLoading(true);
    
    try {
      const response = await apiClient.post<LoginResponseDTO>("/auth/login", formData);
      console.log(response.data);
      alertSuccess("Autenticacion Exitosa!", `Bienvenido ${response.data.userName}.`);
      saveTokenAtLogin(response.data);
      navigate("/dashboard");
    } catch (err: any) {
      let error = err.response.data.message; // el middleware en el backend devuelve el siguiente objeto {statusCode, message, details}
      //entonces mostramos el message solamente para el cliente en la UI
      alertError("Lo sentimos", `Ha ocurrido un error: ${error}`, '<a href="#" style=color:red;>Restablecer contraseña</a>');
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Limpiar error al escribir
    clearError(name as keyof typeof errors);
  };

  return (
    <form onSubmit={handleSubmit} className="login-form" noValidate>
      <div className="form-section">
        <h2>Iniciar Sesión</h2>
        <p className="form-description">
          Ingresa tus credenciales para acceder al sistema
        </p>
      </div>

      <EmailInput
        value={formData.email}
        onChange={handleInputChange}
        error={errors.email}
        disabled={isLoading}
      />

      <PasswordInput
        value={formData.password}
        onChange={handleInputChange}
        error={errors.password}
        disabled={isLoading}
      />

      <SubmitButton isLoading={isLoading} />
    </form>
  );
};

export default LoginForm;