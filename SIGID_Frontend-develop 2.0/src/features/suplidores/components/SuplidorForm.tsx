import React from 'react';

interface SuplidorFormProps {
  formData: any;
  errors: any;
  isEditing: boolean;
  onInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
  onCancel: () => void;
}

export const SuplidorForm: React.FC<SuplidorFormProps> = ({
  formData, errors, isEditing, onInputChange, onSubmit, onCancel
}) => {
  return (
    <div style={{
      backgroundColor: 'white', borderRadius: '12px', border: '2px solid #f3f4f6',
      padding: '2rem', maxWidth: '800px', margin: '0 auto'
    }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'black', marginBottom: '2rem' }}>
        {isEditing ? 'Editar Suplidor' : 'Nuevo Suplidor'}
      </h2>

      <form onSubmit={onSubmit}>
        <div style={{ display: 'grid', gap: '1.5rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'black', fontWeight: '500' }}>
              Nombre de la Empresa <span style={{ color: '#dc2626' }}>*</span>
            </label>
            <input
              type="text" name="empresa" value={formData.empresa} onChange={onInputChange}
              style={{
                width: '100%', padding: '0.75rem', borderRadius: '8px', fontSize: '1rem', outline: 'none',
                border: `2px solid ${errors.empresa ? '#dc2626' : '#e5e7eb'}`
              }}
            />
            {errors.empresa && <p style={{ color: '#dc2626', fontSize: '0.875rem', marginTop: '0.25rem' }}>{errors.empresa}</p>}
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'black', fontWeight: '500' }}>
              RNC <span style={{ color: '#dc2626' }}>*</span>
            </label>
            <input
              type="text" name="rnc" value={formData.rnc} onChange={onInputChange}
              style={{
                width: '100%', padding: '0.75rem', borderRadius: '8px', fontSize: '1rem', outline: 'none',
                border: `2px solid ${errors.rnc ? '#dc2626' : '#e5e7eb'}`
              }}
            />
            {errors.rnc && <p style={{ color: '#dc2626', fontSize: '0.875rem', marginTop: '0.25rem' }}>{errors.rnc}</p>}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'black', fontWeight: '500' }}>Teléfono</label>
              <input
                type="text" name="telefono" value={formData.telefono} onChange={onInputChange}
                style={{ width: '100%', padding: '0.75rem', border: '2px solid #e5e7eb', borderRadius: '8px', fontSize: '1rem', outline: 'none' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'black', fontWeight: '500' }}>Correo Electrónico</label>
              <input
                type="email" name="correo" value={formData.correo} onChange={onInputChange}
                style={{
                  width: '100%', padding: '0.75rem', borderRadius: '8px', fontSize: '1rem', outline: 'none',
                  border: `2px solid ${errors.correo ? '#dc2626' : '#e5e7eb'}`
                }}
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'black', fontWeight: '500' }}>Dirección</label>
            <textarea
              name="direccion" value={formData.direccion} onChange={onInputChange} rows={3}
              style={{ width: '100%', padding: '0.75rem', border: '2px solid #e5e7eb', borderRadius: '8px', fontSize: '1rem', outline: 'none', resize: 'vertical' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'black', fontWeight: '500' }}>Estado del Suplidor</label>
            <select
              name="estado" value={formData.estado} onChange={onInputChange}
              style={{ width: '100%', padding: '0.75rem', border: '2px solid #e5e7eb', borderRadius: '8px', fontSize: '1rem', outline: 'none', backgroundColor: 'white' }}
            >
              <option value="Active">Activo</option>
              <option value="Inactive">Inactivo</option>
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