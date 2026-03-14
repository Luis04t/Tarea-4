import React, { useState, useEffect } from 'react';
import { ProductoForm } from '../components/ProductoForm';
import apiClient from '../../../api/apiClient';
import type ProductDTO from '../../../types/product/product.dto';

// 1. Interfaz adaptada al JSON del API
interface Producto {
  id: string;
  name: string;      // nombre
  description: string; // descripcion
  price: number;     // precio_venta
  cost: number;      // costo_compra
  currStock: number; // cantidad_actual
  stockMin: number;  // stock_minimo
  status: string;    // estado_producto
}

interface FormErrors { [key: string]: string; }

export const ProductosPage: React.FC = () => {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [filteredProductos, setFilteredProductos] = useState<Producto[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Producto | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});

  const [formData, setFormData] = useState({
    nombre: '', descripcion: '', precio_venta: '', costo_compra: '0',
    cantidad_actual: '', stock_minimo: '', estado_producto: 'Activo' as 'Activo' | 'Inactivo'
  });

  const fetchProductos = async () => {
    try {
      const response = await apiClient.get("/products/get-all");
      console.log(response);
      setProductos(Array.isArray(response.data) ? response.data : []);
    } catch (err: any) {
      //capturar el message del middleware
      var error = err.response.data.message;
      console.error("Error cargando productos:", error);
    }
  };

  useEffect(() => {
    fetchProductos();
  }, []);

  // Filtro corregido para usar 'name' y evitar errores de 'undefined'
  useEffect(() => {
    const filtered = productos.filter(p =>
      p.name && p.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredProductos(filtered);
  }, [searchTerm, productos]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => { const n = { ...prev }; delete n[name]; return n; });
  };

  const validateForm = () => {
    const n: FormErrors = {};
    if (!formData.nombre.trim()) n.nombre = 'El nombre del producto es obligatorio';
    if (!formData.precio_venta || parseFloat(formData.precio_venta) <= 0) n.precio_venta = 'El precio de venta debe ser mayor a 0';
    if (!formData.cantidad_actual || parseInt(formData.cantidad_actual) < 0) n.cantidad_actual = 'La cantidad actual es obligatoria';
    setErrors(n); return Object.keys(n).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); if (!validateForm()) return;

    // Mapeo de labels en español a propiedades que espera la API
    const payload = {
      id: "string",
      name: formData.nombre,
      description: formData.descripcion,
      price: parseFloat(formData.precio_venta) || 0,
      cost: parseFloat(formData.costo_compra) || 0,
      currStock: parseInt(formData.cantidad_actual) || 0,
      stockMin: parseInt(formData.stock_minimo) || 0,
      status: formData.estado_producto === 'Activo' ? 'Active' : 'Inactive'
    };

    try {
      if (isEditing && selectedProduct) {
        await apiClient.put(`/products/update/${selectedProduct.id}`, payload);
      } else {
        await apiClient.post("products/add", payload);
      }
      await fetchProductos();
      resetForm();
    } catch (error) { console.error("Error guardando producto:", error); alert("Error de conexión con el servidor"); }
  };

  const handleEdit = (p: Producto) => {
    // Mapeo de API a Formulario (Español) para que el diseño no cambie
    setFormData({
      nombre: p.name || '',
      descripcion: p.description || '',
      precio_venta: (p.price || 0).toString(),
      costo_compra: (p.cost || 0).toString(),
      cantidad_actual: (p.currStock || 0).toString(),
      stock_minimo: (p.stockMin || 0).toString(),
      estado_producto: p.status === 'Active' ? 'Activo' : 'Inactivo'
    });
    setSelectedProduct(p); setIsEditing(true); setShowForm(true);
  };

  const resetForm = () => {
    setFormData({ nombre: '', descripcion: '', precio_venta: '', costo_compra: '0', cantidad_actual: '', stock_minimo: '', estado_producto: 'Activo' });
    setErrors({}); setShowForm(false); setIsEditing(false); setSelectedProduct(null);
  };

  const getStockStatus = (cantidad: number, stockMinimo: number) =>
    cantidad <= stockMinimo ? { text: 'Bajo', color: '#fee2e2', textColor: '#991b1b' } : { text: 'Normal', color: '#dcfce7', textColor: '#166534' };

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: 'black', marginBottom: '0.5rem' }}>Productos</h2>
          <p style={{ color: '#666' }}>Gestión de productos del inventario</p>
        </div>

        {!showForm ? (
          <>
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
              <input type="text" placeholder="Buscar por nombre..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} style={{ flex: '1', minWidth: '250px', padding: '0.75rem 1rem', border: '2px solid #e5e7eb', borderRadius: '8px', fontSize: '1rem', outline: 'none' }} />
              <button onClick={() => setShowForm(true)} style={{ backgroundColor: '#ff8c42', color: 'white', padding: '0.75rem 2rem', borderRadius: '8px', border: 'none', fontSize: '1rem', fontWeight: '600', cursor: 'pointer' }}>+ Nuevo Producto</button>
            </div>

            {filteredProductos.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '3rem', backgroundColor: '#f9fafb', borderRadius: '12px', border: '2px dashed #e5e7eb', color: '#666' }}>
                <p style={{ fontSize: '1.1rem' }}>No se encontraron productos disponibles.</p>
              </div>
            ) : (
              <div style={{ backgroundColor: 'white', borderRadius: '12px', border: '2px solid #f3f4f6', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ backgroundColor: '#fff5f0' }}>
                      <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600', color: 'black', borderBottom: '2px solid #ff8c42' }}>Nombre</th>
                      <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600', color: 'black', borderBottom: '2px solid #ff8c42' }}>Descripción</th>
                      <th style={{ padding: '1rem', textAlign: 'right', fontWeight: '600', color: 'black', borderBottom: '2px solid #ff8c42' }}>Precio</th>
                      <th style={{ padding: '1rem', textAlign: 'center', fontWeight: '600', color: 'black', borderBottom: '2px solid #ff8c42' }}>Stock</th>
                      <th style={{ padding: '1rem', textAlign: 'center', fontWeight: '600', color: 'black', borderBottom: '2px solid #ff8c42' }}>Estado</th>
                      <th style={{ padding: '1rem', textAlign: 'center', fontWeight: '600', color: 'black', borderBottom: '2px solid #ff8c42' }}>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProductos.map((producto) => {
                      // Usamos las propiedades de la API para el cálculo
                      const status = getStockStatus(producto.currStock, producto.stockMin);
                      return (
                        <tr key={producto.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                          <td style={{ padding: '1rem', color: 'black' }}>{producto.name}</td>
                          <td style={{ padding: '1rem', color: '#666' }}>{producto.description}</td>
                          <td style={{ padding: '1rem', textAlign: 'right', color: 'black', fontWeight: '600' }}>RD$ {(producto.price || 0).toLocaleString()}</td>
                          <td style={{ padding: '1rem', textAlign: 'center' }}><span style={{ padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.875rem', fontWeight: '500', backgroundColor: status.color, color: status.textColor }}>{producto.currStock} ({status.text})</span></td>
                          <td style={{ padding: '1rem', textAlign: 'center' }}><span style={{ padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.875rem', fontWeight: '500', backgroundColor: producto.status === 'Active' ? '#dcfce7' : '#fee2e2', color: producto.status === 'Active' ? '#166534' : '#991b1b' }}>{producto.status === 'Active' ? 'Activo' : 'Inactivo'}</span></td>
                          <td style={{ padding: '1rem', textAlign: 'center' }}>
                            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
                              <button onClick={() => handleEdit(producto)} style={{ padding: '0.5rem 1rem', backgroundColor: '#ff8c42', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '0.875rem', fontWeight: '500' }}>Editar</button>
                              <button onClick={() => { setSelectedProduct(producto); setShowDeleteModal(true); }} style={{ padding: '0.5rem 1rem', backgroundColor: 'white', color: '#dc2626', border: '2px solid #dc2626', borderRadius: '6px', cursor: 'pointer', fontSize: '0.875rem', fontWeight: '500' }}>Eliminar</button>
                            </div>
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
          <ProductoForm formData={formData} errors={errors} isEditing={isEditing} onInputChange={handleInputChange} onSubmit={handleSubmit} onCancel={resetForm} />
        )}

        {/* Modal de eliminación se mantiene igual */}
        {showDeleteModal && (
          <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0, 0, 0, 0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
            <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '12px', maxWidth: '400px', width: '90%' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'black', marginBottom: '1rem' }}>Confirmar Eliminación</h3>
              <p style={{ color: '#666', marginBottom: '2rem' }}>¿Estás seguro de eliminar "{selectedProduct?.name}"?</p>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button onClick={ async () => { if (!selectedProduct) return; try { await apiClient.delete(`/products/delete/${selectedProduct.id}`); await fetchProductos(); setShowDeleteModal(false); } catch (error) { console.error("Error eliminando producto:", error); } }} style={{ flex: '1', padding: '0.75rem', backgroundColor: '#dc2626', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>Eliminar</button>
                <button onClick={() => setShowDeleteModal(false)} style={{ flex: '1', padding: '0.75rem', backgroundColor: 'white', color: 'black', border: '2px solid #e5e7eb', borderRadius: '8px', cursor: 'pointer' }}>Cancelar</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};