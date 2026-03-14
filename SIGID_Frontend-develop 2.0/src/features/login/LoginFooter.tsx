import React from 'react';

const LoginFooter: React.FC = () => {
  return (
    <div className="login-footer">
      <p>¿Necesitas ayuda? <a href="#soporte">Contacta soporte</a></p>
      <br />
      <p>¿No tienes cuenta? <a href="/register">Click aqui</a></p>
    </div>
  );
};

export default LoginFooter;