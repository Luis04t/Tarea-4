import React from 'react';
import type { DashboardSummary } from '../../../components/services/dashboardService';

const fmtMoneda = (n: number) =>
  `RD$ ${n.toLocaleString('es-DO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

interface DashboardCardsProps {
  summary: DashboardSummary;
}

export const DashboardCards: React.FC<DashboardCardsProps> = ({ summary }) => {
  const hayStockBajo = summary.lowStockProducts > 0;

  return (
    <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
      <div style={{
        flex: 1, minWidth: '220px', backgroundColor: 'white',
        borderRadius: '12px', border: '2px solid #f3f4f6', padding: '1.5rem',
      }}>
        <p style={{ color: '#666', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Total de Productos</p>
        <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#ff8c42', marginBottom: '0.25rem' }}>
          {summary.totalProducts}
        </p>
        <p style={{ color: '#666', fontSize: '0.875rem' }}>Productos registrados</p>
      </div>
      <div style={{
        flex: 1, minWidth: '220px', backgroundColor: 'white',
        borderRadius: '12px', border: '2px solid #f3f4f6', padding: '1.5rem',
      }}>
        <p style={{ color: '#666', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Valor del Inventario</p>
        <p style={{ fontSize: '2rem', fontWeight: 'bold', color: 'black', marginBottom: '0.25rem' }}>
          {fmtMoneda(summary.totalInventoryValue)}
        </p>
        <p style={{ color: '#666', fontSize: '0.875rem' }}></p>
      </div>
      <div style={{
        flex: 1, minWidth: '220px', backgroundColor: 'white',
        borderRadius: '12px', border: `2px solid ${hayStockBajo ? '#fca5a5' : '#f3f4f6'}`, padding: '1.5rem',
      }}>
        <p style={{ color: '#666', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Productos con Stock Bajo</p>
        <p style={{ fontSize: '2rem', fontWeight: 'bold', color: hayStockBajo ? '#dc2626' : 'black', marginBottom: '0.25rem' }}>
          {summary.lowStockProducts}
        </p>
        <p style={{ color: '#666', fontSize: '0.875rem' }}>Por debajo del stock mínimo</p>
      </div>
    </div>
  );
};