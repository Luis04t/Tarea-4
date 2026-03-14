/**
 * Formato de payload requerido para crear una venta en el backend
 * Utilizado en: POST /sales/register/seller/{userId}
 * Referencia: src/features/ventas/pages/VentasPage.tsx -> handleSubmit()
 */
export interface createSale {
  id: string; // ID único de la venta (puede ser temporal)
  buyerName: string; // Nombre del comprador
  buyerDate: Date; // Fecha de compra (formato ISO string)
  rncBuyer: string; // RNC del comprador (para facturación)
  saleDetails: saleDetails[]; // Array de detalles de productos vendidos
}

/**
 * Detalle individual de cada producto en una venta
 */
interface saleDetails {
  id: string; // ID único del detalle (puede ser temporal)
  productId: string; // ID del producto en el catálogo
  quantity: number; // Cantidad vendida
  subtotal: number; // Precio unitario × cantidad
  total: number; // Total general de la venta (mismo para todos los detalles)
}