import React, { useState, useEffect } from 'react';
import apiClient from '../../../api/apiClient'; 
import { CompraForm } from '../components/CompraForm';

// Interfaz para el mapeo de la tabla
interface Compra {
  id: string;
  suplidor_id: string;
  fecha: string;
  ncf: string;
  total: number;
}

export const ComprasPage: React.FC = () => {
  const [compras, setCompras] = useState<Compra[]>([]);
  const [filteredCompras, setFilteredCompras] = useState<Compra[]>([]);
  const [suplidores, setSuplidores] = useState<any[]>([]);
  const [productos, setProductos] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);

  // Estados para el mini-formulario de agregar producto al detalle
  const [selectedProductoId, setSelectedProductoId] = useState('');
  const [cantidadInput, setCantidadInput] = useState('');
  const [costoInput, setCostoInput] = useState('');

  const [formData, setFormData] = useState({
    suplidor_id: '',
    fecha: new Date().toISOString().split('T')[0],
    ncf: '',
    detalles: [] as any[]
  });

  const fetchData = async () => {
    try {
      setLoading(true);
      const [supRes, prodRes] = await Promise.all([
        apiClient.get("/suppliers/get-all"),
        apiClient.get("/products/get-all")
      ]);
      
      setSuplidores(Array.isArray(supRes.data) ? supRes.data : []);
      setProductos(Array.isArray(prodRes.data) ? prodRes.data : []);
      
      const compRes = await apiClient.get("/compras/get-all").catch(() => ({ data: [] }));
      setCompras(Array.isArray(compRes.data) ? compRes.data : []);
    } catch (err) {
      console.error("Error al obtener datos:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  // Filtro por NCF o Nombre de Suplidor (Misma lógica que Productos)
  useEffect(() => {
    const filtered = compras.filter(c => {
      const sup = suplidores.find(s => s.id === c.suplidor_id);
      const searchStr = `${c.ncf} ${sup?.companyName || ''}`.toLowerCase();
      return searchStr.includes(searchTerm.toLowerCase());
    });
    setFilteredCompras(filtered);
  }, [searchTerm, compras, suplidores]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAddDetalle = () => {
    if (!selectedProductoId || !cantidadInput || !costoInput) return;
    const prod = productos.find(p => p.id === selectedProductoId);
    if (!prod) return;

    const subtotal = parseInt(cantidadInput) * parseFloat(costoInput);
    
    setFormData(prev => ({
      ...prev,
      detalles: [...prev.detalles, {
        producto_id: prod.id,
        nombre: prod.name, 
        cantidad: parseInt(cantidadInput),
        costo_unitario: parseFloat(costoInput),
        subtotal
      }]
    }));

    setSelectedProductoId(''); setCantidadInput(''); setCostoInput('');
  };

  const handleRemoveDetalle = (index: number) => {
    setFormData(prev => ({ ...prev, detalles: prev.detalles.filter((_, i) => i !== index) }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.detalles.length === 0) { alert("Debe agregar al menos un producto"); return; }

    try {
      await apiClient.post("/compras/add", formData);
      alert("¡Compra registrada!");
      setShowForm(false);
      fetchData();
      setFormData({ suplidor_id: '', fecha: new Date().toISOString().split('T')[0], ncf: '', detalles: [] });
    } catch (err) {
      alert("Error al guardar la compra");
    }
  };

  if (loading) return <div style={{ padding: '2rem', textAlign: 'center' }}>Cargando sistema de compras...</div>;

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* Cabecera idéntica a Productos */}
        <div style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: 'black', marginBottom: '0.5rem' }}>Compras</h2>
          <p style={{ color: '#666' }}>Gestión de facturas y entradas de mercancía</p>
        </div>

        {!showForm ? (
          <>
            {/* Barra de búsqueda y botón idénticos */}
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
              <input 
                type="text" 
                placeholder="Buscar por NCF o suplidor..." 
                value={searchTerm} 
                onChange={(e) => setSearchTerm(e.target.value)} 
                style={{ flex: '1', minWidth: '250px', padding: '0.75rem 1rem', border: '2px solid #e5e7eb', borderRadius: '8px', fontSize: '1rem', outline: 'none' }} 
              />
              <button 
                onClick={() => setShowForm(true)} 
                style={{ backgroundColor: '#ff8c42', color: 'white', padding: '0.75rem 2rem', borderRadius: '8px', border: 'none', fontSize: '1rem', fontWeight: '600', cursor: 'pointer' }}
              >
                + Nueva Compra
              </button>
            </div>

            {filteredCompras.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '3rem', backgroundColor: '#f9fafb', borderRadius: '12px', border: '2px dashed #e5e7eb', color: '#666' }}>
                <p style={{ fontSize: '1.1rem' }}>No se encontraron registros de compras.</p>
              </div>
            ) : (
              <div style={{ backgroundColor: 'white', borderRadius: '12px', border: '2px solid #f3f4f6', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ backgroundColor: '#fff5f0' }}>
                      <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600', color: 'black', borderBottom: '2px solid #ff8c42' }}>Fecha</th>
                      <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600', color: 'black', borderBottom: '2px solid #ff8c42' }}>Suplidor</th>
                      <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600', color: 'black', borderBottom: '2px solid #ff8c42' }}>NCF</th>
                      <th style={{ padding: '1rem', textAlign: 'right', fontWeight: '600', color: 'black', borderBottom: '2px solid #ff8c42' }}>Total</th>
                      <th style={{ padding: '1rem', textAlign: 'center', fontWeight: '600', color: 'black', borderBottom: '2px solid #ff8c42' }}>Estado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredCompras.map((compra) => {
                      const sup = suplidores.find(s => s.id === compra.suplidor_id);
                      return (
                        <tr key={compra.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                          <td style={{ padding: '1rem', color: 'black' }}>{new Date(compra.fecha).toLocaleDateString()}</td>
                          <td style={{ padding: '1rem', color: 'black' }}>
                            <div style={{ fontWeight: '500' }}>{sup?.companyName || 'N/A'}</div>
                            <div style={{ fontSize: '0.75rem', color: '#666' }}>RNC: {sup?.rnc}</div>
                          </td>
                          <td style={{ padding: '1rem', color: '#666' }}>{compra.ncf}</td>
                          <td style={{ padding: '1rem', textAlign: 'right', color: 'black', fontWeight: '600' }}>
                            RD$ {(compra.total || 0).toLocaleString()}
                          </td>
                          <td style={{ padding: '1rem', textAlign: 'center' }}>
                            <span style={{ padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.875rem', fontWeight: '500', backgroundColor: '#dcfce7', color: '#166534' }}>
                              Completado
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </>
        ) : (
          /* El formulario mantiene su diseño que ya habíamos definido */
          <CompraForm 
            formData={formData}
            suplidores={suplidores}
            productos={productos}
            selectedProductoId={selectedProductoId}
            cantidadInput={cantidadInput}
            costoInput={costoInput}
            onInputChange={handleInputChange}
            onSelectProducto={setSelectedProductoId}
            onCantidadChange={setCantidadInput}
            onCostoChange={setCostoInput}
            onAddDetalle={handleAddDetalle}
            onRemoveDetalle={handleRemoveDetalle}
            onSubmit={handleSubmit}
            onCancel={() => setShowForm(false)}
          />
        )}
      </div>
    </div>
  );
};