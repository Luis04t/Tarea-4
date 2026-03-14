import React, { useState, useEffect, useCallback } from 'react';
import apiClient from '../../../api/apiClient';
import { DashboardCards } from '../components/DashboardCards';
import { LowStockTable } from '../components/LowStockTable';

interface DashboardSummary {
  totalProducts: number;
  totalInventoryValue: number;
  lowStockProducts: number;
}

interface LowStockProduct {
  id: string;
  name: string;
  description: string;
  price: number;
  cost: number;
  currentStock: number;
  minimumStock: number;
  stockDifference: number;
  status: string;
}

export const DashboardPage: React.FC = () => {
  const [summary, setSummary]           = useState<DashboardSummary | null>(null);
  const [lowStock, setLowStock]         = useState<LowStockProduct[]>([]);
  const [loading, setLoading]           = useState(true);
  const [error, setError]               = useState<string | null>(null);
  const [showLowStock, setShowLowStock] = useState(false);

  const fetchData = useCallback(async () => {
  try {
    setLoading(true);
    setError(null);

    const [summaryRes, lowStockRes] = await Promise.all([
      apiClient.get("inventory/stats"),
      apiClient.get("inventory/low-stock")
    ]);

    const summaryData = summaryRes.data?.data ?? summaryRes.data;
    const lowStockData = lowStockRes.data?.data ?? lowStockRes.data;

    setSummary(summaryData);
    setLowStock(Array.isArray(lowStockData) ? lowStockData : []);

  } catch (err: any) {
    const msg = err?.response?.data?.message ?? 'Error al cargar los datos del dashboard';
    setError(msg);
  } finally {
    setLoading(false);
  }
}, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  if (loading) return (
    <div style={{ padding: '2rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#666' }}>
        <div style={{
          width: '18px', height: '18px',
          border: '3px solid #ff8c42', borderTopColor: 'transparent',
          borderRadius: '50%', animation: 'spin 0.7s linear infinite',
        }} />
        <span>Cargando dashboard...</span>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    </div>
  );

  if (error) return (
    <div style={{ padding: '2rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{
          padding: '1.5rem', backgroundColor: '#fee2e2',
          border: '2px solid #fca5a5', borderRadius: '12px', color: '#991b1b',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem',
        }}>
          <div>
            <strong style={{ display: 'block', marginBottom: '0.25rem' }}>Error de conexión</strong>
            <span style={{ fontSize: '0.875rem' }}>{error}</span>
          </div>
          <button onClick={fetchData} style={{
            padding: '0.75rem 1.5rem', backgroundColor: '#dc2626',
            color: 'white', border: 'none', borderRadius: '8px',
            fontSize: '1rem', fontWeight: '600', cursor: 'pointer',
          }}>
            Reintentar
          </button>
        </div>
      </div>
    </div>
  );

  const hayStockBajo = (summary?.lowStockProducts ?? 0) > 0;

  return (
    <>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .warehouse-img { animation: fadeIn 0.4s ease both; }
        .table-section  { animation: fadeIn 0.4s ease both; }
      `}</style>

      <div style={{ padding: '2rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

          {/* Encabezado */}
          <div style={{
            display: 'flex', alignItems: 'flex-start',
            justifyContent: 'space-between', flexWrap: 'wrap',
            gap: '1rem', marginBottom: '2rem',
          }}>
            <div>
              <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: 'black', marginBottom: '0.5rem' }}>
                Dashboard
              </h2>
              <p style={{ color: '#666' }}>Resumen general del inventario</p>
            </div>
            <button onClick={fetchData} style={{
              display: 'flex', alignItems: 'center', gap: '0.5rem',
              padding: '0.75rem 1.5rem', backgroundColor: 'white',
              border: '2px solid #e5e7eb', borderRadius: '8px',
              fontSize: '0.95rem', fontWeight: '600', cursor: 'pointer', color: 'black',
            }}>
              ↻ Actualizar
            </button>
          </div>

          {/* Tarjetas */}
          {summary && <DashboardCards summary={summary} />}

          {/* Alerta stock bajo */}
          {hayStockBajo && (
            <div style={{
              display: 'flex', alignItems: 'center',
              justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem',
              padding: '1rem 1.5rem', marginBottom: '2rem',
              backgroundColor: '#fff5f5', border: '2px solid #fca5a5', borderRadius: '12px',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#ef4444' }} />
                <div>
                  <p style={{ fontWeight: '600', color: '#991b1b', fontSize: '0.95rem' }}>
                    {summary?.lowStockProducts} producto(s) requieren reposición
                  </p>
                  
                </div>
              </div>
              <button
                onClick={() => setShowLowStock(prev => !prev)}
                style={{
                  padding: '0.6rem 1.5rem',
                  backgroundColor: showLowStock ? 'white' : '#dc2626',
                  color: showLowStock ? '#dc2626' : 'white',
                  border: '2px solid #dc2626', borderRadius: '8px',
                  fontSize: '0.875rem', fontWeight: '600', cursor: 'pointer',
                }}>
                {showLowStock ? 'Ocultar lista' : 'Ver productos'}
              </button>
            </div>
          )}

          {/* Imagen almacén — visible cuando tabla está oculta */}
          {!showLowStock && (
            <div className="warehouse-img" style={{
              width: '100%', borderRadius: '16px', overflow: 'hidden',
              marginBottom: '2rem', border: '2px solid #f3f4f6',
              maxHeight: '340px', position: 'relative',
            }}>
              <img
                src="/src/assets/almacen-img.jpg"
                alt="Almacén"
                style={{ width: '100%', height: '340px', objectFit: 'cover', display: 'block' }}
              />
              <div style={{
                position: 'absolute', bottom: 0, left: 0, right: 0,
                padding: '1.5rem 2rem',
                background: 'linear-gradient(to top, rgba(0,0,0,0.6), transparent)',
              }}>
                <p style={{ color: 'white', fontWeight: 'bold', fontSize: '1.25rem', marginBottom: '0.25rem' }}>
                  SIGID
                </p>
               
              </div>
            </div>
          )}

          {/* Tabla stock bajo — reemplaza la imagen */}
          {showLowStock && (
            <div className="table-section">
              <div style={{
                display: 'flex', alignItems: 'center',
                justifyContent: 'space-between', marginBottom: '1rem',
                flexWrap: 'wrap', gap: '0.5rem',
              }}>
                <div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'black', marginBottom: '0.25rem' }}>
                    Productos con Stock Bajo
                  </h3>
               
                </div>
                <span style={{
                  padding: '0.4rem 1rem', backgroundColor: '#fee2e2',
                  color: '#991b1b', borderRadius: '9999px',
                  fontSize: '0.875rem', fontWeight: '600', border: '1px solid #fca5a5',
                }}>
                  {lowStock.length} productos
                </span>
              </div>
              <LowStockTable productos={lowStock} />
            </div>
          )}

        </div>
      </div>
    </>
  );
};