import React from 'react';
import type { LowStockProduct } from '../../../components/services/dashboardService';
interface LowStockTableProps {
  productos: LowStockProduct[];
}

export const LowStockTable: React.FC<LowStockTableProps> = ({ productos }) => {
  if (productos.length === 0) {
    return (
      <div style={{
        textAlign: 'center', padding: '3rem',
        backgroundColor: '#f9fafb', borderRadius: '12px',
        border: '2px dashed #e5e7eb', color: '#666',
      }}>
        <p style={{ fontSize: '1.1rem' }}>No hay productos con stock bajo.</p>
      </div>
    );
  }
  return (
    <div style={{ backgroundColor: 'white', borderRadius: '12px', border: '2px solid #f3f4f6', overflow: 'hidden' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#fff5f0' }}>
            <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600', color: 'black', borderBottom: '2px solid #ff8c42' }}>Nombre</th>
            <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600', color: 'black', borderBottom: '2px solid #ff8c42' }}>Descripción</th>
            <th style={{ padding: '1rem', textAlign: 'right', fontWeight: '600', color: 'black', borderBottom: '2px solid #ff8c42' }}>Precio</th>
            <th style={{ padding: '1rem', textAlign: 'center', fontWeight: '600', color: 'black', borderBottom: '2px solid #ff8c42' }}>Stock Actual</th>
            <th style={{ padding: '1rem', textAlign: 'center', fontWeight: '600', color: 'black', borderBottom: '2px solid #ff8c42' }}>Stock Mínimo</th>
            <th style={{ padding: '1rem', textAlign: 'center', fontWeight: '600', color: 'black', borderBottom: '2px solid #ff8c42' }}>Diferencia</th>
            <th style={{ padding: '1rem', textAlign: 'center', fontWeight: '600', color: 'black', borderBottom: '2px solid #ff8c42' }}>Estado</th>
          </tr>
        </thead>
        <tbody>
          {productos.map((p) => (
            <tr key={p.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
              <td style={{ padding: '1rem', color: 'black' }}>{p.name}</td>
              <td style={{ padding: '1rem', color: '#666' }}>{p.description || '—'}</td>
              <td style={{ padding: '1rem', textAlign: 'right', color: 'black', fontWeight: '600' }}>
                RD$ {(p.price || 0).toLocaleString()}
              </td>
              <td style={{ padding: '1rem', textAlign: 'center' }}>
                <span style={{
                  padding: '0.25rem 0.75rem', borderRadius: '9999px',
                  fontSize: '0.875rem', fontWeight: '500',
                  backgroundColor: '#fee2e2', color: '#991b1b',
                }}>
                  {p.currentStock}
                </span>
              </td>
              <td style={{ padding: '1rem', textAlign: 'center', color: '#666', fontWeight: '600' }}>
                {p.minimumStock}
              </td>
              <td style={{ padding: '1rem', textAlign: 'center', color: '#f59e0b', fontWeight: '600' }}>
                -{p.stockDifference}
              </td>
              <td style={{ padding: '1rem', textAlign: 'center' }}>
                <span style={{
                  padding: '0.25rem 0.75rem', borderRadius: '9999px',
                  fontSize: '0.875rem', fontWeight: '500',
                  backgroundColor: p.status === 'Active' ? '#dcfce7' : '#fee2e2',
                  color: p.status === 'Active' ? '#166534' : '#991b1b',
                }}>
                  {p.status === 'Active' ? 'Activo' : 'Inactivo'}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};