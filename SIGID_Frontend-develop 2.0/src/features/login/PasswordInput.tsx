import React, { useState } from 'react';

interface PasswordInputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  disabled?: boolean;
}

const PasswordInput: React.FC<PasswordInputProps> = ({ 
  value, 
  onChange, 
  error, 
  disabled = false 
}) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="form-group">
      <label htmlFor="password">Contraseña</label>
      <div className={`input-wrapper ${error ? 'error' : ''}`}>
        <input
          type={showPassword ? "text" : "password"}
          id="password"
          name="password"
          value={value}
          onChange={onChange}
          placeholder="••••••••"
          disabled={disabled}
          autoComplete="current-password"
        />
        <button
          type="button"
          className="toggle-password"
          onClick={() => setShowPassword(!showPassword)}
          tabIndex={-1}
          aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
        >
          {showPassword ? (
            <svg viewBox="0 0 24 24" fill="none">
              <path 
                d="M13.875 18.825C13.26 18.94 12.64 19 12 19C7 19 2.73 15.11 1 10C2.07 6.61 4.41 3.93 7.43 2.49M9.88 9.88C9.58528 10.1547 9.34896 10.4862 9.18565 10.8547C9.02235 11.2233 8.93547 11.621 8.93046 12.0237C8.92546 12.4264 9.00242 12.826 9.15721 13.1983C9.31201 13.5707 9.54144 13.908 9.82975 14.1897C10.1181 14.4714 10.4592 14.6915 10.8337 14.8372C11.2083 14.9829 11.6086 15.0512 12.0113 15.0378C12.414 15.0243 12.809 14.9294 13.1732 14.7587C13.5373 14.5881 13.8627 14.3453 14.13 14.045M17.94 17.94C16.2306 19.243 14.1491 19.9649 12 20C7 20 2.73 16.11 1 11C2.29 7.08 4.91 3.97 8.24 2.24L17.94 17.94ZM9.9 4.24C10.5883 4.0789 11.2931 3.99836 12 4C17 4 21.27 7.89 23 13C22.18 15.5 20.71 17.71 18.82 19.45L9.9 4.24Z" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
              <path 
                d="M1 1L23 23" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none">
              <path 
                d="M1 12C1 12 5 4 12 4C19 4 23 12 23 12C23 12 19 20 12 20C5 20 1 12 1 12Z" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
              <path 
                d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
            </svg>
          )}
        </button>
      </div>
      {error && (
        <span className="error-message animate-error">{error}</span>
      )}
    </div>
  );
};

export default PasswordInput;