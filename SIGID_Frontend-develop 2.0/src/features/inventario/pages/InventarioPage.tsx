import React from 'react';

export const InventarioPage: React.FC = () => {
  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: 'black', marginBottom: '1rem' }}>
          Inventario
        </h2>
        <p style={{ color: '#666', marginBottom: '2rem' }}>
          Control de stock y movimientos de productos
        </p>
        
        <div style={{
          backgroundColor: '#f9fafb',
          border: '2px dashed #e5e7eb',
          borderRadius: '12px',
          padding: '4rem 2rem',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📋</div>
          <h3 style={{ fontSize: '1.5rem', color: '#666', fontWeight: '500' }}>
            Página de Inventario en construcción
          </h3>
        </div>
      </div>
    </div>
  );
};
