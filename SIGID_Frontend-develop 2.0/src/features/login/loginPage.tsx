import React from 'react';
import LoginBackground from './LoginBackground';
import LoginHeader from './LoginHeader';
import LoginForm from './LoginForm';
import LoginFooter from './LoginFooter';
import './Login.css';

/**
 * Componente principal de Login
 * Orquesta todos los subcomponentes para crear la página de inicio de sesión
 */
const Login: React.FC = () => {
  return (
    <div className="login-container">
      <LoginBackground />
      
      <div className="login-content">
        <div className="login-card">
          <LoginHeader />
          <LoginForm />
          <LoginFooter />
        </div>
      </div>
    </div>
  );
};

export default Login;