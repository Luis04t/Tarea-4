import React from 'react';

interface ProductoFormProps {
  formData: any;
  errors: any;
  isEditing: boolean;
  onInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
  onCancel: () => void;
}

export const ProductoForm: React.FC<ProductoFormProps> = ({
  formData, errors, isEditing, onInputChange, onSubmit, onCancel
}) => {
  return (
    <div style={{
      backgroundColor: 'white', borderRadius: '12px', border: '2px solid #f3f4f6',
      padding: '2rem', maxWidth: '800px', margin: '0 auto'
    }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'black', marginBottom: '2rem' }}>
        {isEditing ? 'Editar Producto' : 'Nuevo Producto'}
      </h2>

      <form onSubmit={onSubmit}>
        <div style={{ display: 'grid', gap: '1.5rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'black', fontWeight: '500' }}>
              Nombre del Producto <span style={{ color: '#dc2626' }}>*</span>
            </label>
            <input
              type="text" name="nombre" value={formData.nombre} onChange={onInputChange}
              style={{
                width: '100%', padding: '0.75rem', borderRadius: '8px', fontSize: '1rem', outline: 'none',
                border: `2px solid ${errors.nombre ? '#dc2626' : '#e5e7eb'}`
              }}
            />
            {errors.nombre && <p style={{ color: '#dc2626', fontSize: '0.875rem', marginTop: '0.25rem' }}>{errors.nombre}</p>}
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'black', fontWeight: '500' }}>Descripción</label>
            <textarea
              name="descripcion" value={formData.descripcion} onChange={onInputChange} rows={3}
              style={{ width: '100%', padding: '0.75rem', border: '2px solid #e5e7eb', borderRadius: '8px', fontSize: '1rem', outline: 'none', resize: 'vertical' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'black', fontWeight: '500' }}>
              Precio de Venta <span style={{ color: '#dc2626' }}>*</span>
            </label>
            <input
              type="number" name="precio_venta" value={formData.precio_venta} onChange={onInputChange} step="0.01" min="0"
              style={{
                width: '100%', padding: '0.75rem', borderRadius: '8px', fontSize: '1rem', outline: 'none',
                border: `2px solid ${errors.precio_venta ? '#dc2626' : '#e5e7eb'}`
              }}
            />
            {errors.precio_venta && <p style={{ color: '#dc2626', fontSize: '0.875rem', marginTop: '0.25rem' }}>{errors.precio_venta}</p>}
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'black', fontWeight: '500' }}>
              Costo de Compra {isEditing && '(solo consulta)'}
            </label>
            <input
              type="number" name="costo_compra" value={formData.costo_compra} onChange={onInputChange}
              disabled={isEditing} step="0.01" min="0"
              style={{
                width: '100%', padding: '0.75rem', border: '2px solid #e5e7eb', borderRadius: '8px', fontSize: '1rem', outline: 'none',
                backgroundColor: isEditing ? '#f9fafb' : 'white', cursor: isEditing ? 'not-allowed' : 'text'
              }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'black', fontWeight: '500' }}>
                Cantidad Actual <span style={{ color: '#dc2626' }}>*</span>
              </label>
              <input
                type="number" name="cantidad_actual" value={formData.cantidad_actual} onChange={onInputChange} min="0"
                style={{
                  width: '100%', padding: '0.75rem', borderRadius: '8px', fontSize: '1rem', outline: 'none',
                  border: `2px solid ${errors.cantidad_actual ? '#dc2626' : '#e5e7eb'}`
                }}
              />
              {errors.cantidad_actual && <p style={{ color: '#dc2626', fontSize: '0.875rem', marginTop: '0.25rem' }}>{errors.cantidad_actual}</p>}
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'black', fontWeight: '500' }}>Stock Mínimo</label>
              <input
                type="number" name="stock_minimo" value={formData.stock_minimo} onChange={onInputChange} min="0"
                style={{ width: '100%', padding: '0.75rem', border: '2px solid #e5e7eb', borderRadius: '8px', fontSize: '1rem', outline: 'none' }}
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'black', fontWeight: '500' }}>Estado del Producto</label>
            <select
              name="estado_producto" value={formData.estado_producto} onChange={onInputChange}
              style={{ width: '100%', padding: '0.75rem', border: '2px solid #e5e7eb', borderRadius: '8px', fontSize: '1rem', outline: 'none', backgroundColor: 'white' }}
            >
              <option value="Activo">Activo</option>
              <option value="Inactivo">Inactivo</option>
            </select>
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <button type="submit" style={{ flex: '1', padding: '0.75rem', backgroundColor: '#ff8c42', color: 'white', border: 'none', borderRadius: '8px', fontSize: '1rem', fontWeight: '600', cursor: 'pointer' }}>
              {isEditing ? 'Actualizar' : 'Crear'}
            </button>
            <button type="button" onClick={onCancel} style={{ flex: '1', padding: '0.75rem', backgroundColor: 'white', color: 'black', border: '2px solid #e5e7eb', borderRadius: '8px', fontSize: '1rem', fontWeight: '600', cursor: 'pointer' }}>
              Cancelar
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};