import React from 'react';

interface SubmitButtonProps {
  isLoading: boolean;
  disabled?: boolean;
}

const SubmitButton: React.FC<SubmitButtonProps> = ({ 
  isLoading, 
  disabled = false 
}) => {
  return (
    <button 
      type="submit" 
      className="submit-btn"
      disabled={isLoading || disabled}
    >
      {isLoading ? (
        <>
          <div className="spinner"></div>
          <span>Iniciando sesión...</span>
        </>
      ) : (
        <>
          <span>Iniciar Sesión</span>
          <svg viewBox="0 0 24 24" fill="none">
            <path 
              d="M5 12H19M19 12L12 5M19 12L12 19" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
          </svg>
        </>
      )}
    </button>
  );
};

export default SubmitButton;