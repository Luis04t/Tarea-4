import React, { useState, useEffect } from 'react';

interface VentaFormProps {
  formData: any;
  productosDisponibles: any[];
  onInputChange: (e: any) => void;
  onAddProducto: (producto: any) => void;
  onRemoveProducto: (index: number) => void;
  onSubmit: (e: React.FormEvent) => void;
  onCancel: () => void;
  onRefreshInventario: () => Promise<void>;
}

export const VentaForm: React.FC<VentaFormProps> = ({
  formData,
  productosDisponibles,
  onInputChange,
  onAddProducto,
  onRemoveProducto,
  onSubmit,
  onCancel,
  onRefreshInventario
}) => {

  const [selectedId, setSelectedId] = useState('');
  const [cantidad, setCantidad] = useState('');
  const [ncfSugerido, setNcfSugerido] = useState('E310000000001');
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    const tieneRNC = formData.rncComprador && formData.rncComprador.trim() !== '';
    const prefijo = tieneRNC ? 'E32' : 'E31';
    setNcfSugerido(`${prefijo}000000001`);
  }, [formData.rncComprador]);

  const handleFocus = async () => {
    setIsRefreshing(true);
    await onRefreshInventario();
    setIsRefreshing(false);
  };

  const handleAddClick = () => {

    const prod = productosDisponibles.find(p => p.id === selectedId);

    if (!prod || !cantidad || parseInt(cantidad) <= 0) {
      alert("Seleccione un producto y cantidad válida");
      return;
    }

    const precioActual = Number(prod.price || 0);
    const subtotal = parseInt(cantidad) * precioActual;

    onAddProducto({
      productoId: prod.id,
      nombre: prod.name,
      cantidad: parseInt(cantidad),
      precioUnitario: precioActual,
      subtotal: subtotal
    });

    setSelectedId('');
    setCantidad('');
  };

  // =========================
  // CALCULOS VISUALES
  // =========================

  const subtotalVenta = formData.productos.reduce(
    (sum: number, p: any) => sum + p.subtotal,
    0
  );

  const itbis = subtotalVenta * 0.18;

  const totalVenta = subtotalVenta + itbis;

  return (
    <div style={{
      backgroundColor: 'white',
      borderRadius: '12px',
      border: '2px solid #f3f4f6',
      padding: '2rem',
      maxWidth: '900px',
      margin: '0 auto'
    }}>

      <h2 style={{
        fontSize: '1.5rem',
        fontWeight: 'bold',
        color: 'black',
        marginBottom: '1.5rem'
      }}>
        Nueva Venta
      </h2>

      <form onSubmit={(e) => { e.preventDefault(); formData.ncf = ncfSugerido; onSubmit(e); }}>

        {/* DATOS DEL COMPRADOR */}

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.5fr 1fr 1fr',
          gap: '1.5rem',
          marginBottom: '1.5rem'
        }}>

          <div>
            <label style={{ display: 'block', fontWeight: '500', marginBottom: '0.5rem', color: 'black' }}>
              Nombre del Comprador *
            </label>

            <input
              type="text"
              name="nombreComprador"
              value={formData.nombreComprador}
              onChange={onInputChange}
              required
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '2px solid #e5e7eb',
                borderRadius: '8px'
              }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontWeight: '500', marginBottom: '0.5rem', color: 'black' }}>
              RNC Comprador *
            </label>

            <input
              type="text"
              name="rncComprador"
              value={formData.rncComprador}
              onChange={onInputChange}
              required
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '2px solid #e5e7eb',
                borderRadius: '8px'
              }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontWeight: '500', marginBottom: '0.5rem', color: 'black' }}>
              NCF (Automático)
            </label>

            <input
              type="text"
              value={ncfSugerido}
              readOnly
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '2px solid #e5e7eb',
                borderRadius: '8px',
                backgroundColor: '#f3f4f6'
              }}
            />
          </div>

        </div>

        {/* SELECCIONAR PRODUCTOS */}

        <div style={{
          backgroundColor: '#f9fafb',
          padding: '1.5rem',
          borderRadius: '12px',
          marginBottom: '1.5rem'
        }}>

          <h3 style={{ fontWeight: 'bold', marginBottom: '1rem' }}>
            {isRefreshing ? '🔄 Actualizando Inventario...' : 'Seleccionar Productos'}
          </h3>

          <div style={{
            display: 'flex',
            gap: '1rem',
            alignItems: 'flex-end'
          }}>

            <div style={{ flex: 2 }}>
              <label style={{ fontSize: '0.875rem' }}>Producto</label>

              <select
                value={selectedId}
                onFocus={handleFocus}
                onChange={(e) => setSelectedId(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '2px solid #e5e7eb',
                  borderRadius: '8px',
                  cursor: 'pointer'
                }}
              >

                <option value="">Seleccione un producto del inventario...</option>

                {productosDisponibles.map(p => (
                  <option key={p.id} value={p.id}>
                    {p.name} (Stock: {p.currStock}) - RD${Number(p.price).toLocaleString()}
                  </option>
                ))}

              </select>
            </div>

            <div style={{ flex: 1 }}>
              <label style={{ fontSize: '0.875rem' }}>Cantidad</label>

              <input
                type="number"
                value={cantidad}
                onChange={(e) => setCantidad(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '2px solid #e5e7eb',
                  borderRadius: '8px'
                }}
              />
            </div>

            <button
              type="button"
              onClick={handleAddClick}
              style={{
                padding: '0.75rem 1.5rem',
                backgroundColor: '#ff8c42',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontWeight: 'bold',
                cursor: 'pointer'
              }}
            >
              Agregar
            </button>

          </div>

        </div>

        {/* TABLA DE PRODUCTOS */}

        {formData.productos.length > 0 && (

          <div style={{ marginBottom: '1.5rem', overflowX: 'auto' }}>

            <table style={{ width: '100%', borderCollapse: 'collapse' }}>

              <thead>
                <tr style={{ borderBottom: '2px solid #f3f4f6', textAlign: 'left' }}>
                  <th style={{ padding: '0.5rem' }}>Producto</th>
                  <th style={{ padding: '0.5rem' }}>Cantidad</th>
                  <th style={{ padding: '0.5rem' }}>Precio</th>
                  <th style={{ padding: '0.5rem' }}>Subtotal</th>
                  <th style={{ padding: '0.5rem' }}>Acción</th>
                </tr>
              </thead>

              <tbody>

                {formData.productos.map((p: any, index: number) => (

                  <tr key={index} style={{ borderBottom: '1px solid #f3f4f6' }}>

                    <td style={{ padding: '0.5rem' }}>{p.nombre}</td>

                    <td style={{ padding: '0.5rem' }}>{p.cantidad}</td>

                    <td style={{ padding: '0.5rem' }}>
                      RD${p.precioUnitario.toLocaleString()}
                    </td>

                    <td style={{ padding: '0.5rem', fontWeight: 'bold' }}>
                      RD${p.subtotal.toLocaleString()}
                    </td>

                    <td style={{ padding: '0.5rem' }}>
                      <button
                        type="button"
                        onClick={() => onRemoveProducto(index)}
                        style={{
                          color: 'red',
                          border: 'none',
                          background: 'none',
                          cursor: 'pointer',
                          fontWeight: 'bold'
                        }}
                      >
                        Quitar
                      </button>
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

        {/* SUBTOTAL ITBIS TOTAL */}

        <div style={{ textAlign: 'right', marginBottom: '2rem' }}>

          <div style={{
            fontSize: '1.1rem',
            fontWeight: '500',
            marginBottom: '0.5rem',
            color: '#444'
          }}>
            Subtotal: RD${subtotalVenta.toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </div>

          <div style={{
            fontSize: '1rem',
            marginBottom: '0.5rem',
            color: '#666'
          }}>
            ITBIS (18%): RD${itbis.toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </div>

          <div style={{
            fontSize: '1.3rem',
            fontWeight: 'bold',
            color: '#ff8c42'
          }}>
            Total: RD${totalVenta.toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </div>

        </div>

        {/* BOTONES */}

        <div style={{ display: 'flex', gap: '1rem' }}>

          <button
            type="submit"
            disabled={formData.productos.length === 0}
            style={{
              flex: 1,
              padding: '0.75rem',
              backgroundColor: '#ff8c42',
              color: 'white',
              borderRadius: '8px',
              border: 'none',
              fontWeight: 'bold',
              cursor: 'pointer',
              opacity: formData.productos.length === 0 ? 0.6 : 1
            }}
          >
            Registrar Venta
          </button>

          <button
            type="button"
            onClick={onCancel}
            style={{
              flex: 1,
              padding: '0.75rem',
              backgroundColor: '#e5e7eb',
              borderRadius: '8px',
              border: 'none',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}
          >
            Cancelar
          </button>

        </div>

      </form>

    </div>
  );
};