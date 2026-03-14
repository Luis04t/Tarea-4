import React from 'react';

const LoginHeader: React.FC = () => {
  return (
    <div className="login-header">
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
        <h1>SIGID</h1>
      </div>
      <p className="subtitle">
        Sistema Inteligente de Gestión de Inventarios y Demanda
      </p>
    </div>
  );
};

export default LoginHeader;