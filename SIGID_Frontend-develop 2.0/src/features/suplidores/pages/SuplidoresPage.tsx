import React, { useState, useEffect } from 'react';
import { SuplidorForm } from '../components/SuplidorForm';
import apiClient from '../../../api/apiClient';

interface Suplidor {
  id: string;
  companyName: string;
  rnc: string;
  phone: string;
  email: string;
  address: string;
  status: string; // "Active" | "Inactive"
}

interface FormErrors { [key: string]: string; }

const initialFormState = {
  empresa: '',
  rnc: '',
  telefono: '',
  correo: '',
  direccion: '',
  estado: 'Active' as 'Active' | 'Inactive'
};

export const SuplidoresPage: React.FC = () => {
  const [suplidores, setSuplidores] = useState<Suplidor[]>([]);
  const [filteredSuplidores, setFilteredSuplidores] = useState<Suplidor[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedSuplidor, setSelectedSuplidor] = useState<Suplidor | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});

  const [formData, setFormData] = useState(initialFormState);

  const fetchSuplidores = async () => {
    try {
      const response = await apiClient.get("/suppliers/get-all");
      setSuplidores(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      console.error("Error cargando suplidores:", error);
    }
  };

  useEffect(() => {
    fetchSuplidores();
  }, []);

  useEffect(() => {
    const filtered = suplidores.filter(s =>
      (s.companyName && s.companyName.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (s.rnc && s.rnc.includes(searchTerm))
    );
    setFilteredSuplidores(filtered);
  }, [searchTerm, suplidores]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => { const n = { ...prev }; delete n[name]; return n; });
  };

  const validateForm = () => {
    const n: FormErrors = {};
    if (!formData.empresa.trim()) n.empresa = 'El nombre de la empresa es obligatorio';
    if (!formData.rnc.trim()) n.rnc = 'El RNC es obligatorio';
    setErrors(n); 
    return Object.keys(n).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); 
    if (!validateForm()) return;

    const payload = {
      companyName: formData.empresa,
      rnc: formData.rnc,
      phone: formData.telefono,
      email: formData.correo,
      address: formData.direccion,
      status: formData.estado
    };

    try {
      if (isEditing && selectedSuplidor) { 
        await apiClient.put(`/suppliers/update/${selectedSuplidor.id}`, payload); 
      } else { 
        await apiClient.post('/suppliers/add', payload);
      }
      await fetchSuplidores();
      resetForm();
    } catch (error) { 
      console.error("Error al procesar:", error); 
      alert("Error de conexión con el servidor"); 
    }
  };

  const handleEdit = (s: Suplidor) => {
    setFormData({
      empresa: s.companyName || '',
      rnc: s.rnc || '',
      telefono: s.phone || '',
      correo: s.email || '',
      direccion: s.address || '',
      estado: (s.status as 'Active' | 'Inactive') || 'Active'
    });
    setSelectedSuplidor(s); 
    setIsEditing(true);
    setShowForm(true);
  };

  const resetForm = () => {
    setFormData(initialFormState);
    setErrors({}); 
    setShowForm(false); 
    setIsEditing(false); 
    setSelectedSuplidor(null);
  };

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: 'black', marginBottom: '0.5rem' }}>Suplidores</h2>
          <p style={{ color: '#666' }}>Gestión de proveedores</p>
        </div>

        {!showForm ? (
          <>
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
              <input 
                type="text" 
                placeholder="Buscar por empresa o RNC..." 
                value={searchTerm} 
                onChange={(e) => setSearchTerm(e.target.value)} 
                style={{ flex: '1', minWidth: '250px', padding: '0.75rem 1rem', border: '2px solid #e5e7eb', borderRadius: '8px', fontSize: '1rem', outline: 'none' }} 
              />
              <button onClick={() => setShowForm(true)} style={{ backgroundColor: '#ff8c42', color: 'white', padding: '0.75rem 2rem', borderRadius: '8px', border: 'none', fontSize: '1rem', fontWeight: '600', cursor: 'pointer' }}>
                + Nuevo Suplidor
              </button>
            </div>

            {filteredSuplidores.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '3rem', backgroundColor: '#f9fafb', borderRadius: '12px', border: '2px dashed #e5e7eb', color: '#666' }}>
                <p style={{ fontSize: '1.1rem' }}>No se encontraron suplidores disponibles.</p>
              </div>
            ) : (
              <div style={{ backgroundColor: 'white', borderRadius: '12px', border: '2px solid #f3f4f6', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ backgroundColor: '#fff5f0' }}>
                      <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600', color: 'black', borderBottom: '2px solid #ff8c42' }}>Empresa</th>
                      <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600', color: 'black', borderBottom: '2px solid #ff8c42' }}>RNC</th>
                      <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600', color: 'black', borderBottom: '2px solid #ff8c42' }}>Teléfono</th>
                      <th style={{ padding: '1rem', textAlign: 'center', fontWeight: '600', color: 'black', borderBottom: '2px solid #ff8c42' }}>Estado</th>
                      <th style={{ padding: '1rem', textAlign: 'center', fontWeight: '600', color: 'black', borderBottom: '2px solid #ff8c42' }}>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredSuplidores.map((suplidor) => (
                      <tr key={suplidor.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                        <td style={{ padding: '1rem', color: 'black', fontWeight: '500' }}>{suplidor.companyName}</td>
                        <td style={{ padding: '1rem', color: '#666' }}>{suplidor.rnc}</td>
                        <td style={{ padding: '1rem', color: '#666' }}>{suplidor.phone}</td>
                        <td style={{ padding: '1rem', textAlign: 'center' }}>
                          <span style={{ 
                            padding: '0.25rem 0.75rem', 
                            borderRadius: '9999px', 
                            fontSize: '0.875rem', 
                            fontWeight: '500', 
                            backgroundColor: suplidor.status === 'Active' ? '#dcfce7' : '#fee2e2', 
                            color: suplidor.status === 'Active' ? '#166534' : '#991b1b' 
                          }}>
                            {suplidor.status === 'Active' ? 'Activo' : 'Inactivo'}
                          </span>
                        </td>
                        <td style={{ padding: '1rem', textAlign: 'center' }}>
                          <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
                            <button onClick={() => handleEdit(suplidor)} style={{ padding: '0.5rem 1rem', backgroundColor: '#ff8c42', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '0.875rem', fontWeight: '500' }}>Editar</button>
                            <button onClick={() => { setSelectedSuplidor(suplidor); setShowDeleteModal(true); }} style={{ padding: '0.5rem 1rem', backgroundColor: 'white', color: '#dc2626', border: '2px solid #dc2626', borderRadius: '6px', cursor: 'pointer', fontSize: '0.875rem', fontWeight: '500' }}>Eliminar</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        ) : (
          <SuplidorForm formData={formData} errors={errors} isEditing={isEditing} onInputChange={handleInputChange} onSubmit={handleSubmit} onCancel={resetForm} />
        )}

        {showDeleteModal && (
          <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0, 0, 0, 0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
            <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '12px', maxWidth: '400px', width: '90%' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'black', marginBottom: '1rem' }}>Confirmar Eliminación</h3>
              <p style={{ color: '#666', marginBottom: '2rem' }}>¿Estás seguro de eliminar a "{selectedSuplidor?.companyName}"?</p>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button onClick={async () => { if (!selectedSuplidor) return; try { await apiClient.delete(`/suppliers/delete/${selectedSuplidor.id}`); await fetchSuplidores(); setShowDeleteModal(false); } catch (error) { console.error("Error eliminando suplidor:", error); } }} style={{ flex: '1', padding: '0.75rem', backgroundColor: '#dc2626', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>Eliminar</button>
                <button onClick={() => setShowDeleteModal(false)} style={{ flex: '1', padding: '0.75rem', backgroundColor: 'white', color: 'black', border: '2px solid #e5e7eb', borderRadius: '8px', cursor: 'pointer' }}>Cancelar</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};