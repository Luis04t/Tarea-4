import React from 'react';

interface CompraFormProps {
  formData: any;
  suplidores: any[];
  productos: any[];
  selectedProductoId: string;
  cantidadInput: string;
  costoInput: string;
  onInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  onSelectProducto: (id: string) => void;
  onCantidadChange: (val: string) => void;
  onCostoChange: (val: string) => void;
  onAddDetalle: () => void;
  onRemoveDetalle: (index: number) => void;
  onSubmit: (e: React.FormEvent) => void;
  onCancel: () => void;
}

export const CompraForm: React.FC<CompraFormProps> = ({
  formData, suplidores, productos, selectedProductoId,
  cantidadInput, costoInput, onInputChange, onSelectProducto,
  onCantidadChange, onCostoChange, onAddDetalle, onRemoveDetalle,
  onSubmit, onCancel
}) => {
  
  // Buscamos el objeto del suplidor basado en el ID seleccionado en el form
  const currentSuplidor = suplidores.find(s => s.id === formData.suplidor_id);
  const totalCompra = formData.detalles.reduce((sum: number, d: any) => sum + d.subtotal, 0);

  return (
    <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '2rem', border: '1px solid #e5e7eb' }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>Registrar Nueva Compra</h2>

      <form onSubmit={onSubmit}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
          
          {/* Suplidor - Usando companyName de la API */}
          <div>
            <label style={{ display: 'block', fontWeight: '500', marginBottom: '0.5rem' }}>Suplidor *</label>
            <select 
              name="suplidor_id"
              value={formData.suplidor_id} 
              onChange={onInputChange}
              style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #d1d5db' }}
              required
            >
              <option value="">Seleccione un suplidor...</option>
              {suplidores.map(s => (
                <option key={s.id} value={s.id}>{s.companyName}</option>
              ))}
            </select>
          </div>

          {/* RNC - Solo lectura, se llena al elegir el suplidor */}
          <div>
            <label style={{ display: 'block', fontWeight: '500', marginBottom: '0.5rem' }}>RNC (Vista)</label>
            <input 
              type="text" 
              value={currentSuplidor?.rnc || ''} 
              readOnly 
              placeholder="RNC aparecerá aquí"
              style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #d1d5db', backgroundColor: '#f3f4f6', color: '#374151' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontWeight: '500', marginBottom: '0.5rem' }}>NCF *</label>
            <input 
              type="text" name="ncf" value={formData.ncf} onChange={onInputChange}
              placeholder="Ej: B0100000001"
              style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #d1d5db' }}
              required 
            />
          </div>

          <div>
            <label style={{ display: 'block', fontWeight: '500', marginBottom: '0.5rem' }}>Fecha</label>
            <input 
              type="date" name="fecha" value={formData.fecha} onChange={onInputChange}
              style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #d1d5db' }}
            />
          </div>
        </div>

        {/* Sección de Selección de Producto */}
        <div style={{ padding: '1.5rem', backgroundColor: '#fff7ed', borderRadius: '8px', marginBottom: '1.5rem', border: '1px solid #ffedd5' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr auto', gap: '1rem', alignItems: 'end' }}>
            <div>
              <label style={{ fontSize: '0.875rem', fontWeight: 'bold' }}>Producto</label>
              <select 
                value={selectedProductoId} 
                onChange={(e) => onSelectProducto(e.target.value)}
                style={{ width: '100%', padding: '0.5rem', borderRadius: '6px', border: '1px solid #d1d5db' }}
              >
                <option value="">Seleccione producto...</option>
                {productos.map(p => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label style={{ fontSize: '0.875rem', fontWeight: 'bold' }}>Cantidad</label>
              <input type="number" value={cantidadInput} onChange={(e) => onCantidadChange(e.target.value)} style={{ width: '100%', padding: '0.5rem', borderRadius: '6px', border: '1px solid #d1d5db' }} />
            </div>
            <div>
              <label style={{ fontSize: '0.875rem', fontWeight: 'bold' }}>Costo</label>
              <input type="number" value={costoInput} onChange={(e) => onCostoChange(e.target.value)} style={{ width: '100%', padding: '0.5rem', borderRadius: '6px', border: '1px solid #d1d5db' }} />
            </div>
            <button 
              type="button" onClick={onAddDetalle}
              style={{ backgroundColor: '#f97316', color: 'white', padding: '0.5rem 1.5rem', borderRadius: '6px', border: 'none', fontWeight: 'bold', cursor: 'pointer' }}
            >
              Añadir
            </button>
          </div>
        </div>

        {/* Tabla de Detalle */}
        <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '1.5rem' }}>
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: '2px solid #e5e7eb' }}>
              <th style={{ padding: '0.75rem' }}>Producto</th>
              <th style={{ padding: '0.75rem' }}>Cant.</th>
              <th style={{ padding: '0.75rem' }}>Costo</th>
              <th style={{ padding: '0.75rem' }}>Subtotal</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {formData.detalles.map((item: any, idx: number) => (
              <tr key={idx} style={{ borderBottom: '1px solid #f3f4f6' }}>
                <td style={{ padding: '0.75rem' }}>{item.nombre}</td>
                <td style={{ padding: '0.75rem' }}>{item.cantidad}</td>
                <td style={{ padding: '0.75rem' }}>RD$ {item.costo_unitario}</td>
                <td style={{ padding: '0.75rem' }}>RD$ {item.subtotal}</td>
                <td>
                  <button type="button" onClick={() => onRemoveDetalle(idx)} style={{ color: '#ef4444', border: 'none', background: 'none', cursor: 'pointer' }}>Quitar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>Total: RD$ {totalCompra.toLocaleString()}</span>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button type="button" onClick={onCancel} style={{ padding: '0.75rem 1.5rem', borderRadius: '8px', border: '1px solid #d1d5db', backgroundColor: 'white' }}>Cancelar</button>
            <button type="submit" style={{ padding: '0.75rem 1.5rem', borderRadius: '8px', backgroundColor: '#f97316', color: 'white', border: 'none', fontWeight: 'bold' }}>Guardar Compra</button>
          </div>
        </div>
      </form>
    </div>
  );
};