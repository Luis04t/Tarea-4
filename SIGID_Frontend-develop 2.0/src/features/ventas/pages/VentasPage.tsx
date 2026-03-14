import React, { useState, useEffect } from 'react';
import { VentaForm } from '../components/VentaForm';
import apiClient from '../../../api/apiClient';
import type { getSale } from '../../../types/sale/getSale';
import { getToken, userByTokenId } from '../../../utils/jwtHandler';
import alertSuccess from '../../../utils/alerts/alertSuccess';
import alertError from '../../../utils/alerts/alertError';

export const VentasPage: React.FC = () => {
  const [ventas, setVentas] = useState<any[]>([]);
  const [filteredVentas, setFilteredVentas] = useState<any[]>([]);
  const [productos, setProductos] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const [formData, setFormData] = useState({
    nombreComprador: '',
    rncComprador: '',
    ncf: '',
    productos: [] as any
  });

  const userIdByToken = userByTokenId(getToken()); // obtener el id de usuario del token logueado

  // Función para cargar producto
  const fetchFreshProducts = async () => {
    try {
      const pRes = await apiClient.get("/products/get-all");
      setProductos(Array.isArray(pRes.data) ? pRes.data : []);
    } catch (error) {
      console.error("Error actualizando inventario:", error);
    }
  };

  const fetchData = async () => {
    try {
      const vRes = await apiClient.get<getSale[]>("/sales/get-all");
      console.log(vRes.data);
      const ventasData = Array.isArray(vRes.data) ? vRes.data : [];
      setVentas(ventasData);
      setFilteredVentas(ventasData);

      // Carga inicial de productos
      await fetchFreshProducts();
    } catch (error) {
      console.error("Error sincronizando datos:", error);
    }
  };

  useEffect(() => { fetchData(); }, []);

  useEffect(() => {
    const filtered = ventas.filter(v =>
      (v.buyerName && v.buyerName.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (v.rncBuyer && v.rncBuyer.includes(searchTerm)) ||
      (v.ncf && v.ncf.toLowerCase().includes(searchTerm.toLowerCase()))
    );
    setFilteredVentas(filtered);
    setCurrentPage(1);
  }, [searchTerm, ventas]);

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentVentas = filteredVentas.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredVentas.length / itemsPerPage);

  const handleInputChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddProducto = (prod: any) => {
    setFormData({ ...formData, productos: [...formData.productos, prod] });
  };

  const handleRemoveProducto = (index: number) => {
    setFormData({ ...formData, productos: formData.productos.filter((_: any, i: number) => i !== index) });
  };

  /**
   * Envía los datos de la venta al backend
   * Estructura el payload según el formato createSale.ts requerido por el backend
   * @param e Evento del formulario
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validación de datos requeridos
    if (!formData.nombreComprador.trim()) {
      alert("El nombre del comprador es requerido");
      return;
    }
    if (!formData.rncComprador.trim()) {
      alert("El RNC del comprador es requerido");
      return;
    }
    if (formData.productos.length === 0) {
      alert("Debe agregar al menos un producto a la venta");
      return;
    }

    // Calcular total de la venta
    const totalVenta = formData.productos.reduce((sum: number, p: any) => sum + p.subtotal, 0);

    // Mapear productos al formato saleDetails requerido por el backend
    // Referencia: src/types/sale/createsale.ts
    const saleDetails = formData.productos.map((prod: any) => ({
      id: Math.random().toString(36).substr(2, 9), // ID temporal para cada detalle de venta
      productId: prod.productoId,
      quantity: prod.cantidad,
      subtotal: prod.subtotal,
      total: totalVenta // Total general de la venta
    }));

    // Construir payload según formato createSale.ts
    const payload = {
      id: Math.random().toString(36).substr(2, 9), // ID temporal para la venta
      buyerName: formData.nombreComprador,
      buyerDate: new Date().toISOString(),
      rncBuyer: formData.rncComprador,
      saleDetails: saleDetails
    };

    try {
      const response = await apiClient.post(`/sales/register/seller/${userIdByToken}`, payload);
      setShowForm(false);
      setFormData({ nombreComprador: '', rncComprador: '', ncf: '', productos: [] });
      alertSuccess(response.data.message, '');
      fetchData();
    } catch (error: any) {
      const err = error.response?.data?.message || "Error al registrar la venta";
      console.error("Error en handleSubmit:", err); // esto a la hora de subir a produccion no se puede quedar
      alertError('Error: ', err);
    }
  };

  const formatFechaDominicana = (fechaStr: string) => {
    return new Date(fechaStr).toLocaleString('es-DO', {
      day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true
    });
  };

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: 'black', marginBottom: '0.5rem' }}>Ventas</h2>
          <p style={{ color: '#666' }}>Registro de ventas y salidas de inventario</p>
        </div>

        {!showForm ? (
          <>
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
              <input
                type="text"
                placeholder="Buscar por comprador, RNC o NCF..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ flex: '1', minWidth: '250px', padding: '0.75rem 1rem', border: '2px solid #e5e7eb', borderRadius: '8px', fontSize: '1rem', outline: 'none' }}
              />
              <button onClick={() => setShowForm(true)} style={{ backgroundColor: '#ff8c42', color: 'white', padding: '0.75rem 2rem', borderRadius: '8px', border: 'none', fontSize: '1rem', fontWeight: '600', cursor: 'pointer' }}>
                + Nueva Venta
              </button>
            </div>

            {filteredVentas.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '3rem', backgroundColor: '#f9fafb', borderRadius: '12px', border: '2px dashed #e5e7eb', color: '#666' }}>
                <p style={{ fontSize: '1.1rem' }}>No se encontraron ventas disponibles.</p>
              </div>
            ) : (
              <div style={{ backgroundColor: 'white', borderRadius: '12px', border: '2px solid #f3f4f6', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ backgroundColor: '#fff5f0' }}>
                      <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600', color: 'black', borderBottom: '2px solid #ff8c42' }}>Fecha</th>
                      <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600', color: 'black', borderBottom: '2px solid #ff8c42' }}>Comprador</th>
                      <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600', color: 'black', borderBottom: '2px solid #ff8c42' }}>RNC</th>
                      <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600', color: 'black', borderBottom: '2px solid #ff8c42' }}>NCF</th>
                      <th style={{ padding: '1rem', textAlign: 'right', fontWeight: '600', color: 'black', borderBottom: '2px solid #ff8c42' }}>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentVentas.map((v) => {
                      const totalVenta = v.saleDetails?.reduce((sum: number, detail: any) => sum + detail.total, 0) || 0;
                      return (
                        <tr key={v.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                          <td style={{ padding: '1rem', fontSize: '0.9rem', color: '#444' }}>{formatFechaDominicana(v.buyerDate)}</td>
                          <td style={{ padding: '1rem', color: 'black', fontWeight: '500' }}>{v.buyerName}</td>
                          <td style={{ padding: '1rem', color: '#666' }}>{v.rncBuyer || 'Consumidor Final'}</td>
                          <td style={{ padding: '1rem', color: '#666' }}>{v.ncf}</td>
                          <td style={{ padding: '1rem', textAlign: 'right', fontWeight: 'bold', color: 'black' }}>
                            RD${totalVenta.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>

                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '1rem', gap: '1rem', backgroundColor: '#f9fafb', borderTop: '1px solid #f3f4f6' }}>
                  <button
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(prev => prev - 1)}
                    style={{ padding: '0.5rem 1rem', borderRadius: '6px', border: '2px solid #e5e7eb', backgroundColor: 'white', cursor: currentPage === 1 ? 'not-allowed' : 'pointer', fontWeight: '500' }}
                  >
                    Anterior
                  </button>
                  <span style={{ color: '#666', fontWeight: '500' }}>Página {currentPage} de {totalPages || 1}</span>
                  <button
                    disabled={currentPage === totalPages || totalPages === 0}
                    onClick={() => setCurrentPage(prev => prev + 1)}
                    style={{ padding: '0.5rem 1rem', borderRadius: '6px', border: '2px solid #e5e7eb', backgroundColor: 'white', cursor: (currentPage === totalPages || totalPages === 0) ? 'not-allowed' : 'pointer', fontWeight: '500' }}
                  >
                    Siguiente
                  </button>
                </div>
              </div>
            )}
          </>
        ) : (
          <VentaForm
            formData={formData}
            productosDisponibles={productos}
            onInputChange={handleInputChange}
            onAddProducto={handleAddProducto}
            onRemoveProducto={handleRemoveProducto}
            onSubmit={handleSubmit}
            onCancel={() => setShowForm(false)}
            onRefreshInventario={fetchFreshProducts} // Prop para el refresh
          />
        )}
      </div>
    </div>
  );
};